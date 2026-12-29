import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import { ChevronDown } from "lucide-react";
import api from "@/lib/api";
import { EditorField as Field, RowList } from "@/components/crm/RowListEditor";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

const STEP_VISUALS = [
  { value: "none", label: "No picture" },
  { value: "checklist", label: "Checklist (uses the lines below)" },
  { value: "questions", label: "Question cards (uses the lines below)" },
  { value: "scan", label: "Passport scan" },
  { value: "appointment", label: "Appointment calendar" },
  { value: "approved", label: "Approved stamp" },
  { value: "card", label: "Arrival card on a phone" },
];

const LAYOUTS = [
  { value: "side", label: "Beside the page" },
  { value: "banner", label: "In the top banner, then along the page" },
];

const REQUIREMENT_ICONS = [
  { value: "document", label: "Document" },
  { value: "passport", label: "Passport" },
  { value: "photo", label: "Photo" },
  { value: "flight", label: "Flight" },
  { value: "hotel", label: "Hotel" },
  { value: "contact", label: "Phone or email" },
];

/**
 * Every editable part of the customer's country page. Adding a part here (and to the
 * backend model) is all it takes — the form below is drawn from this list.
 * `list`: repeating rows; `fields`: single boxes. `hideKey` parts can be switched off.
 */
const SECTIONS = [
  {
    key: "hero",
    title: "Top banner",
    fields: [
      { name: "layout", label: "Where the price is", type: "select", options: LAYOUTS, wide: true },
      { name: "hero_title", label: "Heading. {days} becomes the processing time of the plan, like \"2 days\".", placeholder: "Leave empty to use the product title", wide: true },
      { name: "hero_highlight", label: "Coloured words in the heading (price in the banner)", placeholder: "Type them exactly as in the heading", wide: true },
      { name: "hero_subtitle", label: "Line under the heading", wide: true },
      { name: "document_name", label: "What the customer gets, in short", placeholder: "Leave empty for \"visa\". For example TDAC" },
      { name: "category_label", label: "Visa category label", placeholder: "Standard Visitor" },
      { name: "delivery_text", label: "Delivery line, instead of a date", placeholder: "Leave empty to show the date from Plans & pricing", wide: true },
      { name: "hero_points_label", label: "Small title above the points (price in the banner)", placeholder: "Required documents", wide: true },
      { name: "hero_points", label: "Points under the heading, one per line, up to 6 (price in the banner). Only what is needed, or what the company really does.", type: "lines", wide: true },
    ],
    list: {
      name: "hero_images", add: "Add photo", item: "Photo", titleField: "caption",
      fields: [
        { name: "image_url", label: "Photo (wide)", type: "image", required: true },
        { name: "caption", label: "Caption" },
      ],
    },
  },
  {
    key: "guarantee", hideKey: "guarantee", title: "Guarantee box",
    help: "Shown above the price. Only promise what the company will honour.",
    fields: [
      { name: "guarantee_title", label: "Title" },
      { name: "guarantee_text", label: "Text", type: "textarea", wide: true },
    ],
  },
  {
    key: "about", hideKey: "about", title: "About the visa or card",
    fields: [
      { name: "about_title", label: "Title", placeholder: "What is the Digital Arrival Card?", wide: true },
      { name: "about_text", label: "Text", type: "textarea", wide: true },
    ],
  },
  {
    key: "highlights", hideKey: "highlights", title: "Why amaravisa",
    help: "What the customer gets from us. Only promise what the company does.",
    list: {
      name: "highlights", add: "Add reason", item: "Reason", titleField: "title",
      fields: [
        { name: "title", label: "Title", required: true },
        { name: "description", label: "Description", type: "textarea" },
      ],
    },
  },
  {
    key: "timeline", hideKey: "timeline", title: "Timeline",
    help: "What happens after the customer applies. The date itself comes from Plans & pricing.",
    list: {
      name: "timeline", add: "Add stage", item: "Stage", titleField: "title",
      fields: [
        { name: "title", label: "Stage", required: true },
        { name: "description", label: "Description", type: "textarea" },
      ],
    },
  },
  {
    key: "requirements", hideKey: "requirements", title: "Also needed to apply",
    help: "Things to have ready that are not uploaded, like the flight number. Documents come from the Documents tab.",
    list: {
      name: "requirements", add: "Add item", item: "Item", titleField: "title",
      blank: { icon: "document" },
      fields: [
        { name: "title", label: "Title", required: true },
        { name: "icon", label: "Icon", type: "select", options: REQUIREMENT_ICONS },
        { name: "description", label: "Description", type: "textarea" },
      ],
    },
  },
  {
    key: "comparison", hideKey: "comparison", title: "Comparison",
    help: "With amaravisa, or on their own. Only write what is true for every customer.",
    list: {
      name: "comparison", add: "Add topic", item: "Topic", titleField: "topic",
      fields: [
        { name: "topic", label: "Topic", required: true, placeholder: "Price" },
        { name: "ours", label: "With amaravisa", type: "textarea", required: true },
        { name: "other", label: "On their own", type: "textarea", required: true },
      ],
    },
  },
  {
    key: "stats", hideKey: "stats", title: "Key numbers",
    help: "For example the approval rate. Use figures you can prove.",
    list: {
      name: "stats", add: "Add number", item: "Number", titleField: "label",
      fields: [
        { name: "label", label: "Label", required: true },
        { name: "value", label: "Value", required: true, placeholder: "96%" },
      ],
    },
  },
  {
    key: "steps", hideKey: "steps", title: "How it works",
    list: {
      name: "steps", add: "Add step", item: "Step", titleField: "title",
      blank: { visual: "none", items: [] },
      fields: [
        { name: "title", label: "Step", required: true },
        { name: "visual", label: "Picture", type: "select", options: STEP_VISUALS },
        { name: "description", label: "Description", type: "textarea" },
        { name: "items", label: "Lines in the picture (one per line)", type: "lines" },
      ],
    },
  },
  {
    key: "documents", title: "Documents",
    help: "The list itself comes from the Documents tab.",
    fields: [{ name: "documents_note", label: "Note under the documents", type: "textarea", wide: true }],
  },
  {
    key: "appointment_centers", hideKey: "appointment_centers", title: "Appointment centres",
    list: {
      name: "appointment_centers", add: "Add centre", item: "Centre", titleField: "name",
      fields: [
        { name: "name", label: "City / centre", required: true },
        { name: "state", label: "State" },
        { name: "address", label: "Address", type: "textarea" },
        { name: "note", label: "Note", placeholder: "Additional centre charge applies" },
      ],
    },
  },
  {
    key: "bonus_destinations", hideKey: "bonus_destinations", title: "Other places this visa opens",
    help: "Check the current entry rules for Indian passports before showing this.",
    list: {
      name: "bonus_destinations", add: "Add place", item: "Place", titleField: "country",
      fields: [
        { name: "country", label: "Country", required: true },
        { name: "entry_type", label: "Entry type", placeholder: "Visa free" },
        { name: "image_url", label: "Photo", type: "image" },
      ],
    },
  },
  {
    key: "cities", hideKey: "cities", title: "Popular places",
    fields: [
      { name: "places_title", label: "Title", placeholder: "Popular places" },
      { name: "places_intro", label: "Line under the title" },
    ],
    list: {
      name: "cities", add: "Add place", item: "Place", titleField: "name",
      fields: [
        { name: "name", label: "City", required: true },
        { name: "caption", label: "Caption" },
        { name: "image_url", label: "Photo", type: "image" },
      ],
    },
  },
  {
    key: "travel_tips", hideKey: "travel_tips", title: "Good to know for the trip",
    help: "Shown on the country page, and on the status page after the customer has applied.",
    list: {
      name: "travel_tips", add: "Add tip", item: "Tip", titleField: "title",
      fields: [
        { name: "title", label: "Title", required: true },
        { name: "description", label: "Text", type: "textarea" },
      ],
    },
  },
  {
    key: "rejection_reasons", hideKey: "rejection_reasons", title: "Rejection reasons",
    list: {
      name: "rejection_reasons", add: "Add reason", item: "Reason", titleField: "title",
      fields: [
        { name: "title", label: "Reason", required: true },
        { name: "description", label: "Explanation", type: "textarea" },
        { name: "mitigation", label: "How we help", type: "textarea" },
      ],
    },
  },
  {
    key: "reviews", hideKey: "reviews", title: "Customer reviews",
    help: "Add only real reviews from your customers.",
    list: {
      name: "reviews", add: "Add review", item: "Review", titleField: "author",
      blank: { rating: 5 },
      fields: [
        { name: "author", label: "Customer name", required: true },
        { name: "rating", label: "Stars", type: "select", number: true, options: [5, 4, 3, 2, 1].map((n) => ({ value: n, label: String(n) })) },
        { name: "traveler_type", label: "Travelled as", placeholder: "Family" },
        { name: "date", label: "Date", placeholder: "Oct 2026" },
        { name: "title", label: "Title" },
        { name: "content", label: "Review", type: "textarea", required: true },
      ],
    },
  },
  {
    key: "partners", hideKey: "partners", title: "Partners",
    list: {
      name: "partners", add: "Add partner", item: "Partner", titleField: "name",
      fields: [
        { name: "name", label: "Name", required: true },
        { name: "image_url", label: "Logo", type: "image" },
      ],
    },
  },
  {
    key: "faqs", hideKey: "faqs", title: "FAQs",
    list: {
      name: "faqs", add: "Add question", item: "Question", titleField: "question",
      fields: [
        { name: "question", label: "Question", required: true },
        { name: "category", label: "Topic", placeholder: "General information" },
        { name: "answer", label: "Answer", type: "textarea", required: true },
      ],
    },
  },
  {
    key: "sources", hideKey: "sources", title: "Official sources",
    fields: [{ name: "reviewed_on", label: "Last reviewed", placeholder: "Dec 2026" }],
    list: {
      name: "sources", add: "Add link", item: "Link", titleField: "title",
      fields: [
        { name: "title", label: "Name", required: true },
        { name: "url", label: "Link", required: true, placeholder: "https://" },
      ],
    },
  },
];

const isBlank = (v) => (Array.isArray(v) ? v.every((x) => !String(x).trim()) : !String(v ?? "").trim());

/** Rows the user added but never filled in are dropped rather than reported as errors. */
function withoutEmptyRows(content) {
  const out = { ...content };
  SECTIONS.forEach(({ list }) => {
    if (!list) return;
    const typed = list.fields.filter((f) => f.type !== "select");
    out[list.name] = (content[list.name] || []).filter((row) => typed.some((f) => !isBlank(row[f.name])));
  });
  return out;
}

function firstMissing(content) {
  for (const { title, list } of SECTIONS) {
    const rows = list ? content[list.name] : [];
    for (let i = 0; i < rows.length; i += 1) {
      const field = list.fields.find((f) => f.required && isBlank(rows[i][f.name]));
      if (field) return `${title}, ${list.item.toLowerCase()} ${i + 1}: fill in "${field.label}"`;
    }
  }
  return null;
}

/** Backend validation errors → "FAQs, question 2: ..." */
function describeError(e) {
  const detail = e.response?.data?.detail;
  if (!Array.isArray(detail)) return detail || "Could not save. Try again.";
  const { loc = [], msg = "" } = detail[0] || {};
  const [, name, index] = loc;
  const section = SECTIONS.find((s) => s.list?.name === name || s.fields?.some((f) => f.name === name));
  const where = section
    ? `${section.title}${typeof index === "number" ? `, ${section.list.item.toLowerCase()} ${index + 1}` : ""}: `
    : "";
  return `${where}${msg.replace(/^Value error, /, "")}`;
}

export function ProductPageContent({ productId, countryName }) {
  const [content, setContent] = useState(null);
  const [failed, setFailed] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [openSection, setOpenSection] = useState("hero");

  useEffect(() => {
    let alive = true;
    setContent(null);
    setFailed(false);
    setDirty(false);
    api.get(`/admin/visa-products/${productId}/page-content`)
      .then((r) => alive && setContent(r.data))
      .catch(() => alive && setFailed(true));
    return () => { alive = false; };
  }, [productId]);

  useEffect(() => {
    if (!dirty) return undefined;
    const warn = (e) => { e.preventDefault(); e.returnValue = ""; };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  if (failed) return <div className="p-4 text-sm text-danger" data-testid="page-content-failed">Could not load the page content. Refresh to try again.</div>;
  if (!content) return <div className="p-4 text-sm text-ink-muted">Loading…</div>;

  const change = (patch) => {
    setContent((c) => ({ ...c, ...patch }));
    setDirty(true);
  };

  const toggleHidden = (key, visible) => change({
    hidden_sections: visible
      ? content.hidden_sections.filter((k) => k !== key)
      : [...content.hidden_sections, key],
  });

  const save = async () => {
    const body = withoutEmptyRows(content);
    const missing = firstMissing(body);
    if (missing) return toast.error(missing);
    if (body.enabled && body.hero_images.length === 0) {
      return toast.error("Add at least one top banner photo before showing the new page");
    }
    setSaving(true);
    try {
      const r = await api.put(`/admin/visa-products/${productId}/page-content`, body);
      setContent(r.data);
      setDirty(false);
      toast.success(r.data.enabled ? "Saved. Customers now see this page." : "Saved. Customers still see the old page.");
    } catch (e) {
      toast.error(describeError(e));
    } finally {
      setSaving(false);
    }
    return undefined;
  };

  return (
    <div className="mt-3 space-y-3" data-testid="page-content-tab">
      <div className="sticky top-0 z-10 bg-surface-card border border-border rounded-sm p-3 flex flex-wrap items-center justify-between gap-3">
        <label className="flex items-center gap-3 cursor-pointer">
          <Switch checked={content.enabled} onCheckedChange={(v) => change({ enabled: v })} data-testid="page-content-enabled" />
          <span>
            <span className="block text-sm font-medium">Show the new page to customers</span>
            <span className="block text-xs text-ink-muted">
              {content.enabled ? `${countryName} uses the new design.` : `Off: ${countryName} uses the old design.`}
            </span>
          </span>
        </label>
        <div className="flex items-center gap-3">
          {dirty ? <span className="text-xs text-warning font-medium" data-testid="page-content-dirty">Unsaved changes</span> : null}
          <button
            type="button"
            onClick={save}
            disabled={saving || !dirty}
            className="text-sm px-3 py-1.5 bg-navy text-white rounded-sm hover:bg-navy-hover disabled:opacity-40 disabled:cursor-not-allowed"
            data-testid="page-content-save"
          >
            {saving ? "Saving…" : "Save page"}
          </button>
        </div>
      </div>

      {SECTIONS.map((section) => {
        const rows = section.list ? content[section.list.name] : null;
        const hidden = section.hideKey && content.hidden_sections.includes(section.hideKey);
        const empty = (!rows || rows.length === 0) && (section.fields || []).every((f) => isBlank(content[f.name]));
        const open = openSection === section.key;
        return (
          <div key={section.key} className="bg-surface-card border border-border rounded-sm" data-testid={`page-section-${section.key}`}>
            <div className="flex items-center gap-3 p-3">
              <button
                type="button"
                aria-expanded={open}
                onClick={() => setOpenSection(open ? null : section.key)}
                className="flex-1 flex items-center gap-2 text-left text-sm font-medium"
                data-testid={`page-section-toggle-${section.key}`}
              >
                <ChevronDown className={cn("w-4 h-4 text-ink-muted transition-transform", open && "rotate-180")} />
                {section.title}
                {rows ? <span className="text-xs font-mono text-ink-muted">{rows.length}</span> : null}
              </button>
              {empty ? <span className="text-xs text-ink-muted">Empty, not shown</span> : null}
              {!empty && section.hideKey ? (
                <label className="flex items-center gap-1.5 text-xs text-ink-muted cursor-pointer">
                  <input
                    type="checkbox"
                    checked={!hidden}
                    onChange={(e) => toggleHidden(section.hideKey, e.target.checked)}
                    data-testid={`page-section-visible-${section.key}`}
                  />
                  Show on page
                </label>
              ) : null}
            </div>
            {open ? (
              <div className="border-t border-border p-3 space-y-3">
                {section.help ? <p className="text-xs text-ink-muted">{section.help}</p> : null}
                {section.fields ? (
                  <div className="grid sm:grid-cols-2 gap-3">
                    {section.fields.map((f) => (
                      <Field key={f.name} field={f} value={content[f.name]} onChange={(v) => change({ [f.name]: v })} testId={`page-${f.name}`} />
                    ))}
                  </div>
                ) : null}
                {section.list ? (
                  <RowList list={section.list} rows={rows} onChange={(next) => change({ [section.list.name]: next })} />
                ) : null}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

export default ProductPageContent;
