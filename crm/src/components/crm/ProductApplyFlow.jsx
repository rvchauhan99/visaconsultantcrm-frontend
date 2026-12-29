import React, { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import api from "@/lib/api";
import { RowList } from "@/components/crm/RowListEditor";
import { cn } from "@/lib/utils";

const FLOWS = [
  { value: "standard", label: "Standard", text: "Travelers, documents, then pay. Good for most e-visas." },
  { value: "eligibility", label: "Eligibility check first", text: "A few questions and a clear result, then the application. Good for visas that are often refused." },
  { value: "arrival_card", label: "Arrival card", text: "One short page with passport, contact and trip details, then pay." },
];

const RESULTS = [
  { value: "none", label: "Say nothing" },
  { value: "good", label: "Supports the application" },
  { value: "prepare", label: "Prepare before applying" },
];

/** Answers of the application form that an eligibility answer can fill in, so they are not asked twice. */
function fillOptions(schema) {
  return [
    ...(schema.all_profile_questions || []).flatMap((q) =>
      q.options.map((o) => ({ value: `${q.key}:${o.value}`, label: `${q.short}: ${o.label}` })),
    ),
    ...(schema.fields || []).filter((f) => f.type === "dropdown").flatMap((f) =>
      (f.options || []).map((o) => ({ value: `field.${f.field_key}:${o}`, label: `${f.label.trim()}: ${o}` })),
    ),
  ];
}

const questionList = (fills) => ({
  name: "eligibility", add: "Add question", item: "Question", titleField: "question",
  blank: { multiple: false, options: [] },
  fields: [
    { name: "question", label: "Question", required: true },
    { name: "multiple", label: "More than one answer allowed", type: "checkbox" },
    { name: "why", label: "Why we ask (shown when the customer opens it)", type: "textarea" },
    {
      name: "options", label: "Answers", type: "rows",
      list: {
        name: "answers", add: "Add answer", item: "Answer", titleField: "label",
        blank: { result: "none", exclusive: false, fills: [] },
        fields: [
          { name: "label", label: "Answer", required: true },
          { name: "result", label: "On the result page", type: "select", options: RESULTS },
          { name: "note", label: "Text on the result page", type: "textarea" },
          { name: "fills", label: "Also answers on the application", type: "multi", options: fills, placeholder: "Nothing" },
          { name: "exclusive", label: "Cannot be chosen with other answers", type: "checkbox" },
        ],
      },
    },
  ],
});

/** The first thing that stops a save, in the words of this page. */
function problem({ flow, questions }) {
  if (flow === "eligibility" && !questions.length) return "Add at least one question for the eligibility check";
  for (let i = 0; i < questions.length; i += 1) {
    const q = questions[i];
    const where = `Question ${i + 1}`;
    if (!q.question.trim()) return `${where}: write the question`;
    if (q.options.length < 2) return `${where}: add at least two answers`;
    const empty = q.options.findIndex((o) => !o.label.trim());
    if (empty >= 0) return `${where}, answer ${empty + 1}: write the answer`;
    const silent = q.options.findIndex((o) => o.result !== "none" && !o.note.trim());
    if (silent >= 0) return `${where}, answer ${silent + 1}: write the text for the result page`;
  }
  return null;
}

/** How customers apply for this visa, and the questions of the eligibility check. */
export function ProductApplyFlow({ productId, schema }) {
  const [config, setConfig] = useState(null);
  const [failed, setFailed] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const list = useMemo(() => questionList(fillOptions(schema)), [schema]);

  useEffect(() => {
    let alive = true;
    api.get(`/admin/visa-products/${productId}/apply-flow`)
      .then((r) => alive && setConfig(r.data))
      .catch(() => alive && setFailed(true));
    return () => { alive = false; };
  }, [productId]);

  useEffect(() => {
    if (!dirty) return undefined;
    const warn = (e) => { e.preventDefault(); e.returnValue = ""; };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  if (failed) return <div className="p-4 text-sm text-danger" data-testid="apply-flow-failed">Could not load the application settings. Refresh to try again.</div>;
  if (!config) return <div className="p-4 text-sm text-ink-muted">Loading…</div>;

  const change = (patch) => {
    setConfig((c) => ({ ...c, ...patch }));
    setDirty(true);
  };

  const save = async () => {
    const wrong = problem(config);
    if (wrong) return toast.error(wrong);
    setSaving(true);
    try {
      const r = await api.put(`/admin/visa-products/${productId}/apply-flow`, { flow: config.flow, questions: config.questions, notice: config.notice });
      setConfig(r.data);
      setDirty(false);
      toast.success("Saved. New applications use this.");
    } catch (e) {
      const detail = e.response?.data?.detail;
      const message = Array.isArray(detail) ? detail[0]?.msg?.replace(/^Value error, /, "") : detail;
      toast.error(message || "Could not save. Try again.");
    } finally {
      setSaving(false);
    }
    return undefined;
  };

  return (
    <div className="mt-3 space-y-3" data-testid="apply-flow-tab">
      <div className="bg-surface-card border border-border rounded-sm p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-sm font-medium" id="apply-flow-heading">How customers apply</h2>
          <div className="flex items-center gap-3">
            {dirty ? <span className="text-xs text-warning font-medium" data-testid="apply-flow-dirty">Unsaved changes</span> : null}
            <button
              type="button"
              onClick={save}
              disabled={saving || !dirty}
              className="text-sm px-3 py-1.5 bg-navy text-white rounded-sm hover:bg-navy-hover disabled:opacity-40 disabled:cursor-not-allowed"
              data-testid="apply-flow-save"
            >
              {saving ? "Saving…" : "Save"}
            </button>
          </div>
        </div>
        <div role="radiogroup" aria-labelledby="apply-flow-heading" className="grid sm:grid-cols-3 gap-3">
          {FLOWS.map((f) => (
            <label
              key={f.value}
              className={cn("border rounded-sm p-3 cursor-pointer", config.flow === f.value ? "border-navy ring-1 ring-navy bg-surface" : "border-border hover:bg-surface")}
            >
              <span className="flex items-center gap-2 text-sm font-medium">
                <input type="radio" name="apply-flow" value={f.value} checked={config.flow === f.value} onChange={() => change({ flow: f.value })} data-testid={`apply-flow-${f.value}`} />
                {f.label}
              </span>
              <span className="block mt-1 text-xs text-ink-muted">{f.text}</span>
            </label>
          ))}
        </div>
        <label className="block">
          <span className="text-sm font-medium">Important note</span>
          <span className="block text-xs text-ink-muted mt-0.5">Shown on top of the application, for example another document the customer needs. Leave it empty to show nothing.</span>
          <textarea
            rows={3}
            maxLength={400}
            value={config.notice || ""}
            onChange={(e) => change({ notice: e.target.value })}
            className="mt-2 w-full border border-border rounded-sm px-3 py-2 text-sm bg-white"
            data-testid="apply-flow-notice"
          />
        </label>
      </div>

      {config.flow === "eligibility" ? (
        <div className="bg-surface-card border border-border rounded-sm p-4 space-y-3" data-testid="eligibility-editor">
          <div>
            <h2 className="text-sm font-medium">Eligibility questions</h2>
            <p className="text-xs text-ink-muted mt-0.5">
              Asked one by one before the customer signs in. The result page lists the texts you write here, so only write what is true and do not promise a visa.
            </p>
          </div>
          <RowList list={list} rows={config.questions} onChange={(questions) => change({ questions })} testId="eligibility-questions" />
        </div>
      ) : null}
    </div>
  );
}

export default ProductApplyFlow;
