import { useState } from "react";
import { buildFieldStatuses } from "@/config/passportFieldMap";
import { expiryFromIssue, issueFromExpiry } from "@/lib/passportValidityDates";

/** Editing one traveler: typed values, what the passport scan was unsure of, and dates that follow from each other. */
export function useTravelerFields({ setTraveler, requiresPassport }) {
  const [ocrStatuses, setOcrStatuses] = useState({});

  const clearOcr = (k) => {
    setOcrStatuses((s) => {
      if (!s[k]) return s;
      const next = { ...s };
      delete next[k];
      return next;
    });
  };

  const upd = (k, v) => {
    clearOcr(k);
    setTraveler((p) => ({ ...p, [k]: v }));
  };

  const handleDobChange = (v) => {
    clearOcr("dob");
    const dob = v || "";
    setTraveler((p) => {
      const next = { ...p, dob };
      if (requiresPassport && next.passport_issue_date) {
        const exp = expiryFromIssue(next.passport_issue_date, dob);
        if (exp) next.passport_expiry_date = exp;
      } else if (requiresPassport && next.passport_expiry_date && !next.passport_issue_date) {
        const iss = issueFromExpiry(next.passport_expiry_date, dob);
        if (iss) {
          next.passport_issue_date = iss;
          setOcrStatuses((s) => ({ ...s, passport_issue_date: "needs_review" }));
        }
      }
      return next;
    });
  };

  const handleIssueChange = (v) => {
    clearOcr("passport_issue_date");
    const issue = v || "";
    setTraveler((p) => {
      const next = { ...p, passport_issue_date: issue };
      if (issue) {
        const exp = expiryFromIssue(issue, next.dob);
        if (exp) {
          next.passport_expiry_date = exp;
          clearOcr("passport_expiry_date");
        }
      }
      return next;
    });
  };

  const handleExpiryChange = (v) => {
    clearOcr("passport_expiry_date");
    const expiry = v || "";
    setTraveler((p) => {
      const next = { ...p, passport_expiry_date: expiry };
      if (expiry) {
        const status = ocrStatuses.passport_issue_date;
        const shouldDerive = !next.passport_issue_date || status === "needs_review";
        if (shouldDerive) {
          const iss = issueFromExpiry(expiry, next.dob);
          if (iss) {
            next.passport_issue_date = iss;
            setOcrStatuses((s) => ({ ...s, passport_issue_date: "needs_review" }));
          }
        }
      }
      return next;
    });
  };

  const handleOcrStatuses = (data) => {
    const statuses = buildFieldStatuses(data);
    if (data.passport_expiry_date) {
      const issueMissing = !data.passport_issue_date || statuses.passport_issue_date === "needs_review";
      if (issueMissing) {
        const iss = issueFromExpiry(data.passport_expiry_date, data.date_of_birth);
        if (iss) {
          statuses.passport_issue_date = "needs_review";
          setTraveler((prev) => ({ ...prev, passport_issue_date: iss }));
        }
      }
    }
    setOcrStatuses(statuses);
  };

  return { ocrStatuses, setOcrStatuses, upd, handleDobChange, handleIssueChange, handleExpiryChange, handleOcrStatuses };
}
