import React, { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import api from "@/lib/api";
import { MultiSelect } from "@/components/ui/multi-select";

/** Which applicants a document or question is for. Empty means everyone. */
export function ApplicantRulesCell({ value, questions = [], url, body = {}, onSaved, testId }) {
  const [rules, setRules] = useState(value || []);
  useEffect(() => setRules(value || []), [value]);

  const options = useMemo(
    () =>
      questions.flatMap((q) =>
        q.options.map((o) => ({ value: `${q.key}:${o.value}`, label: `${q.short}: ${o.label}`, text: o.label })),
      ),
    [questions],
  );

  const save = async (next) => {
    const before = rules;
    setRules(next);
    try {
      await api.patch(url, { ...body, applies_to: next });
      onSaved?.();
    } catch (e) {
      setRules(before);
      toast.error(e.response?.data?.detail || "Couldn't save who needs this");
    }
  };

  return (
    <div className="w-44">
      <MultiSelect
        value={rules}
        valueFormat="array"
        options={options}
        onChange={save}
        placeholder="Everyone"
        searchable
        data-testid={testId}
      />
      {rules.length > 1 ? (
        <p className="mt-1 text-[11px] leading-snug text-ink-muted">
          {options.filter((o) => rules.includes(o.value)).map((o) => o.text).join(", ")}
        </p>
      ) : null}
    </div>
  );
}

/** Heading a question is shown under on the application form. */
export function QuestionSectionCell({ value, url, listId, onSaved, testId }) {
  const [text, setText] = useState(value || "");
  useEffect(() => setText(value || ""), [value]);

  const save = async () => {
    const next = text.trim();
    if (next === (value || "")) return;
    try {
      await api.patch(url, { section: next });
      toast.success("Section saved");
      onSaved?.();
    } catch (e) {
      setText(value || "");
      toast.error(e.response?.data?.detail || "Couldn't save the section");
    }
  };

  return (
    <input
      className="w-36 h-7 px-2 text-xs border border-border rounded-sm bg-surface-card"
      value={text}
      list={listId}
      maxLength={60}
      placeholder="General"
      aria-label="Section on the form"
      onChange={(e) => setText(e.target.value)}
      onBlur={save}
      onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
      data-testid={testId}
    />
  );
}
