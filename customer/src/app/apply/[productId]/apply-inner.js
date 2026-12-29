"use client";

import React, { useEffect, useState, useCallback, useRef } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { motion } from "framer-motion";
import QRCode from "qrcode";
import {
  Archive,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  FileText,
  Info,
  Loader2,
  Pencil,
  Plus,
  QrCode,
  Save,
  Smartphone,
  Trash2,
  Upload,
  User,
  Users,
} from "lucide-react";
import MobileUploadModal from "@/components/customer/mobile-upload-modal";
import MobileConnectFlow from "@/components/customer/mobile-connect-flow";
import { useDocumentSync } from "@/hooks/use-document-sync";
import api from "@/lib/api";
import { openCashfreeCheckout } from "@/lib/cashfree-checkout";
import DocumentActions from "@/components/ui/document-actions";
import { draftKey, getUser, uploadSessionKey } from "@/lib/session";
import { INR, formatInDate, humanizeKey, cn } from "@/lib/utils";
import { computeFeeBreakdown } from "@/lib/productPricing";
import { track } from "@/lib/telemetry";
import { useTravelerProfiles, useVaultByKey, useVisaProduct } from "@/hooks/customer-api";
import Stamp from "@/components/ui/stamp";
import { Button } from "@/components/ui/button";
import { Card, ErrorState, Skeleton } from "@/components/ui/card";
import { Field, Input } from "@/components/ui/field";
import { PhoneField } from "@/components/ui/phone-field";
import { SearchableSelect } from "@/components/ui/searchable-select";
import ArrivalCardStep from "@/components/apply/arrival-card-step";
import DetailsStep from "@/components/apply/details-step";
import PartyTravelerTabs from "@/components/apply/party-tabs";
import PassportDocumentsStep from "@/components/apply/passport-documents-step";
import ProfileStep from "@/components/apply/profile-step";
import { NameAndBirth, PassportFields } from "@/components/apply/traveler-fields";
import StepTitle from "@/components/apply/step-title";
import TravelersStep from "@/components/apply/travelers-step";
import { acceptOf, useDocUpload } from "@/hooks/use-doc-upload";
import { useTravelerFields } from "@/hooks/use-traveler-fields";
import { ProgressBar, StepSidebar } from "@/components/apply/progress";
import { describeProfile, isProfileComplete, schemaForProfile } from "@/lib/applicantProfile";
import { detailSections, isSectionReady } from "@/lib/applyDetails";
import { clearEligibility, prefillFromEligibility, readEligibility } from "@/lib/eligibility";
import { isValidPhone, normalizePhoneValue } from "@/lib/phone";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer";
import PassportScanner from "@/components/passport/PassportScanner";
import { asksContactOnce, buildApplySteps, isArrivalCard, isPassportFirst, productRequiresPassport, readyText, resolveDraftStepIndex } from "@/lib/applySteps";
import {
  APPLY_MAX_TRAVELERS,
  blankParty,
  blankTravelerMember,
  knownAnswers,
  maskPassport,
  memberDisplayName,
  newTravelerId,
  partyFromDraft,
  travelerLabel,
  uploadsArrayFromMap,
  uploadsMapFromArray,
} from "@/lib/applyParty";

function isTravelerMemberReady(member, requiresPassport, passportMinMonths) {
  const required = requiresPassport
    ? ["full_name", "dob", "passport_number", "passport_expiry_date", "phone", "email"]
    : ["full_name", "dob", "phone", "email"];
  if (!required.every((k) => String(member?.[k] || "").trim() !== "")) return false;
  if (!isValidPhone(member?.phone)) return false;
  if (!requiresPassport) return true;
  if (!member?.passport_expiry_date) return false;
  const minDate = new Date();
  minDate.setMonth(minDate.getMonth() + passportMinMonths);
  return new Date(member.passport_expiry_date) >= minDate;
}

function isDocsMemberReady(member, requiredDocs) {
  if (!requiredDocs.length) return true;
  const um = uploadsMapFromArray(member?.document_uploads);
  return requiredDocs.every((d) => Boolean(um[d.doc_key]));
}

/** A simple visa starts with only the names, and one contact for everybody. */
function areNamesReady(party) {
  const [first] = party;
  return party.every((m) => (m.full_name || "").trim()) && Boolean(first.email?.trim()) && isValidPhone(first.phone);
}

/** An arrival card asks the gender, nationality and trip on the same page as the passport. */
function areDetailsReady(own, member) {
  return Boolean(member.gender && member.nationality) && detailSections(own, member).every((section) => isSectionReady(section, own, member.field_values));
}

/**
 * What the current step still has to go through: one stop per traveler, and in the
 * details step one per section. `open` marks a finished stop with optional answers left.
 */
function stepStops(stepKey, schema, party) {
  const passportFirst = isPassportFirst(schema);
  const passportReady = (m) => isTravelerMemberReady(m, productRequiresPassport(schema), schema.passport_min_validity_months || 6);
  return party.flatMap((m, traveler) => {
    const own = schemaForProfile(schema, m.profile);
    const stop = (section, ready, open = false) => ({ id: `${stepKey}:${m.id}:${section}`, traveler, section, ready, open });
    if (stepKey === "traveler") {
      if (passportFirst) return [stop(0, areNamesReady(party))]; // one page for everybody
      return [stop(0, passportReady(m) && (!isArrivalCard(schema) || areDetailsReady(own, m)))];
    }
    if (stepKey === "profile") return [stop(0, isProfileComplete(schema.profile_questions, m.profile))];
    if (stepKey === "details") {
      return detailSections(own, m).map((section, i) =>
        stop(i, isSectionReady(section, own, m.field_values), section.fields.some((f) => !m.field_values?.[f.field_key])),
      );
    }
    if (stepKey === "documents") {
      const uploads = uploadsMapFromArray(m.document_uploads);
      const ready = isDocsMemberReady(m, own.documents.filter((d) => d.required !== false)) && (!passportFirst || passportReady(m));
      return [stop(0, ready, own.documents.some((d) => !uploads[d.doc_key]))];
    }
    return [];
  });
}

const FORM_STEPS = ["traveler", "profile", "details", "documents"];

export default function ApplyPageInner() {
  const { productId } = useParams();
  const searchParams = useSearchParams();
  const isMobileConnect = searchParams.get("mobile_connect") === "1";
  const draftParam = searchParams.get("draft");
  const router = useRouter();

  const variantParam = searchParams.get("variant");
  // The plan being bought: from the visa page link, or from the saved draft. Fees and days follow it.
  const [variantId, setVariantId] = useState(variantParam || null);
  const { data: schema, isLoading: productLoading, isError: productError, error: productErr, refetch } = useVisaProduct(productId, variantId);
  const { data: profiles = [] } = useTravelerProfiles(true);

  const [step, setStep] = useState(0);
  const [sectionIndex, setSectionIndex] = useState(0);
  const [stopTick, setStopTick] = useState(0); // counts moves inside a step, to scroll back to the top
  const seenStops = useRef(new Set());
  const openDraft = useRef(null); // the draft on screen; loading it again would undo newer typing
  const [party, setParty] = useState(() => blankParty(searchParams.get("travelers")));
  const [activeIndex, setActiveIndex] = useState(0);
  const [traveler, setTraveler] = useState({});
  const [fields, setFields] = useState({});
  const [uploads, setUploads] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [savingDraft, setSavingDraft] = useState(false);
  const [saveAsProfile, setSaveAsProfile] = useState(true);
  const [draftId, setDraftId] = useState(draftParam || null);
  const [draftLoaded, setDraftLoaded] = useState(() => {
    if (draftParam) return false;
    if (typeof window !== "undefined" && productId) {
      return !sessionStorage.getItem(draftKey(productId));
    }
    return true;
  });
  const [pendingDraftStep, setPendingDraftStep] = useState(null);
  const [prefilledUser, setPrefilledUser] = useState(false);
  const applyRootRef = useRef(null);
  const cashfreeReturnStarted = useRef(false);
  const cashfreeHandlersRef = useRef({ finishCheckout: null, buildPartyPayload: null });

  const syncDraftUrl = (id) => {
    if (typeof window === "undefined" || !id || !productId) return;
    sessionStorage.setItem(draftKey(productId), id);
    const url = new URL(window.location.href);
    if (url.searchParams.get("draft") === id) return;
    url.searchParams.set("draft", id);
    window.history.replaceState({}, "", `${url.pathname}${url.search}`);
  };

  const loadWorkingFromMember = (member) => {
    const m = member || blankTravelerMember();
    setTraveler({
      full_name: m.full_name || "",
      dob: m.dob || "",
      passport_number: m.passport_number || "",
      passport_issue_date: m.passport_issue_date || "",
      passport_expiry_date: m.passport_expiry_date || "",
      gender: m.gender || "",
      nationality: m.nationality || "",
      phone: normalizePhoneValue(m.phone || ""),
      email: m.email || "",
      relationship: m.relationship || "self",
      profile: { ...(m.profile || {}) },
    });
    setFields({ ...(m.field_values || {}) });
    setUploads(uploadsMapFromArray(m.document_uploads));
  };

  const flushActiveIntoParty = (partySnapshot = party, idx = activeIndex) => {
    const next = partySnapshot.map((m) => ({ ...m, field_values: { ...(m.field_values || {}) }, document_uploads: [...(m.document_uploads || [])] }));
    const current = next[idx] || blankTravelerMember();
    next[idx] = {
      ...current,
      ...traveler,
      relationship: traveler.relationship || current.relationship || "self",
      field_values: { ...fields },
      document_uploads: uploadsArrayFromMap(uploads),
    };
    if (asksContactOnce(schema)) {
      next.slice(1).forEach((m) => Object.assign(m, { phone: next[0].phone, email: next[0].email }));
    }
    next.forEach((m) => Object.assign(m.field_values, knownAnswers(schema?.fields, m)));
    return next;
  };

  const buildPartyPayload = (partySnapshot) => {
    const flushed = partySnapshot || flushActiveIntoParty();
    return flushed.map((m) => ({
      id: m.id,
      full_name: m.full_name || "",
      dob: m.dob || "",
      passport_number: m.passport_number || "",
      passport_issue_date: m.passport_issue_date || "",
      passport_expiry_date: m.passport_expiry_date || "",
      gender: m.gender || "",
      nationality: m.nationality || "",
      phone: m.phone || "",
      email: m.email || "",
      relationship: m.relationship || "self",
      profile: { ...(m.profile || {}) },
      ...(m.eligibility ? { eligibility: m.eligibility } : {}),
      field_values: { ...(m.field_values || {}) },
      document_uploads: Array.isArray(m.document_uploads) ? [...m.document_uploads] : [],
    }));
  };

  const switchActiveTraveler = (idx) => {
    if (idx === activeIndex || idx < 0 || idx >= party.length) return;
    const nextParty = flushActiveIntoParty();
    setParty(nextParty);
    setActiveIndex(idx);
    loadWorkingFromMember(nextParty[idx]);
  };

  // Links this laptop page with the customer's phone. One session per application:
  // sharing it would put one application's documents into the next one.
  const [uploadSessionId] = useState(() => {
    const qSession = searchParams.get("session_id");
    if (qSession) return qSession;
    const stored = typeof window !== "undefined" ? sessionStorage : null;
    const savedDraft = draftParam || stored?.getItem(draftKey(productId));
    return (savedDraft && stored?.getItem(uploadSessionKey(savedDraft))) || savedDraft || `mus_${newTravelerId()}`;
  });
  // The phone hand-off does not say whose document it is, so it only works for one traveler.
  const phoneUploads = draftLoaded && party.length === 1;
  const uploadsRef = useRef(uploads);
  uploadsRef.current = uploads;
  const activeMemberId = useRef(null);
  activeMemberId.current = party[activeIndex]?.id;

  // Re-hydrate session uploads on laptop mount if any documents were uploaded via phone
  useEffect(() => {
    if (!uploadSessionId || !phoneUploads) return;
    let cancelled = false;
    const effDraft = draftId || (typeof window !== "undefined" ? sessionStorage.getItem(draftKey(productId)) : null);
    const draftQuery = effDraft ? `?draft_id=${encodeURIComponent(effDraft)}` : "";
    api
      .get(`/documents/session/${encodeURIComponent(uploadSessionId)}${draftQuery}`)
      .then((res) => {
        if (cancelled) return;
        const sessionDocs = res.data?.documents || {};
        const entries = Object.entries(sessionDocs);
        if (entries.length === 0) return;
        setUploads((prev) => {
          let changed = false;
          const next = { ...prev };
          entries.forEach(([k, doc]) => {
            if ((doc.status === "uploaded" || doc.file_url) && !next[k]) {
              next[k] = {
                file_url: doc.file_url || "",
                filename: doc.filename || doc.name || `${k}.jpg`,
                storage_key: doc.storage_key || null,
                from_mobile: true,
              };
              changed = true;
            }
          });
          return changed ? next : prev;
        });
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [uploadSessionId, phoneUploads, draftId, productId]);

  // Real-time listener: updates laptop document upload state immediately upon phone upload
  const handleLiveDocumentUpload = useCallback(
    (event, { replay = false } = {}) => {
      if (!event || !event.doc_key || !phoneUploads) return;

      const rawKey = event.doc_key;
      let matchedKey = rawKey;
      if (schema?.documents) {
        const directMatch = schema.documents.find((d) => d.doc_key === rawKey);
        if (!directMatch) {
          if (rawKey === "photo") {
            const photoDoc = schema.documents.find(
              (d) => d.doc_key.includes("photo") || d.doc_key.includes("photograph")
            );
            if (photoDoc) matchedKey = photoDoc.doc_key;
          } else if (rawKey === "passport_scan" || rawKey === "passport_bio") {
            const passDoc = schema.documents.find(
              (d) => d.doc_key.includes("passport") || d.doc_key.includes("bio")
            );
            if (passDoc) matchedKey = passDoc.doc_key;
          }
        }
      }

      // Also sent back for this page's own uploads, and replayed after a reconnect
      const current = uploadsRef.current[matchedKey];
      const sameFile =
        (current?.file_url && current.file_url === event.file_url) ||
        (current?.storage_key && current.storage_key === event.storage_key);
      if (sameFile) return;

      setUploads((prev) => {
        const updated = {
          ...prev,
          [matchedKey]: {
            file_url: event.file_url || "",
            filename: event.filename || `${event.name || matchedKey}.jpg`,
            storage_key: event.storage_key || null,
            size_mb: event.size_mb || 0,
            from_mobile: true,
          },
          ...(matchedKey !== rawKey
            ? {
                [rawKey]: {
                  file_url: event.file_url || "",
                  filename: event.filename || `${event.name || rawKey}.jpg`,
                  storage_key: event.storage_key || null,
                  size_mb: event.size_mb || 0,
                  from_mobile: true,
                },
              }
            : {}),
        };
        return updated;
      });

      if (replay) return;
      const name = schema?.documents?.find((d) => d.doc_key === matchedKey)?.name;
      toast.success(
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-teal" />
          <span>{name || "Document"} uploaded from phone!</span>
        </div>
      );
      track("mobile_upload_sync_received", { product_id: productId, doc_key: matchedKey });
    },
    [productId, schema, phoneUploads]
  );

  useDocumentSync(uploadSessionId, handleLiveDocumentUpload);

  // Prefill contact from session when starting fresh (no draft).
  useEffect(() => {
    if (draftParam || prefilledUser || !schema) return;
    const u = getUser();
    if (u) {
      setTraveler((p) => ({
        ...p,
        full_name: p.full_name || u.full_name || "",
        email: p.email || u.email || "",
        relationship: p.relationship || "self",
      }));
    }
    // A new application starts with what the eligibility check already asked
    const { answers } = readEligibility(productId);
    if (!sessionStorage.getItem(draftKey(productId)) && Object.keys(answers).length) {
      const given = prefillFromEligibility(schema, answers);
      setTraveler((p) => ({ ...p, profile: { ...given.profile, ...p.profile } }));
      setFields((p) => ({ ...given.fields, ...p }));
      setParty((members) => members.map((m, i) => (i === 0 ? { ...m, eligibility: answers } : m)));
    }
    setPrefilledUser(true);
    track("apply_opened", { product_id: productId });
  }, [schema, draftParam, prefilledUser, productId]);

  // Resume a saved draft from ?draft= or sessionStorage (Continue-saved progress).
  useEffect(() => {
    const stored =
      !draftParam && typeof window !== "undefined" && productId
        ? sessionStorage.getItem(draftKey(productId))
        : null;
    const idToLoad = draftParam || stored;
    // The phone only sends files to the open form; it is not signed in and needs no draft
    if (!idToLoad || isMobileConnect) {
      setDraftLoaded(true);
      return;
    }
    if (idToLoad === openDraft.current) return;
    let cancelled = false;
    api
      .get(`/cases/drafts/${idToLoad}`)
      .then((r) => {
        if (cancelled) return;
        const d = r.data;
        openDraft.current = d.id;
        const members = partyFromDraft(d);
        // Back from the visa page with more travellers than the saved draft: add the missing ones
        if (!draftParam) members.push(...blankParty(searchParams.get("travelers")).slice(members.length));
        setParty(members);
        if (!variantParam && d.variant_id) setVariantId(d.variant_id);
        setActiveIndex(0);
        loadWorkingFromMember(members[0]);
        setDraftId(d.id);
        setPendingDraftStep(d.step || "traveler");
        syncDraftUrl(d.id);
        track("apply_draft_resumed", { product_id: productId, draft_id: d.id, step: d.step });
      })
      .catch(() => {
        if (!cancelled) {
          if (stored && typeof window !== "undefined") {
            sessionStorage.removeItem(draftKey(productId));
          }
          toast.error("Couldn't load your saved application — starting fresh.");
        }
      })
      .finally(() => {
        if (!cancelled) setDraftLoaded(true);
      });
    return () => {
      cancelled = true;
    };
  }, [draftParam, productId, isMobileConnect]);

  useEffect(() => {
    if (draftId && productId) syncDraftUrl(draftId);
  }, [draftId, productId]);

  useEffect(() => {
    if (!schema || pendingDraftStep == null) return;
    const active = buildApplySteps(schema);
    // The form may have changed since the draft was saved: never resume past an unfinished step
    const unfinished = active.findIndex(
      (s) => FORM_STEPS.includes(s.key) && stepStops(s.key, schema, party).some((stop) => !stop.ready),
    );
    const saved = resolveDraftStepIndex(pendingDraftStep, active);
    setStep(unfinished >= 0 ? Math.min(saved, unfinished) : saved);
    setPendingDraftStep(null);
  }, [schema, pendingDraftStep, party]);

  useEffect(() => {
    if (!schema || pendingDraftStep != null) return;
    const active = buildApplySteps(schema);
    if (step >= active.length) setStep(Math.max(0, active.length - 1));
  }, [schema, step, pendingDraftStep]);

  useEffect(() => {
    if (productErr?.response?.status === 404) {
      toast.error("This visa is no longer available.");
    } else if (productErr?.response?.status === 400 && variantId) {
      toast.error("This plan is no longer offered. Please choose another one.");
      router.replace(`/visa/${productId}`);
    }
  }, [productErr, variantId, productId, router]);

  // Reset viewport to the step heading whenever the wizard step changes (incl. draft resume).
  useEffect(() => {
    if (!draftLoaded) return;
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    const frame = requestAnimationFrame(() => {
      const heading = document.querySelector("[data-apply-step-heading]");
      if (heading) {
        heading.scrollIntoView({ block: "start", behavior: "auto" });
        if (typeof heading.focus === "function") heading.focus({ preventScroll: true });
      } else if (applyRootRef.current) {
        applyRootRef.current.scrollIntoView({ block: "start", behavior: "auto" });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [step, draftLoaded, stopTick]);

  useEffect(() => setSectionIndex(0), [step]);

  // Must stay above early returns — continue-draft starts with draftLoaded=false.
  useEffect(() => {
    if (productLoading || !draftLoaded) return undefined;
    const cfOrderId = searchParams.get("cashfree_order_id") || searchParams.get("order_id");
    const cfDraft = searchParams.get("draft_id");
    if (!cfOrderId || !cfDraft || cashfreeReturnStarted.current) return undefined;
    cashfreeReturnStarted.current = true;
    let cancelled = false;
    setSubmitting(true);
    api
      .post("/cases/checkout/cashfree/verify", { draft_id: cfDraft, order_id: cfOrderId })
      .then((checkout) => {
        if (cancelled) return;
        const { finishCheckout: finish, buildPartyPayload: buildParty } = cashfreeHandlersRef.current;
        if (checkout.data.status === "success" && finish && buildParty) {
          finish(checkout, buildParty());
        }
      })
      .catch((e) => {
        if (!cancelled) toast.error(e.response?.data?.detail || "Could not confirm the payment");
      })
      .finally(() => {
        if (!cancelled) setSubmitting(false);
      });
    return () => {
      cancelled = true;
    };
  }, [searchParams, productLoading, draftLoaded]);

  // Saves run one after another, so two of them never create two drafts
  const draftIdRef = useRef(draftId);
  draftIdRef.current = draftIdRef.current || draftId;
  const saveQueue = useRef(Promise.resolve());
  const lastSaved = useRef(null);

  const writeDraft = async (travelers, stepKey) => {
    const { id: _id, field_values, document_uploads, ...primaryTraveler } = travelers[0];
    const body = {
      travelers,
      traveler: primaryTraveler,
      field_values,
      document_uploads,
      ...(variantId ? { variant_id: variantId } : {}),
    };
    let id = draftIdRef.current;
    if (!id) {
      const res = await api.post("/cases", { visa_product_id: productId, ...body });
      id = res.data.draft_id;
      draftIdRef.current = id;
      openDraft.current = id;
      setDraftId(id);
      sessionStorage.setItem(uploadSessionKey(id), uploadSessionId);
    }
    await api.patch(`/cases/drafts/${id}`, { ...body, step: stepKey });
    lastSaved.current = JSON.stringify(travelers);
    syncDraftUrl(id);
    return id;
  };

  const saveParty = (travelers, stepKey) => {
    const run = saveQueue.current.then(() => writeDraft(travelers, stepKey));
    saveQueue.current = run.catch(() => {});
    return run;
  };

  /** Create the draft on first save, then keep it in sync on every step change. */
  const persistDraft = async (stepKey) => {
    const travelers = buildPartyPayload();
    setParty(travelers.map((m) => blankTravelerMember(m)));
    return saveParty(travelers, stepKey);
  };

  // Keep typed answers and uploads safe between steps, so a refresh loses nothing
  useEffect(() => {
    if (!schema || !draftLoaded || pendingDraftStep != null || isMobileConnect || submitting) return undefined;
    const stepKey = buildApplySteps(schema)[step]?.key;
    if (!FORM_STEPS.includes(stepKey)) return undefined;
    const travelers = buildPartyPayload();
    const snapshot = JSON.stringify(travelers);
    if (draftIdRef.current && lastSaved.current == null) lastSaved.current = snapshot; // just loaded
    const started = draftIdRef.current || travelers.some((m) => m.dob || m.passport_number);
    if (!started || snapshot === lastSaved.current) return undefined;
    const timer = setTimeout(() => {
      saveParty(travelers, stepKey).catch(() => {}); // Continue saves again and reports problems
    }, 1500);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [schema, draftLoaded, pendingDraftStep, isMobileConnect, submitting, step, party, traveler, fields, uploads]);

  const handleProductGone = () => {
    toast.error("This visa product is no longer available. Please choose another visa.");
    router.push("/");
  };

  const goNext = async () => {
    const activeSteps = buildApplySteps(schema);
    const next = Math.min(activeSteps.length - 1, step + 1);
    const nextKey = activeSteps[next]?.key || "review";
    const fromKey = activeSteps[step]?.key || "traveler";
    const [first] = buildPartyPayload();
    setSavingDraft(true);
    try {
      await persistDraft(nextKey);
      track("apply_step_continue", { product_id: productId, from: fromKey, to: nextKey });
      // Every step starts with the first traveler, so nobody is overlooked
      setActiveIndex(0);
      loadWorkingFromMember(blankTravelerMember(first));
      setStep(next);
    } catch (e) {
      if (e.response?.status === 410) {
        handleProductGone();
      } else {
        toast.error("Couldn't save your progress. Check your connection and try again.");
      }
    } finally {
      setSavingDraft(false);
    }
  };

  const openStop = (stop) => {
    const nextParty = flushActiveIntoParty();
    setParty(nextParty);
    setActiveIndex(stop.traveler);
    loadWorkingFromMember(nextParty[stop.traveler]);
    setSectionIndex(stop.section);
    setStopTick((n) => n + 1);
  };

  const goBack = async () => {
    if (step === 0) return;
    const activeSteps = buildApplySteps(schema);
    const prev = Math.max(0, step - 1);
    const prevKey = activeSteps[prev]?.key || "traveler";
    const fromKey = activeSteps[step]?.key || "traveler";
    setSavingDraft(true);
    try {
      await persistDraft(prevKey);
      track("apply_step_back", { product_id: productId, from: fromKey, to: prevKey });
      setStep(prev);
    } catch (e) {
      if (e.response?.status === 410) {
        handleProductGone();
      } else {
        toast.error("Couldn't save your progress. Check your connection and try again.");
      }
    } finally {
      setSavingDraft(false);
    }
  };

  const saveAndExit = async () => {
    const activeSteps = buildApplySteps(schema);
    const stepKey = activeSteps[step]?.key || "traveler";
    setSavingDraft(true);
    try {
      const id = await persistDraft(stepKey);
      track("apply_save_exit", { product_id: productId, step: stepKey, draft_id: id });
      toast.success("Progress saved — resume anytime from My account.");
      router.push("/account");
    } catch (e) {
      if (e.response?.status === 410) {
        handleProductGone();
      } else {
        toast.error(e.response?.data?.detail || "Couldn't save your progress");
      }
    } finally {
      setSavingDraft(false);
    }
  };

  const prefillFromProfile = async (id) => {
    if (!id) return;
    try {
      const r = await api.get(`/customers/me/traveler-profiles/${id}`);
      const p = r.data;
      setTraveler((prev) => ({
        ...prev,
        full_name: p.full_name || "",
        dob: p.dob || "",
        passport_number: p.passport_number || "",
        passport_issue_date: p.passport_issue_date || "",
        passport_expiry_date: p.passport_expiry_date || "",
        gender: p.gender || "",
        nationality: p.nationality || "",
        // Where the contact is asked on its own, choosing a person does not change it
        phone: normalizePhoneValue((asksContactOnce(schema) && prev.phone) || p.phone || prev.phone || ""),
        email: (asksContactOnce(schema) && prev.email) || p.email || prev.email || "",
        relationship: p.relationship || prev.relationship || (activeIndex === 0 ? "self" : "other"),
      }));
      track("apply_traveler_prefill", { product_id: productId, profile_id: id });
      toast.success(`Prefilled from ${p.full_name}`);
    } catch {
      toast.error("Couldn't load that traveler profile");
    }
  };

  const handleAddTraveler = async (fromProfileId = null) => {
    if (party.length >= APPLY_MAX_TRAVELERS) {
      toast.error(`You can add up to ${APPLY_MAX_TRAVELERS} travelers`);
      return;
    }
    const nextParty = flushActiveIntoParty();
    let seed = { relationship: "other" };
    if (fromProfileId) {
      try {
        const r = await api.get(`/customers/me/traveler-profiles/${fromProfileId}`);
        const p = r.data;
        seed = {
          full_name: p.full_name || "",
          dob: p.dob || "",
          passport_number: p.passport_number || "",
          passport_issue_date: p.passport_issue_date || "",
          passport_expiry_date: p.passport_expiry_date || "",
          gender: p.gender || "",
          nationality: p.nationality || "",
          phone: normalizePhoneValue(p.phone || ""),
          email: p.email || "",
          relationship: p.relationship || "other",
        };
      } catch {
        toast.error("Couldn't load that traveler profile");
        return;
      }
    }
    const member = blankTravelerMember(seed);
    nextParty.push(member);
    setParty(nextParty);
    setActiveIndex(nextParty.length - 1);
    loadWorkingFromMember(member);
    track("apply_traveler_added", { product_id: productId, count: nextParty.length, from_profile: Boolean(fromProfileId) });
  };

  /** One more person, without leaving the one being filled in. */
  const addBlankTraveler = () => {
    if (party.length >= APPLY_MAX_TRAVELERS) return;
    setParty([...flushActiveIntoParty(), blankTravelerMember({ relationship: "other" })]);
    track("apply_traveler_added", { product_id: productId, count: party.length + 1, from_profile: false });
  };

  /** One answer of any traveler, also of those not being filled in now. */
  const changeMember = (index, key, value) => {
    if (index === activeIndex) setTraveler((prev) => ({ ...prev, [key]: value }));
    else setParty((prev) => prev.map((m, i) => (i === index ? { ...m, [key]: value } : m)));
  };
  /** Where email and phone are asked once, they belong to the first traveler. */
  const changeContact = (key, value) => changeMember(0, key, value);

  /** A saved person takes the place of an empty or equally named traveler, or else joins the list. */
  const addSavedTraveler = async (id) => {
    const saved = profiles.find((p) => p.id === id);
    const nameOf = (m) => (m?.full_name || "").trim().toLowerCase();
    const members = flushActiveIntoParty();
    const place = members.findIndex((m) => !m.passport_number && (!nameOf(m) || nameOf(m) === nameOf(saved)));
    if (place < 0) {
      await handleAddTraveler(id);
      return;
    }
    if (place !== activeIndex) switchActiveTraveler(place);
    await prefillFromProfile(id);
  };

  /** A finished upload goes to the traveler it was made for, who may no longer be on screen. */
  const saveUpload = (memberId, doc, upload) => {
    const file = { ...upload, storage_key: upload.storage_key || upload.key || null };
    if (activeMemberId.current === memberId) {
      setUploads((prev) => ({ ...prev, [doc.doc_key]: file }));
    } else {
      setParty((prev) => prev.map((m) => (m.id === memberId
        ? { ...m, document_uploads: uploadsArrayFromMap({ ...uploadsMapFromArray(m.document_uploads), [doc.doc_key]: file }) }
        : m)));
    }
    // Tell the phone, if one is connected
    if (uploadSessionId && phoneUploads) {
      api
        .post("/documents/notify-upload", {
          session_id: uploadSessionId,
          doc_key: doc.doc_key,
          document_type: doc.doc_key,
          name: doc.name,
          status: "uploaded",
          file_url: file.file_url || "",
          filename: file.filename || `${doc.doc_key}.jpg`,
          storage_key: file.storage_key,
        })
        .catch(() => {});
    }
  };

  const handleRemoveTraveler = (idx) => {
    if (party.length <= 1) return;
    const nextParty = flushActiveIntoParty();
    if (nextParty.length <= 1) return;
    nextParty.splice(idx, 1);
    let newIdx = activeIndex;
    if (idx < activeIndex) newIdx = activeIndex - 1;
    else if (idx === activeIndex) newIdx = Math.min(activeIndex, nextParty.length - 1);
    setParty(nextParty);
    setActiveIndex(newIdx);
    loadWorkingFromMember(nextParty[newIdx]);
    track("apply_traveler_removed", { product_id: productId, count: nextParty.length });
  };

  if (productLoading || !draftLoaded) {
    return (
      <div className="max-w-4xl mx-auto px-5 md:px-10 py-10 space-y-4">
        <Skeleton className="h-12" />
        <Skeleton className="h-80" />
      </div>
    );
  }

  if (productErr?.response?.status === 404) {
    return (
      <div className="max-w-3xl mx-auto px-5 py-24 text-center">
        <Stamp tone="muted" size="lg" className="mx-auto mb-6">
          No longer available
        </Stamp>
        <h1 className="font-display text-3xl text-navy mb-3">This visa is no longer offered</h1>
        <p className="text-ink-muted mb-6">Please choose from our current selection.</p>
        <Button onClick={() => router.push("/")} data-testid="apply-back-catalog">
          Back to catalog
        </Button>
      </div>
    );
  }

  if (productError || !schema) {
    return (
      <div className="max-w-3xl mx-auto px-5 py-16">
        <ErrorState title="Couldn't load this visa" onRetry={() => refetch()} />
      </div>
    );
  }

  const feeBreakdown = computeFeeBreakdown({
    govtFee: schema.fees?.govt_fee,
    serviceFee: schema.fees?.service_fee,
    headcount: Math.max(1, party.length),
  });
  const activeSteps = buildApplySteps(schema);
  const currentStepKey = activeSteps[step]?.key || "traveler";
  const requiresPassport = productRequiresPassport(schema);
  const passportMinMonths = schema.passport_min_validity_months || 6;

  const partyForValidation = flushActiveIntoParty();
  const activeSchema = schemaForProfile(schema, traveler.profile);
  const sections = detailSections(activeSchema, partyForValidation[activeIndex]);
  const currentSection = Math.min(sectionIndex, Math.max(0, sections.length - 1));
  const stops = stepStops(currentStepKey, schema, partyForValidation);
  const stopIndex = stops.findIndex((s) => s.traveler === activeIndex && s.section === (currentStepKey === "details" ? currentSection : 0));
  const currentStop = stops[stopIndex];
  // On the last page: an earlier step that is no longer complete
  const unfinishedStep = currentStepKey === "payment"
    ? activeSteps.find((s) => FORM_STEPS.includes(s.key) && stepStops(s.key, schema, partyForValidation).some((stop) => !stop.ready))
    : null;

  const continueStep = () => {
    if (currentStop) seenStops.current.add(currentStop.id);
    const next = stops.find((s) => s !== currentStop && (!s.ready || (s.open && !seenStops.current.has(s.id))));
    if (next) openStop(next);
    else goNext();
  };
  const backStep = () => (stopIndex > 0 ? openStop(stops[stopIndex - 1]) : goBack());

  const finished = stops.filter((s) => s.ready && (!s.open || seenStops.current.has(s.id))).length;
  const percent = Math.round(((step + (stops.length ? finished / (stops.length + 1) : 0)) / activeSteps.length) * 100);
  // Countries on the new page get its look here too
  const themed = Boolean(schema.page_content);

  const passportMinDate = new Date();
  passportMinDate.setMonth(passportMinDate.getMonth() + passportMinMonths);
  const passportValid = !requiresPassport
    ? true
    : traveler.passport_expiry_date
      ? new Date(traveler.passport_expiry_date) >= passportMinDate
      : false;

  const continueBlocked = Boolean(unfinishedStep || (currentStop && !currentStop.ready));

  const blockedHint = (() => {
    if (!continueBlocked) return null;
    if (unfinishedStep) return `Please complete "${unfinishedStep.label}" first`;
    const passportStep = isPassportFirst(schema) ? "documents" : "traveler";
    if (currentStepKey === "traveler" && passportStep !== "traveler") {
      const [first] = partyForValidation;
      if (partyForValidation.some((m) => !(m.full_name || "").trim())) return "Fill in the name of every traveler to continue";
      if ((first.phone || "").trim() && !isValidPhone(first.phone)) return "Enter a valid phone number for the selected country";
      return "Fill in your email and phone number to continue";
    }
    if (currentStepKey === "documents" && passportStep === "documents") {
      const missing = activeSchema.documents.filter((d) => d.required !== false && !uploads[d.doc_key]);
      const who = travelerLabel(partyForValidation[activeIndex], activeIndex);
      if (missing.length) return `Upload for ${who}: ${missing.map((d) => d.name).join(", ")}`;
      if (traveler.passport_expiry_date && !passportValid) {
        return `Passport must be valid at least ${passportMinMonths} more month${passportMinMonths === 1 ? "" : "s"}`;
      }
      return `Complete the passport details of ${who} to continue`;
    }
    if (currentStepKey === "traveler") {
      if (requiresPassport && traveler.passport_expiry_date && !passportValid) {
        return `Passport must be valid at least ${passportMinMonths} more month${passportMinMonths === 1 ? "" : "s"}`;
      }
      if ((traveler.phone || "").trim() && !isValidPhone(traveler.phone)) {
        return "Enter a valid phone number for the selected country";
      }
      if (isArrivalCard(schema)) {
        const [first] = partyForValidation;
        if (!first.email?.trim() || !isValidPhone(first.phone)) return "Fill in your email and phone number to continue";
        return `Complete the details of ${travelerLabel(partyForValidation[activeIndex], activeIndex)} to continue`;
      }
      return "Fill all required traveler fields to continue";
    }
    if (currentStepKey === "documents") return "Upload all required documents to continue";
    return "Answer all required questions to continue";
  })();

  const finishCheckout = (checkout, members) => {
    sessionStorage.removeItem(draftKey(productId));
    clearEligibility(productId);
    if (draftId) sessionStorage.removeItem(uploadSessionKey(draftId));
    const primaryCaseId = checkout.data.primary_case_id || checkout.data.case_id;
    const caseIds = checkout.data.case_ids || (primaryCaseId ? [primaryCaseId] : []);
    track("apply_payment_success", {
      product_id: productId,
      case_id: primaryCaseId,
      case_ids: caseIds,
      traveler_count: checkout.data.traveler_count || members.length,
    });
    const paid = checkout.data.payment_status === "paid";
    toast.success(
      paid
        ? "Payment received. Your application is submitted."
        : members.length > 1
          ? `Application submitted for ${members.length} travelers. Payment is awaiting confirmation.`
          : "We received your application. Payment is awaiting confirmation."
    );
    router.push(`/status/${primaryCaseId}`);
  };
  cashfreeHandlersRef.current = { finishCheckout, buildPartyPayload };

  const submit = async (opts = {}) => {
    if (opts.cashfree) {
      setSubmitting(true);
      try {
        const did = await persistDraft("payment");
        const returnUrl = `${window.location.origin}/apply/${productId}?cashfree_order_id={order_id}&draft_id=${did}`;
        const created = await api.post("/cases/checkout/cashfree/create-order", {
          draft_id: did,
          return_url: returnUrl,
        });
        const order = created.data || {};
        if (!order.payment_session_id) {
          toast.error("Card payment is not available right now.");
          return;
        }
        await openCashfreeCheckout(order.payment_session_id, order.environment || order.cashfree_env);
        const checkout = await api.post("/cases/checkout/cashfree/verify", {
          draft_id: did,
          order_id: order.order_id,
        });
        if (checkout.data.status === "success") {
          const members = buildPartyPayload();
          if (saveAsProfile) {
            for (const m of members) {
              if (!m.passport_number) continue;
              try {
                await api.post("/customers/me/traveler-profiles", {
                  full_name: m.full_name,
                  relationship: m.relationship || "self",
                  dob: m.dob,
                  passport_number: m.passport_number,
                  passport_issue_date: m.passport_issue_date,
                  passport_expiry_date: m.passport_expiry_date,
                  gender: m.gender,
                  nationality: m.nationality || null,
                  phone: m.phone,
                  email: m.email,
                });
              } catch {
                /* non-blocking */
              }
            }
          }
          finishCheckout(checkout, members);
        } else {
          track("apply_payment_failure", { product_id: productId, draft_id: did });
          toast.error("Could not confirm the payment. You can try again.");
        }
      } catch (e) {
        if (e.response?.status === 410) {
          handleProductGone();
        } else {
          toast.error(e.response?.data?.detail || e.message || "Payment was not completed");
        }
      } finally {
        setSubmitting(false);
      }
      return;
    }
    const proof = opts.proof;
    if (!proof?.file_url || !proof?.filename) {
      toast.error("Upload a payment receipt before submitting");
      return;
    }
    setSubmitting(true);
    try {
      const did = await persistDraft("payment");
      const checkout = await api.post("/cases/checkout", {
        draft_id: did,
        outcome: "success",
        payment_method: "neft",
        payment_proof: {
          file_url: proof.file_url,
          filename: proof.filename,
          storage_key: proof.storage_key || proof.key || null,
        },
      });
      if (checkout.data.status === "success") {
        const members = buildPartyPayload();
        if (saveAsProfile) {
          for (const m of members) {
            if (!m.passport_number) continue;
            try {
              await api.post("/customers/me/traveler-profiles", {
                full_name: m.full_name,
                relationship: m.relationship || "self",
                dob: m.dob,
                passport_number: m.passport_number,
                passport_issue_date: m.passport_issue_date,
                passport_expiry_date: m.passport_expiry_date,
                gender: m.gender,
                nationality: m.nationality || null,
                phone: m.phone,
                email: m.email,
              });
            } catch {
              /* non-blocking */
            }
          }
        }
        finishCheckout(checkout, members);
      } else {
        track("apply_payment_failure", { product_id: productId, draft_id: did });
        toast.error("Could not submit the application. You can try again.");
      }
    } catch (e) {
      if (e.response?.status === 410) {
        handleProductGone();
      } else {
        toast.error(e.response?.data?.detail || "Something went wrong");
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (isMobileConnect) {
    const qSession = searchParams.get("session_id");
    const qDraft = searchParams.get("draft");
    return (
      <MobileConnectFlow
        productId={productId}
        draftId={qDraft || draftId || draftParam}
        sessionId={qSession || uploadSessionId}
        schema={schemaForProfile(schema, party[0]?.profile)}
      />
    );
  }

  return (
    <div
      ref={applyRootRef}
      className={cn("mx-auto px-4 md:px-6 py-2 md:py-3 pb-40 md:pb-6", themed ? "visa-theme max-w-6xl" : "max-w-4xl")}
      data-testid="apply-root"
    >
      <div className="mb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <span className="text-4xl md:text-5xl shrink-0 drop-shadow-sm">{schema.country_flag}</span>
          <div className="min-w-0">
            <h1 className="font-display text-2xl md:text-4xl text-navy leading-tight md:truncate">{schema.title}</h1>
            <div className="text-xs font-mono uppercase tracking-widest text-ink-muted mt-1.5 hidden md:block">
              {readyText(schema)} · {INR.format(feeBreakdown.total)}
              {feeBreakdown.headcount > 1 ? ` · ${feeBreakdown.headcount} travelers` : ""}
            </div>
          </div>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={saveAndExit}
          disabled={savingDraft || submitting}
          data-testid="apply-save-exit"
          className="shrink-0 rounded-full border-border/60 hover:bg-surface-card hidden sm:inline-flex"
        >
          {savingDraft ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
          <span>Save &amp; exit</span>
        </Button>
      </div>

      {themed && <ProgressBar percent={percent} label={`Step ${step + 1} of ${activeSteps.length} · ${activeSteps[step]?.label || ""}`} />}
      <div className={themed ? "grid grid-cols-1 lg:grid-cols-[240px_minmax(0,1fr)] gap-6 items-start" : undefined}>
      {themed && (
        <StepSidebar steps={activeSteps} step={step} onStep={setStep} breakdown={feeBreakdown} readyText={readyText(schema)} points={isPassportFirst(schema) ? [] : schema.page_content?.hero_points} />
      )}
      <div className="relative overflow-visible rounded-[24px] bg-[var(--glass)] backdrop-blur-xl border border-[var(--border-glass)] shadow-[var(--shadow-premium)]">
        {!themed && <div className="px-5 md:px-8 py-3 md:py-4 border-b border-[var(--border-glass)] bg-white/40">
          <div className="flex items-center gap-2 md:gap-4 overflow-x-auto" data-testid="apply-steps">
            {activeSteps.map((s, i) => {
              const isComplete = i < step;
              const isCurrent = i === step;
              const canJump = isComplete;
              return (
                <React.Fragment key={s.key}>
                  <button
                    type="button"
                    disabled={!canJump}
                    onClick={() => {
                      if (!canJump) return;
                      setStep(i);
                    }}
                    aria-label={canJump ? `Go back to ${s.label}` : s.label}
                    aria-current={isCurrent ? "step" : undefined}
                    data-testid={`apply-step-${s.key}`}
                    className={cn(
                      "flex items-center gap-2 shrink-0 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-navy/40",
                      canJump ? "cursor-pointer hover:opacity-90" : "cursor-default"
                    )}
                  >
                    <div
                      className={cn(
                        "w-8 h-8 rounded-full flex items-center justify-center text-xs font-mono font-semibold transition-colors duration-300",
                        isComplete ? "bg-navy text-white" : isCurrent ? "border-2 border-navy text-navy bg-white" : "border-2 border-border text-ink-muted bg-white/50"
                      )}
                    >
                      {isComplete ? <Check className="w-4 h-4" /> : i + 1}
                    </div>
                    <span className={cn(
                      "text-[11px] md:text-xs uppercase font-mono tracking-wider transition-colors duration-300",
                      isCurrent ? "text-navy font-bold" : "text-ink-muted"
                    )}>
                      {s.label}
                    </span>
                  </button>
                  {i < activeSteps.length - 1 && (
                    <div className="flex-1 h-px min-w-[20px] bg-border/60 overflow-hidden rounded-full">
                      <motion.div
                        className="h-full bg-navy"
                        initial={{ width: "0%" }}
                        animate={{ width: isComplete ? "100%" : "0%" }}
                        transition={{ duration: 0.4 }}
                      />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>}

        <div className="p-5 md:p-8 pt-6">
          {schema.apply_notice ? (
            <p className="mb-6 flex gap-3 rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-ink" data-testid="apply-notice">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
              <span className="min-w-0 break-words">{schema.apply_notice}</span>
            </p>
          ) : null}
          <div className="min-h-[300px]">
              <div key={currentStepKey}>
                {currentStepKey === "traveler" && isArrivalCard(schema) && (
                  <ArrivalCardStep
                    schema={activeSchema}
                    sections={sections}
                    fields={fields}
                    setFields={setFields}
                    traveler={traveler}
                    setTraveler={setTraveler}
                    party={partyForValidation}
                    ready={stops.map((s) => s.ready)}
                    activeIndex={activeIndex}
                    onSelectTraveler={switchActiveTraveler}
                    onAddTraveler={addBlankTraveler}
                    onRemoveTraveler={handleRemoveTraveler}
                    onContact={changeContact}
                    profiles={profiles}
                    onPrefill={prefillFromProfile}
                    saveAsProfile={saveAsProfile}
                    setSaveAsProfile={setSaveAsProfile}
                    passportMinMonths={passportMinMonths}
                    passportValid={passportValid}
                  />
                )}
                {currentStepKey === "traveler" && isPassportFirst(schema) && (
                  <TravelersStep
                    party={partyForValidation}
                    onName={(i, name) => changeMember(i, "full_name", name)}
                    onContact={changeContact}
                    onAddTraveler={addBlankTraveler}
                    onRemoveTraveler={handleRemoveTraveler}
                    profiles={profiles}
                    onSavedTraveler={addSavedTraveler}
                  />
                )}
                {currentStepKey === "traveler" && !asksContactOnce(schema) && (
                  <TravelerStep
                    key={party[activeIndex]?.id || "traveler"}
                    traveler={traveler}
                    setTraveler={setTraveler}
                    profiles={profiles}
                    onPrefill={prefillFromProfile}
                    saveAsProfile={saveAsProfile}
                    setSaveAsProfile={setSaveAsProfile}
                    passportMinMonths={passportMinMonths}
                    passportValid={passportValid}
                    requiresPassport={requiresPassport}
                    party={partyForValidation}
                    activeIndex={activeIndex}
                    onSelectTraveler={switchActiveTraveler}
                    onAddTraveler={handleAddTraveler}
                    onRemoveTraveler={handleRemoveTraveler}
                  />
                )}
                {currentStepKey === "profile" && (
                  <ProfileStep
                    schema={schema}
                    profile={traveler.profile || {}}
                    onChange={(profile) => setTraveler((p) => ({ ...p, profile }))}
                    party={partyForValidation}
                    activeIndex={activeIndex}
                    onSelectTraveler={switchActiveTraveler}
                  />
                )}
                {currentStepKey === "details" && (
                  <DetailsStep
                    schema={activeSchema}
                    sections={sections}
                    sectionIndex={currentSection}
                    onSection={setSectionIndex}
                    fields={fields}
                    setFields={setFields}
                    party={partyForValidation}
                    activeIndex={activeIndex}
                    onSelectTraveler={switchActiveTraveler}
                    hiddenCount={activeSchema.fields.length - sections.reduce((n, sec) => n + sec.fields.length, 0)}
                  />
                )}
                {currentStepKey === "documents" && isPassportFirst(schema) && (
                  <PassportDocumentsStep
                    schema={activeSchema}
                    uploads={uploads}
                    onUpload={saveUpload}
                    traveler={traveler}
                    setTraveler={setTraveler}
                    party={partyForValidation}
                    ready={stops.map((s) => s.ready)}
                    activeIndex={activeIndex}
                    onSelectTraveler={switchActiveTraveler}
                    onRemoveTraveler={handleRemoveTraveler}
                    saveAsProfile={saveAsProfile}
                    setSaveAsProfile={setSaveAsProfile}
                    passportMinMonths={passportMinMonths}
                    passportValid={passportValid}
                    phone={phoneUploads ? { productId, draftId, sessionId: uploadSessionId } : null}
                  />
                )}
                {currentStepKey === "documents" && !isPassportFirst(schema) && (
                  <DocsStep
                    schema={activeSchema}
                    uploads={uploads}
                    onUpload={saveUpload}
                    party={partyForValidation}
                    activeIndex={activeIndex}
                    onSelectTraveler={switchActiveTraveler}
                    productId={productId}
                    draftId={draftId}
                    sessionId={uploadSessionId}
                  />
                )}
                {currentStepKey === "payment" && (
                  <ReviewStep
                    schema={schema}
                    party={partyForValidation}
                    requiresPassport={requiresPassport}
                    activeSteps={activeSteps}
                    onEditStep={(key, travelerIndex) => {
                      const idx = activeSteps.findIndex((s) => s.key === key);
                      if (idx < 0) return;
                      if (travelerIndex !== undefined) switchActiveTraveler(travelerIndex);
                      setStep(idx);
                    }}
                  />
                )}
                {currentStepKey === "payment" && !unfinishedStep && (
                  <PaymentStep
                    breakdown={feeBreakdown}
                    submit={submit}
                    submitting={submitting}
                    persistDraft={persistDraft}
                  />
                )}
              </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[var(--border-glass)] hidden md:block">
            <div className="flex items-center justify-between">
              <Button type="button" variant="secondary" onClick={backStep} disabled={(step === 0 && stopIndex <= 0) || savingDraft} data-testid="apply-back" className="rounded-full px-6 bg-white/50 hover:bg-white">
                ← Back
              </Button>
              {step < activeSteps.length - 1 && (
                <div className="flex items-center gap-3">
                  <Button type="button" variant="outline" onClick={saveAndExit} disabled={savingDraft || submitting} data-testid="apply-save-exit-bottom" className="rounded-full px-6 border-border/60 hover:bg-surface-card">
                    Save &amp; exit
                  </Button>
                  <Button type="button" onClick={continueStep} disabled={savingDraft || continueBlocked} data-testid="apply-continue" className="rounded-full px-8 shadow-sm hover:shadow transition-shadow">
                    {savingDraft && <Loader2 className="w-3.5 h-3.5 animate-spin" />} Continue →
                  </Button>
                </div>
              )}
            </div>
            {blockedHint && (
              <motion.p
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="text-xs font-medium text-danger/80 text-right mt-3" data-testid="apply-blocked-hint" role="status"
              >
                {blockedHint}
              </motion.p>
            )}
          </div>
        </div>
      </div>
      </div>

      <ApplyMobileFooter
        breakdown={feeBreakdown}
        readyText={readyText(schema)}
        atStart={step === 0 && stopIndex <= 0}
        lastStep={step >= activeSteps.length - 1}
        savingDraft={savingDraft}
        submitting={submitting}
        continueBlocked={continueBlocked}
        blockedHint={blockedHint}
        onBack={backStep}
        onSaveExit={saveAndExit}
        onContinue={continueStep}
      />
    </div>
  );
}

function ApplyMobileFooter({
  breakdown,
  readyText,
  atStart,
  lastStep,
  savingDraft,
  submitting,
  continueBlocked,
  blockedHint,
  onBack,
  onSaveExit,
  onContinue,
}) {
  return (
    <div
      className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-border bg-white/95 backdrop-blur safe-area-pb"
      data-testid="apply-fee-sheet"
    >
      <Drawer>
        <DrawerTrigger asChild>
          <button type="button" className="w-full flex items-center justify-between px-5 py-2.5 text-left border-b border-border/60" aria-label="Open fee summary">
            <div>
              <div className="text-[10px] uppercase font-mono tracking-widest text-ink-muted">Fee summary</div>
              <div className="font-display text-base text-navy leading-tight">{INR.format(breakdown.total)}</div>
              {breakdown.headcount > 1 && (
                <div className="text-[10px] font-mono uppercase text-ink-muted">
                  {breakdown.headcount} × {INR.format(breakdown.unitTotal)}
                </div>
              )}
            </div>
            <span className="inline-flex items-center gap-1 text-xs text-teal">
              Details <ChevronUp className="w-4 h-4" />
            </span>
          </button>
        </DrawerTrigger>
        <DrawerContent className="px-5 pb-8">
          <DrawerHeader>
            <DrawerTitle className="font-display text-navy">Fee breakdown</DrawerTitle>
          </DrawerHeader>
          <div className="space-y-2 text-sm">
            {breakdown.headcount > 1 && (
              <div className="flex justify-between text-ink-muted pb-2 border-b border-border">
                <span>{breakdown.headcount} travelers × unit fee</span>
                <span className="font-mono">{breakdown.headcount} × {INR.format(breakdown.unitTotal)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-ink-muted">Government fee (incl. GST)</span>
              <span className="font-mono">{INR.format(breakdown.govtFee)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-muted">Service fee (excl. GST)</span>
              <span className="font-mono">{INR.format(breakdown.serviceFee)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-muted">GST on service ({breakdown.gstPercent}%)</span>
              <span className="font-mono">{INR.format(breakdown.serviceGst)}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-border font-medium">
              <span>Total</span>
              <span className="font-display text-xl text-navy">{INR.format(breakdown.total)}</span>
            </div>
            <p className="text-xs text-ink-muted pt-2">{readyText} · no hidden charges</p>
          </div>
        </DrawerContent>
      </Drawer>
      <div className="px-4 py-2.5 flex items-center gap-2">
        <Button type="button" variant="secondary" onClick={onBack} disabled={atStart || savingDraft} data-testid="apply-back-mobile" className="rounded-full px-4 shrink-0">
          ←
        </Button>
        {!lastStep && (
          <>
            <Button type="button" variant="outline" onClick={onSaveExit} disabled={savingDraft || submitting} data-testid="apply-save-exit-mobile" className="rounded-full px-3 shrink-0 border-border/60">
              <Save className="w-3.5 h-3.5" />
            </Button>
            <Button type="button" onClick={onContinue} disabled={savingDraft || continueBlocked} data-testid="apply-continue-mobile" className="rounded-full flex-1 shadow-sm">
              {savingDraft && <Loader2 className="w-3.5 h-3.5 animate-spin" />} Continue →
            </Button>
          </>
        )}
      </div>
      {blockedHint && (
        <p className="px-4 pb-2 text-[11px] font-medium text-danger/80 text-right" data-testid="apply-blocked-hint-mobile" role="status">
          {blockedHint}
        </p>
      )}
    </div>
  );
}

function TravelerStep({
  traveler,
  setTraveler,
  profiles,
  onPrefill,
  saveAsProfile,
  setSaveAsProfile,
  passportMinMonths,
  passportValid,
  requiresPassport,
  party,
  activeIndex,
  onSelectTraveler,
  onAddTraveler,
  onRemoveTraveler,
}) {
  const edit = useTravelerFields({ setTraveler, requiresPassport });
  const { upd } = edit;
  const [addProfileId, setAddProfileId] = useState("");
  const canAdd = (party?.length || 0) < APPLY_MAX_TRAVELERS;

  const handleAddFromProfile = (v) => {
    if (!v) return;
    setAddProfileId("");
    onAddTraveler(v);
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
      <StepTitle title="Traveler details">
        {requiresPassport
          ? "As per your passport. We only accept Indian passports. Add family members if traveling together."
          : "Tell us who is traveling. Add family members if applying together."}
      </StepTitle>

      <div className="mb-5 space-y-3" data-testid="party-list">
        <div className="flex items-center gap-2 text-[10px] uppercase font-mono tracking-widest text-ink-muted">
          <Users className="w-3.5 h-3.5" />
          Travelers ({party.length}/{APPLY_MAX_TRAVELERS})
        </div>
        <div className="space-y-2">
          {party.map((m, i) => {
            const selected = i === activeIndex;
            const label = memberDisplayName(m, i);
            return (
              <div
                key={m.id || i}
                className={cn(
                  "flex items-center gap-3 p-3 rounded-xl border transition-colors",
                  selected ? "border-navy/40 bg-navy/5" : "border-border bg-surface"
                )}
                data-testid={`party-card-${i}`}
              >
                <button
                  type="button"
                  onClick={() => onSelectTraveler(i)}
                  aria-label={`Edit traveler ${label}`}
                  aria-pressed={selected}
                  tabIndex={0}
                  className="flex-1 min-w-0 text-left"
                  data-testid={`party-select-${i}`}
                >
                  <div className="font-medium text-sm text-ink truncate">{label}</div>
                  <div className="text-[11px] font-mono uppercase tracking-widest text-ink-muted mt-0.5">
                    {m.relationship || "self"} · {maskPassport(m.passport_number)}
                  </div>
                </button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => onSelectTraveler(i)}
                  aria-label={`Edit ${label}`}
                  data-testid={`party-edit-${i}`}
                  className="rounded-full shrink-0"
                >
                  Edit
                </Button>
                {party.length > 1 && (
                  <button
                    type="button"
                    onClick={() => onRemoveTraveler(i)}
                    aria-label={`Remove traveler ${label}`}
                    tabIndex={0}
                    data-testid={`party-remove-${i}`}
                    className="p-2 rounded-full text-ink-muted hover:text-danger hover:bg-danger/10 transition-colors shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {canAdd && (
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => onAddTraveler(null)}
              aria-label="Add another traveler"
              data-testid="party-add-blank"
              className="rounded-full"
            >
              <Plus className="w-3.5 h-3.5" />
              Add traveler
            </Button>
            {profiles.length > 0 && (
              <SearchableSelect
                data-testid="party-add-from-profile"
                className="w-auto min-w-[14rem]"
                clearable={false}
                placeholder="Add from saved profile…"
                searchPlaceholder="Search travelers…"
                value={addProfileId || ""}
                onChange={handleAddFromProfile}
                options={profiles.map((p) => ({
                  value: p.id,
                  label: `${p.full_name} (${p.relationship}) · ${p.passport_number_masked || "no passport"}`,
                }))}
              />
            )}
          </div>
        )}
      </div>

      <div className="mb-3 text-xs font-mono uppercase tracking-widest text-navy">
        Editing · {memberDisplayName(traveler, activeIndex)}
      </div>

      {requiresPassport && (
        <PassportScanner
          traveler={traveler}
          setTraveler={setTraveler}
          onStatuses={edit.handleOcrStatuses}
          onManual={() => edit.setOcrStatuses({})}
        />
      )}

      {profiles.length > 0 && (
        <div className="bg-surface border border-border rounded-xl p-3 mb-4 flex flex-wrap items-center gap-3" data-testid="prefill-panel">
          <User className="w-4 h-4 text-navy" />
          <span className="text-sm text-ink-muted">Prefill this traveler from a saved profile:</span>
          <SearchableSelect
            data-testid="prefill-select"
            className="w-auto min-w-[12rem]"
            clearable={false}
            placeholder="— Choose someone —"
            searchPlaceholder="Search travelers…"
            value=""
            onChange={(v) => { if (v) onPrefill(v); }}
            options={profiles.map((p) => ({
              value: p.id,
              label: `${p.full_name} (${p.relationship}) · ${p.passport_number_masked || "no passport"}`,
            }))}
          />
        </div>
      )}

      <div className="space-y-6">
        <section>
          <h3 className="text-[10px] uppercase font-mono tracking-widest text-ink-muted mb-3">Personal</h3>
          <div className="grid md:grid-cols-2 gap-x-5 gap-y-4">
            <NameAndBirth traveler={traveler} edit={edit} requiresPassport={requiresPassport} />
            <Field label="Relationship">
              <SearchableSelect
                data-testid="traveler-relationship"
                clearable={false}
                value={traveler.relationship || (activeIndex === 0 ? "self" : "other")}
                onChange={(v) => upd("relationship", v || "other")}
                options={[
                  { value: "self", label: "Self" },
                  { value: "spouse", label: "Spouse" },
                  { value: "child", label: "Child" },
                  { value: "parent", label: "Parent" },
                  { value: "other", label: "Other" },
                ]}
              />
            </Field>
          </div>
        </section>

        {requiresPassport && (
          <section>
            <h3 className="text-[10px] uppercase font-mono tracking-widest text-ink-muted mb-3">Passport</h3>
            <div className="grid md:grid-cols-2 gap-x-5 gap-y-4">
              <PassportFields traveler={traveler} edit={edit} passportMinMonths={passportMinMonths} passportValid={passportValid} />
            </div>
          </section>
        )}

        <section>
          <h3 className="text-[10px] uppercase font-mono tracking-widest text-ink-muted mb-3">Contact</h3>
          <div className="grid md:grid-cols-2 gap-x-5 gap-y-4">
            <Field label="Phone" required>
              <PhoneField
                variant="static"
                data-testid="traveler-phone"
                value={traveler.phone || ""}
                onChange={(v) => upd("phone", v)}
                error={(traveler.phone || "").trim() && !isValidPhone(traveler.phone) ? "Invalid for selected country" : undefined}
              />
            </Field>
            <Field label="Email" required>
              <Input type="email" data-testid="traveler-email" value={traveler.email || ""} onChange={(e) => upd("email", e.target.value)} />
            </Field>
          </div>
        </section>
      </div>

      <label className="flex items-center gap-2 mt-6 text-sm text-ink-muted cursor-pointer" data-testid="save-as-profile-wrap">
        <input type="checkbox" checked={saveAsProfile} onChange={(e) => setSaveAsProfile(e.target.checked)} data-testid="save-as-profile" />
        <Save className="w-4 h-4" />
        Save travelers with passport details to my account for next time
      </label>
    </div>
  );
}

function DocsStep({ schema, uploads, onUpload, party, activeIndex, onSelectTraveler, productId, draftId, sessionId }) {
  const [showMobileModal, setShowMobileModal] = useState(false);
  const [showOptional, setShowOptional] = useState(false);
  const [showFloatingChip, setShowFloatingChip] = useState(false);
  const mobileBandRef = useRef(null);

  const allDocs = schema.documents || [];
  const requiredDocs = allDocs.filter((d) => d.required !== false);
  const optionalDocs = allDocs.filter((d) => d.required === false);
  const requiredTotal = requiredDocs.length;
  const requiredUploaded = requiredDocs.filter((d) => uploads[d.doc_key]).length;
  const progressPct = requiredTotal > 0 ? Math.round((requiredUploaded / requiredTotal) * 100) : 100;
  const missingRequired = requiredDocs.filter((d) => !uploads[d.doc_key]);
  const missingPreview = missingRequired.slice(0, 5);
  const missingExtra = Math.max(0, missingRequired.length - missingPreview.length);

  const showMobileUpload = (party?.length || 1) <= 1;

  useEffect(() => {
    if (!showMobileUpload) {
      setShowFloatingChip(false);
      return undefined;
    }
    const el = mobileBandRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowFloatingChip(!entry.isIntersecting);
      },
      { root: null, threshold: 0, rootMargin: "-64px 0px 0px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [showMobileUpload]);

  const renderDocList = (docs) => (
    <div className="space-y-3">
      {docs.map((d) => (
        <DocUploader
          key={`${party?.[activeIndex]?.id || "solo"}-${d.doc_key}`}
          doc={d}
          value={uploads[d.doc_key]}
          onUpload={(u) => onUpload(party?.[activeIndex]?.id, d, u)}
        />
      ))}
    </div>
  );

  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
      <StepTitle title="Upload your documents">
        Files are private and encrypted. Only your consultant sees them.
        {party?.length > 1 ? " Upload documents for each traveler." : ""}
      </StepTitle>
      <PartyTravelerTabs party={party} activeIndex={activeIndex} onSelectTraveler={onSelectTraveler} testIdPrefix="docs-party-tab" sticky />

      {showMobileUpload && (
        <div ref={mobileBandRef} className="sticky top-16 md:top-20 z-20 mb-5 -mx-0.5 px-0.5">
          <div className="rounded-2xl border border-teal/30 bg-gradient-to-br from-teal/10 via-white/95 to-white/90 backdrop-blur-md p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm ring-1 ring-teal/10">
            <div className="flex items-center gap-3.5 text-center sm:text-left w-full sm:w-auto">
              <div className="w-12 h-12 rounded-2xl bg-teal/15 text-teal flex items-center justify-center shrink-0 shadow-xs border border-teal/20">
                <Smartphone className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center justify-center sm:justify-start gap-2 flex-wrap">
                  <h3 className="text-sm font-semibold text-navy">Upload from Mobile</h3>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-mono tracking-wider font-semibold uppercase bg-teal/15 text-teal border border-teal/25">
                    Recommended
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-mono tracking-wider font-semibold uppercase bg-navy/5 text-navy/70 border border-navy/10">
                    Phone Camera
                  </span>
                </div>
                <p className="text-xs text-ink-muted mt-1 leading-relaxed">
                  Best for passport photos and scans — connect in seconds with a QR code. Your laptop updates live.
                </p>
              </div>
            </div>

            <Button
              type="button"
              onClick={() => setShowMobileModal(true)}
              data-testid="upload-from-mobile-trigger"
              aria-label="Upload documents from your mobile phone using a QR code"
              className="shrink-0 w-full sm:w-auto rounded-full px-6 py-2.5 text-sm font-medium bg-navy text-white hover:bg-navy/90 shadow-xs transition-all cursor-pointer"
            >
              <QrCode className="w-4 h-4" aria-hidden="true" />
              Upload from Mobile
            </Button>
          </div>
        </div>
      )}

      <div className="p-3.5 sm:p-4 rounded-2xl bg-white/80 border border-border/80 shadow-xs mb-4">
        <div className="flex items-center justify-between text-xs sm:text-sm mb-2">
          <span className="font-medium text-navy" data-testid="docs-progress-label">
            {requiredUploaded} of {requiredTotal} required uploaded
          </span>
          <span className="font-mono font-semibold text-teal text-xs tracking-wider">
            {progressPct}%
          </span>
        </div>
        <div className="w-full h-2 rounded-full bg-surface-muted overflow-hidden">
          <div
            className="h-full bg-teal rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        {missingRequired.length > 0 && (
          <p className="text-xs text-ink-muted mt-2.5 leading-relaxed" data-testid="docs-missing-summary">
            Still needed:{" "}
            {missingPreview.map((d) => d.name).join(", ")}
            {missingExtra > 0 ? ` and ${missingExtra} more` : ""}
          </p>
        )}
      </div>

      {requiredDocs.length > 0 && (
        <div className="mb-5">
          <h3 className="text-[10px] uppercase font-mono tracking-widest text-ink-muted mb-3">Required</h3>
          {renderDocList(requiredDocs)}
        </div>
      )}

      {optionalDocs.length > 0 && (
        <div className="mb-2">
          <button
            type="button"
            onClick={() => setShowOptional((v) => !v)}
            data-testid="docs-optional-toggle"
            aria-expanded={showOptional}
            className="w-full flex items-center justify-between gap-2 rounded-xl border border-border bg-white/70 px-4 py-3 text-left text-sm text-navy hover:border-navy/30 transition-colors"
          >
            <span className="font-medium">
              {showOptional ? "Hide" : "Show"} {optionalDocs.length} optional document{optionalDocs.length === 1 ? "" : "s"}
            </span>
            <ChevronDown className={cn("w-4 h-4 text-ink-muted transition-transform", showOptional && "rotate-180")} />
          </button>
          {showOptional && (
            <div className="mt-3">
              {renderDocList(optionalDocs)}
            </div>
          )}
        </div>
      )}

      {requiredDocs.length === 0 && optionalDocs.length === 0 && renderDocList(allDocs)}

      {showMobileUpload && showFloatingChip && (
        <button
          type="button"
          onClick={() => setShowMobileModal(true)}
          data-testid="upload-from-mobile-floating"
          aria-label="Upload documents from your mobile phone using a QR code"
          className="fixed bottom-36 right-4 z-30 md:bottom-8 inline-flex items-center gap-2 rounded-full bg-navy text-white px-4 py-2.5 text-sm font-medium shadow-lg ring-1 ring-navy/20"
        >
          <QrCode className="w-4 h-4" aria-hidden="true" />
          Upload from Mobile
        </button>
      )}

      {showMobileUpload && (
        <MobileUploadModal
          open={showMobileModal}
          onOpenChange={setShowMobileModal}
          productId={productId}
          draftId={draftId}
          sessionId={sessionId}
          uploadedDocs={uploads}
          totalCount={requiredTotal || allDocs.length}
        />
      )}
    </div>
  );
}

function DocUploader({ doc, value, onUpload }) {
  const { busy, upload } = useDocUpload(doc, onUpload);
  const [showVault, setShowVault] = useState(false);
  const { data: vaultOptions = [] } = useVaultByKey(doc.doc_key, Boolean(doc.vault_eligible));

  const reuseFromVault = (v) => {
    onUpload({
      file_url: v.file_url,
      filename: v.filename,
      storage_key: v.storage_key || null,
      size_mb: 0,
      from_vault: true,
    });
    setShowVault(false);
    track("vault_reuse", { doc_key: doc.doc_key, vault_id: v.id });
    toast.success(`Reused ${v.filename} from your vault`);
  };

  const handle = (e) => {
    upload(e.target.files?.[0]);
    e.target.value = "";
  };

  if (value) {
    return (
      <div className="px-4 py-3 bg-teal/5 border border-teal/20 rounded-xl" data-testid={`upload-${doc.doc_key}`}>
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-x-3 gap-y-2">
          <CheckCircle2 className="w-4 h-4 text-teal shrink-0" aria-hidden="true" />
          <div className="flex-1 min-w-[70%] sm:min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-medium text-sm text-navy truncate">{doc.name}</span>
              <Stamp tone="success" size="sm">Uploaded</Stamp>
            </div>
            <p className="text-xs text-teal truncate mt-0.5">
              {value.filename}
              {value.from_vault && <span className="text-ink-muted ml-1">(from vault)</span>}
            </p>
          </div>
          <div className="w-full sm:w-auto shrink-0 flex items-center justify-end gap-1.5">
            <DocumentActions
              fileUrl={value.file_url}
              filename={value.filename}
              testIdPrefix={`apply-doc-${doc.doc_key}`}
            />
            <label className="cursor-pointer inline-flex items-center justify-center gap-1 text-xs border border-ink/30 rounded-full px-3 py-1.5 hover:bg-ink hover:text-white transition-colors">
              {busy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
              Replace
              <input
                type="file"
                hidden
                accept={acceptOf(doc)}
                onChange={handle}
                data-testid={`upload-input-${doc.doc_key}`}
              />
            </label>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 bg-surface border border-border rounded-xl" data-testid={`upload-${doc.doc_key}`}>
      <div className="flex items-center gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <FileText className="w-4 h-4 text-ink-muted shrink-0" />
            <span className="font-medium text-sm">{doc.name}</span>
            {doc.required === false && <span className="text-[10px] uppercase font-mono tracking-widest text-ink-muted">Optional</span>}
          </div>
          {doc.description && <p className="text-xs text-ink-muted mt-1">{doc.description}</p>}
          <div className="flex items-center gap-3 mt-1 flex-wrap">
            <p className="text-[10px] font-mono uppercase text-ink-muted">
              {(doc.formats || []).join(", ")} · max {doc.max_size_mb}MB
            </p>
            {doc.sample_file_url && (
              <a
                href={doc.sample_file_url}
                target="_blank"
                rel="noreferrer"
                data-testid={`sample-${doc.doc_key}`}
                className="text-[10px] font-mono uppercase text-teal hover:underline inline-flex items-center gap-1"
              >
                <ExternalLink className="w-2.5 h-2.5" /> View sample
              </a>
            )}
          </div>
        </div>
        <div className="shrink-0 flex flex-col gap-1.5">
          {vaultOptions.length > 0 && (
            <Button type="button" variant="teal" size="sm" onClick={() => setShowVault(!showVault)} data-testid={`vault-${doc.doc_key}`}>
              <Archive className="w-3 h-3" /> Reuse from vault
            </Button>
          )}
          <label className="cursor-pointer inline-flex items-center justify-center gap-1.5 text-sm border border-ink rounded-full px-4 py-2 hover:bg-ink hover:text-white transition-colors">
            {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
            Upload
            <input
              type="file"
              hidden
              accept={acceptOf(doc)}
              onChange={handle}
              data-testid={`upload-input-${doc.doc_key}`}
            />
          </label>
        </div>
      </div>
      {showVault && vaultOptions.length > 0 && (
        <div className="mt-3 pt-3 border-t border-border" data-testid={`vault-list-${doc.doc_key}`}>
          <div className="text-[10px] uppercase font-mono tracking-widest text-ink-muted mb-2">Your saved {doc.name.toLowerCase()}s</div>
          <div className="space-y-1.5">
            {vaultOptions.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => reuseFromVault(v)}
                className="w-full text-left text-sm bg-white border border-border rounded-md p-2 hover:border-teal flex items-center justify-between gap-2"
                data-testid={`vault-item-${v.id.slice(0, 6)}`}
              >
                <span className="truncate">{v.filename}</span>
                <span className="flex items-center gap-2 shrink-0">
                  <span className="text-[10px] font-mono uppercase text-ink-muted">
                    {new Date(v.created_at).toLocaleDateString("en-IN")}
                  </span>
                  <DocumentActions
                    fileUrl={v.file_url}
                    filename={v.filename}
                    testIdPrefix={`vault-item-view-${v.id.slice(0, 6)}`}
                    showDownload={false}
                  />
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function ReviewStep({ schema, party, requiresPassport, activeSteps = [], onEditStep }) {
  const requiredOf = (own) => (own.documents || []).filter((d) => d.required !== false);
  const canEdit = (key) => activeSteps.some((s) => s.key === key) && typeof onEditStep === "function";

  let missingDocCount = 0;
  (party || []).forEach((m) => {
    const um = uploadsMapFromArray(m.document_uploads);
    missingDocCount += requiredOf(schemaForProfile(schema, m.profile)).filter((d) => !um[d.doc_key]).length;
  });

  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
      <StepTitle title="Review & pay">Check every detail before you pay. A mistake can lead to a refusal.</StepTitle>
      {missingDocCount > 0 && (
        <div className="mb-4 rounded-xl border border-danger/30 bg-danger/5 px-4 py-3 text-sm text-danger" data-testid="review-missing-docs" role="status">
          {missingDocCount} required document{missingDocCount === 1 ? "" : "s"} still missing.
          {canEdit("documents") && (
            <button
              type="button"
              onClick={() => onEditStep("documents")}
              className="ml-2 underline font-medium"
              data-testid="review-edit-docs-banner"
            >
              Fix documents
            </button>
          )}
        </div>
      )}
      <div className="space-y-6">
        {(party || []).map((m, i) => {
          const um = uploadsMapFromArray(m.document_uploads);
          const own = schemaForProfile(schema, m.profile);
          // What the traveler answered in the details step; optional questions left open are not listed
          const details = detailSections(own, m)
            .flatMap((section) => section.fields)
            .map((f) => ({ key: f.field_key, label: f.label, value: m.field_values?.[f.field_key], required: f.required }))
            .filter((row) => row.value || row.required);
          const docs = own.documents || [];
          const requiredDocs = requiredOf(own);
          const about = describeProfile(schema.profile_questions, m.profile);
          const uploadedRequired = requiredDocs.filter((d) => um[d.doc_key]).length;
          const travelerEntries = Object.entries({
            full_name: m.full_name,
            relationship: asksContactOnce(schema) ? "" : m.relationship, // not asked there
            date_of_birth: m.dob,
            passport_number: m.passport_number,
            passport_expiry_date: m.passport_expiry_date,
            passport_issue_date: m.passport_issue_date,
            gender: m.gender,
            nationality: m.nationality,
            phone: m.phone,
            email: m.email,
          }).filter(([k, v]) => {
            if (!v) return false;
            if (!requiresPassport && ["passport_number", "passport_issue_date", "passport_expiry_date", "gender", "nationality"].includes(k)) {
              return false;
            }
            return true;
          });
          return (
            <div key={m.id || i} data-testid={`review-traveler-${i}`}>
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="text-[10px] uppercase font-mono tracking-widest text-ink-muted">
                  {memberDisplayName(m, i)}{i === 0 ? " · Primary" : ""}
                </div>
                <span className="flex items-center gap-4">
                  {isPassportFirst(schema) && i === 0 ? (
                    <EditLink onClick={() => onEditStep("traveler", 0)} testId="review-edit-contact">Edit contact</EditLink>
                  ) : null}
                  {canEdit("traveler") ? (
                    <EditLink onClick={() => onEditStep(isPassportFirst(schema) ? "documents" : "traveler", i)} testId={`review-edit-traveler-${i}`}>Edit traveler</EditLink>
                  ) : null}
                </span>
              </div>
              <div className="border border-border rounded-xl divide-y divide-border overflow-hidden">
                {travelerEntries.map(([k, v]) => (
                  <ReviewRow key={k} label={humanizeKey(k)} value={v} />
                ))}
              </div>

              {about.length > 0 && (
                <div className="mt-4" data-testid={`review-profile-${i}`}>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="text-[10px] uppercase font-mono tracking-widest text-ink-muted">About you</div>
                    {canEdit("profile") && (
                      <button
                        type="button"
                        onClick={() => onEditStep("profile", i)}
                        data-testid={`review-edit-profile-${i}`}
                        className="inline-flex items-center gap-1 text-xs text-teal hover:underline"
                      >
                        <Pencil className="w-3 h-3" /> Edit answers
                      </button>
                    )}
                  </div>
                  <div className="border border-border rounded-xl divide-y divide-border overflow-hidden">
                    {about.map((row) => <ReviewRow key={row.label} label={row.label} value={row.value} />)}
                  </div>
                </div>
              )}

              {details.length > 0 && (
                <div className="mt-4">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="text-[10px] uppercase font-mono tracking-widest text-ink-muted">Details</div>
                    {canEdit("details") && (
                      <button
                        type="button"
                        onClick={() => onEditStep("details", i)}
                        data-testid={`review-edit-details-${i}`}
                        className="inline-flex items-center gap-1 text-xs text-teal hover:underline"
                      >
                        <Pencil className="w-3 h-3" /> Edit details
                      </button>
                    )}
                  </div>
                  <div className="border border-border rounded-xl divide-y divide-border overflow-hidden">
                    {details.map((row) => <ReviewRow key={row.key} label={row.label} value={row.value || "—"} />)}
                  </div>
                </div>
              )}

              {docs.length > 0 && (
                <div className="mt-4">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="text-[10px] uppercase font-mono tracking-widest text-ink-muted">
                      Documents · {uploadedRequired}/{requiredDocs.length || docs.length} required
                    </div>
                    {canEdit("documents") && (
                      <button
                        type="button"
                        onClick={() => onEditStep("documents", i)}
                        data-testid={`review-edit-documents-${i}`}
                        className="inline-flex items-center gap-1 text-xs text-teal hover:underline"
                      >
                        <Pencil className="w-3 h-3" /> Edit documents
                      </button>
                    )}
                  </div>
                  <div className="border border-border rounded-xl divide-y divide-border overflow-hidden">
                    {docs.map((d) => {
                      const up = um[d.doc_key];
                      return (
                        <div key={d.doc_key} className="flex items-center justify-between px-4 py-3 text-sm gap-3 hover:bg-surface-card/50 transition-colors">
                          <span className="text-ink-muted capitalize">{d.name}</span>
                          <span className="flex flex-col items-end gap-1 min-w-0">
                            <span className={cn("font-mono truncate max-w-[40ch] text-right font-medium", !up && d.required !== false ? "text-danger" : "text-ink")}>
                              {up?.filename || (d.required !== false ? "MISSING" : "not provided")}
                            </span>
                            {up?.file_url && (
                              <DocumentActions
                                fileUrl={up.file_url}
                                filename={up.filename}
                                testIdPrefix={`review-doc-${i}-${d.doc_key}`}
                              />
                            )}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function EditLink({ testId, children, ...props }) {
  return (
    <button type="button" data-testid={testId} className="inline-flex items-center gap-1 text-xs text-teal hover:underline" {...props}>
      <Pencil className="w-3 h-3" /> {children}
    </button>
  );
}

function ReviewBlock({ title, children }) {
  return (
    <div>
      <div className="text-[10px] uppercase font-mono tracking-widest text-ink-muted mb-2">{title}</div>
      <div className="border border-border rounded-xl divide-y divide-border overflow-hidden">{children}</div>
    </div>
  );
}

function ReviewRow({ label, value }) {
  const shown = /^\d{4}-\d{2}-\d{2}$/.test(value)
    ? formatInDate(`${value}T00:00:00`, { day: "numeric", month: "short", year: "numeric" })
    : value;
  return (
    <div className="flex items-center justify-between px-4 py-3 text-sm gap-3 hover:bg-surface-card/50 transition-colors">
      <span className="text-ink-muted first-letter:uppercase min-w-0">{label}</span>
      <span className="text-ink font-mono break-words shrink-0 max-w-[60%] text-right font-medium">{shown}</span>
    </div>
  );
}

function copyText(value, successLabel) {
  if (!value) return;
  const write = navigator.clipboard?.writeText
    ? navigator.clipboard.writeText(value)
    : Promise.reject(new Error("clipboard unavailable"));
  write.then(() => toast.success(successLabel)).catch(() => toast.error("Couldn't copy — select the text instead"));
}

function BankCopyRow({ label, value, testId, copyLabel }) {
  if (!value) return null;
  return (
    <div className="flex items-center justify-between gap-4 py-2 border-b border-border" data-testid={testId}>
      <span className="text-sm text-ink-muted">{label}</span>
      <div className="flex items-center gap-2 min-w-0">
        <span className="text-sm font-mono font-medium truncate">{value}</span>
        <button
          type="button"
          onClick={() => copyText(value, copyLabel)}
          aria-label={`Copy ${label}`}
          className="p-1 rounded hover:bg-muted cursor-pointer transition"
        >
          <Copy className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

function PaymentStep({ breakdown, submit, submitting, persistDraft }) {
  const [bankDetails, setBankDetails] = useState(null);
  const [showUpiQr, setShowUpiQr] = useState(false);
  const [upiQrUrl, setUpiQrUrl] = useState("");
  const [proof, setProof] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [payOrder, setPayOrder] = useState(null);
  const [payOrderError, setPayOrderError] = useState("");
  const isCashfree = payOrder?.mode === "cashfree";
  const canSubmit = Boolean(proof?.file_url) && !submitting && !uploading;

  useEffect(() => {
    let cancelled = false;
    api
      .get("/payment/bank-details")
      .then((r) => {
        if (!cancelled) setBankDetails(r.data || null);
      })
      .catch(() => {
        if (!cancelled) setBankDetails(null);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const persistDraftRef = useRef(persistDraft);
  persistDraftRef.current = persistDraft;

  useEffect(() => {
    let cancelled = false;
    persistDraftRef.current("payment")
      .then((did) => api.post("/cases/checkout/create-order", { draft_id: did, outcome: "success" }))
      .then((r) => {
        if (!cancelled) setPayOrder(r.data || { mode: "bank_transfer" });
      })
      .catch((err) => {
        if (!cancelled) setPayOrderError(err.response?.data?.detail || "Couldn't start payment");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const hasBankDetails = Boolean(
    bankDetails &&
      (bankDetails.bank_name ||
        bankDetails.account_name ||
        bankDetails.account_number ||
        bankDetails.ifsc ||
        bankDetails.branch_name ||
        bankDetails.upi_id)
  );

  useEffect(() => {
    if (!showUpiQr || !bankDetails?.upi_id) {
      setUpiQrUrl("");
      return undefined;
    }
    const amount = Number(breakdown?.total || 0).toFixed(2);
    const uri = `upi://pay?pa=${encodeURIComponent(bankDetails.upi_id)}&pn=${encodeURIComponent(
      bankDetails.account_name || ""
    )}&am=${amount}&cu=INR`;
    let cancelled = false;
    QRCode.toDataURL(uri, { width: 160, margin: 1, errorCorrectionLevel: "M" })
      .then((url) => {
        if (!cancelled) setUpiQrUrl(url);
      })
      .catch(() => {
        if (!cancelled) setUpiQrUrl("");
      });
    return () => {
      cancelled = true;
    };
  }, [showUpiQr, bankDetails, breakdown?.total]);

  return (
    <div className="mt-8 border-t border-border pt-6" data-testid="apply-payment">
      <h2 className="font-display text-xl text-navy mb-1">Payment</h2>
      <p className="text-sm text-ink-muted mb-4">Government fee includes GST; service fee excludes GST and is shown separately. No hidden charges.</p>

      {payOrderError && (
        <p className="mb-4 text-sm text-danger" role="alert">{payOrderError}</p>
      )}

      <div className={cn("grid gap-4 max-w-4xl mx-auto items-start", hasBankDetails && payOrder && !isCashfree && "lg:grid-cols-2")}>
        <div className="bg-surface border border-border rounded-xl p-6">
          {breakdown.headcount > 1 && (
            <div className="flex justify-between text-sm mb-3 pb-3 border-b border-border" data-testid="payment-headcount">
              <span className="text-ink-muted">{breakdown.headcount} travelers × unit fee</span>
              <span className="font-mono">{breakdown.headcount} × {INR.format(breakdown.unitTotal)}</span>
            </div>
          )}
          <div className="flex justify-between text-sm mb-2">
            <span className="text-ink-muted">Government fee (incl. GST)</span>
            <span className="font-mono">{INR.format(breakdown.govtFee)}</span>
          </div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-ink-muted">Service fee (excl. GST)</span>
            <span className="font-mono">{INR.format(breakdown.serviceFee)}</span>
          </div>
          <div className="flex justify-between text-sm mb-4 pb-4 border-b border-border">
            <span className="text-ink-muted">GST on service ({breakdown.gstPercent}%)</span>
            <span className="font-mono">{INR.format(breakdown.serviceGst)}</span>
          </div>
          <div className="flex justify-between items-baseline">
            <span className="font-medium">Total</span>
            <span className="font-display text-3xl text-navy">{INR.format(breakdown.total)}</span>
          </div>
        </div>

        {hasBankDetails && payOrder && !isCashfree && (
          <div className="bg-surface border border-border rounded-xl p-6" data-testid="payment-bank-details">
            <h3 className="font-display text-lg text-navy mb-3">Bank payment details</h3>
            {bankDetails.bank_name && (
              <div className="flex items-center justify-between gap-4 py-2 border-b border-border">
                <span className="text-sm text-ink-muted">Bank name</span>
                <span className="text-sm font-medium text-right">{bankDetails.bank_name}</span>
              </div>
            )}
            {bankDetails.account_name && (
              <div className="flex items-center justify-between gap-4 py-2 border-b border-border">
                <span className="text-sm text-ink-muted">Account name</span>
                <span className="text-sm font-medium text-right">{bankDetails.account_name}</span>
              </div>
            )}
            {bankDetails.branch_name && (
              <div className="flex items-center justify-between gap-4 py-2 border-b border-border" data-testid="payment-branch">
                <span className="text-sm text-ink-muted">Branch</span>
                <span className="text-sm font-medium text-right">{bankDetails.branch_name}</span>
              </div>
            )}
            <BankCopyRow
              label="Account number"
              value={bankDetails.account_number}
              testId="payment-account-number"
              copyLabel="Account number copied"
            />
            <BankCopyRow
              label="IFSC"
              value={bankDetails.ifsc}
              testId="payment-ifsc"
              copyLabel="IFSC copied"
            />
            {bankDetails.upi_id && (
              <div className="py-2" data-testid="payment-upi">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm text-ink-muted">UPI ID</span>
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-sm font-mono font-medium break-all text-right">{bankDetails.upi_id}</span>
                    <button
                      type="button"
                      onClick={() => copyText(bankDetails.upi_id, "UPI ID copied")}
                      aria-label="Copy UPI ID"
                      className="p-1 rounded hover:bg-muted cursor-pointer transition"
                    >
                      <Copy className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowUpiQr((v) => !v)}
                  data-testid="payment-upi-qr-toggle"
                  aria-expanded={showUpiQr}
                  className="mt-2 text-xs font-medium text-navy underline hover:opacity-70"
                >
                  {showUpiQr ? "Hide QR code" : "See QR code"}
                </button>
                {showUpiQr && upiQrUrl && (
                  <img
                    src={upiQrUrl}
                    alt={`UPI QR for ${bankDetails.upi_id}`}
                    width={160}
                    height={160}
                    className="mt-3 rounded-lg border border-border bg-white p-2"
                    data-testid="payment-upi-qr"
                  />
                )}
              </div>
            )}
            <p className="mt-3 text-xs text-ink-muted">
              Transfer the total using these details, then upload your receipt and submit. We confirm the payment before we file your application.
            </p>
          </div>
        )}
      </div>

      {!payOrder && !payOrderError && (
        <p className="mt-6 text-center text-sm text-ink-muted">Checking payment options…</p>
      )}

      {payOrder && isCashfree && (
        <div className="mt-6 max-w-md mx-auto space-y-3" data-testid="payment-cashfree">
          <p className="text-sm text-ink-muted text-center">
            Pay the total by card, UPI, or netbanking. The application is submitted after Cashfree confirms the payment.
          </p>
          <Button
            type="button"
            onClick={() => submit({ cashfree: true })}
            disabled={submitting}
            data-testid="pay-cashfree"
            className="w-full"
            size="lg"
          >
            {submitting && <Loader2 className="w-4 h-4 animate-spin" />} Pay {INR.format(breakdown.total)}
          </Button>
        </div>
      )}

      {payOrder && !isCashfree && (
        <>
          <PaymentProofUploader proof={proof} setProof={setProof} uploading={uploading} setUploading={setUploading} />

          <div className="mt-6 max-w-md mx-auto space-y-3">
            <Button
              type="button"
              onClick={() => submit({ proof })}
              disabled={!canSubmit}
              data-testid="submit-application"
              className="w-full"
              size="lg"
            >
              {(submitting || uploading) && <Loader2 className="w-4 h-4 animate-spin" />} Submit application
            </Button>
            {!proof && (
              <p className="text-center text-xs text-ink-muted">Upload a receipt to enable submit</p>
            )}
          </div>
        </>
      )}
    </div>
  );
}

const PROOF_FORMATS = ["jpg", "jpeg", "png", "pdf"];
const PROOF_MAX_MB = 5;

function PaymentProofUploader({ proof, setProof, uploading, setUploading }) {
  const handleProof = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const ext = (file.name.split(".").pop() || "").toLowerCase();
    if (!PROOF_FORMATS.includes(ext)) {
      toast.error("Use JPG, PNG, or PDF");
      e.target.value = "";
      return;
    }
    if (file.size > PROOF_MAX_MB * 1024 * 1024) {
      toast.error(`File too large — max ${PROOF_MAX_MB}MB`);
      e.target.value = "";
      return;
    }
    setUploading(true);
    try {
      const form = new FormData();
      form.append("file", file);
      const res = await api.post("/documents/upload?doc_key=payment_proof", form, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setProof({
        file_url: res.data.file_url,
        filename: res.data.filename,
        storage_key: res.data.storage_key || res.data.key || null,
      });
      toast.success("Receipt uploaded");
    } catch (err) {
      toast.error(err.response?.data?.detail || "Upload failed");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <div className="mt-6 max-w-md mx-auto" data-testid="payment-proof">
      <h3 className="font-display text-lg text-navy mb-2">Payment receipt</h3>
      <p className="text-sm text-ink-muted mb-3">
        Upload a screenshot or PDF of your NEFT / IMPS / UPI transfer (UTR visible). JPG, PNG or PDF, max {PROOF_MAX_MB}MB.
      </p>
      {proof ? (
        <div className="px-4 py-3 bg-teal/5 border border-teal/20 rounded-xl flex items-center gap-3">
          <CheckCircle2 className="w-4 h-4 text-teal shrink-0" aria-hidden="true" />
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium text-navy truncate">{proof.filename}</div>
            {proof.file_url && (
              <DocumentActions fileUrl={proof.file_url} filename={proof.filename} testIdPrefix="payment-proof" />
            )}
          </div>
          <button
            type="button"
            onClick={() => setProof(null)}
            aria-label="Remove receipt"
            className="text-xs text-ink-muted underline hover:text-ink"
          >
            Replace
          </button>
        </div>
      ) : (
        <label className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-border rounded-xl px-4 py-8 cursor-pointer hover:border-navy/40 hover:bg-muted/40 transition">
          <input
            type="file"
            accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"
            className="sr-only"
            onChange={handleProof}
            disabled={uploading}
            data-testid="payment-proof-input"
            aria-label="Upload payment receipt"
          />
          {uploading ? (
            <Loader2 className="w-6 h-6 animate-spin text-navy" aria-hidden="true" />
          ) : (
            <Upload className="w-6 h-6 text-navy" aria-hidden="true" />
          )}
          <span className="text-sm font-medium text-navy">{uploading ? "Uploading…" : "Upload receipt"}</span>
        </label>
      )}
    </div>
  );
}
