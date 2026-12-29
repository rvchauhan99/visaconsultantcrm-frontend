import React, { useState } from "react";
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { BannerImageField } from "@/components/crm/BannerImageField";
import { CrmField, CrmInput, CrmSelect, CrmTextarea } from "@/components/ui/crm-field";
import { MultiSelect } from "@/components/ui/multi-select";
import { cn } from "@/lib/utils";

/** Rows staff can add, edit, reorder and remove. `list.fields` says what each row holds. */
export function RowList({ list, rows, onChange, testId = `page-list-${list.name}` }) {
  const [openRow, setOpenRow] = useState(null);

  const update = (i, patch) => onChange(rows.map((r, j) => (j === i ? { ...r, ...patch } : r)));
  const move = (i, by) => {
    const next = [...rows];
    [next[i], next[i + by]] = [next[i + by], next[i]];
    onChange(next);
    setOpenRow(null);
  };
  const add = () => {
    const blank = Object.fromEntries(list.fields.map((f) => [f.name, ""]));
    onChange([...rows, { ...blank, ...(list.blank || {}) }]);
    setOpenRow(rows.length);
  };

  return (
    <div className="space-y-2" data-testid={testId}>
      {rows.map((row, i) => {
        const open = openRow === i;
        const name = `${list.item} ${i + 1}`;
        return (
          // Rows have no ids; position is their identity until saved
          // eslint-disable-next-line react/no-array-index-key
          <div key={i} className="border border-border rounded-sm" data-testid={`page-row-${list.name}-${i}`}>
            <div className="flex items-center gap-1 px-2 py-1.5">
              <button type="button" aria-expanded={open} onClick={() => setOpenRow(open ? null : i)} className="flex-1 min-w-0 text-left text-sm truncate py-1">
                <span className="text-xs font-mono text-ink-muted mr-2">{i + 1}</span>
                {row[list.titleField] || <span className="text-ink-muted italic">{name}</span>}
              </button>
              <IconButton label={`Move ${name} up`} icon={ArrowUp} disabled={i === 0} onClick={() => move(i, -1)} />
              <IconButton label={`Move ${name} down`} icon={ArrowDown} disabled={i === rows.length - 1} onClick={() => move(i, 1)} />
              <IconButton
                label={`Remove ${name}`}
                icon={Trash2}
                className="text-red-700"
                onClick={() => { onChange(rows.filter((_, j) => j !== i)); setOpenRow(null); }}
              />
            </div>
            {open ? (
              <div className="border-t border-border p-3 grid sm:grid-cols-2 gap-3 bg-surface">
                {list.fields.map((f) => (
                  <EditorField key={f.name} field={f} value={row[f.name]} onChange={(v) => update(i, { [f.name]: v })} testId={`page-${list.name}-${i}-${f.name}`} />
                ))}
              </div>
            ) : null}
          </div>
        );
      })}
      <button type="button" onClick={add} className="text-xs px-2.5 py-1.5 border border-border rounded-sm hover:bg-surface inline-flex items-center gap-1" data-testid={`page-add-${list.name}`}>
        <Plus className="w-3.5 h-3.5" /> {list.add}
      </button>
    </div>
  );
}

function IconButton({ label, icon: Icon, className, ...props }) {
  return (
    <button type="button" aria-label={label} title={label} className={cn("p-1.5 rounded-sm text-ink-muted hover:bg-surface disabled:opacity-30 disabled:cursor-not-allowed", className)} {...props}>
      <Icon className="w-3.5 h-3.5" />
    </button>
  );
}

/**
 * One input, drawn from its description. `type`: text (default), textarea, lines, select,
 * image, checkbox, multi (several choices) or rows (a list inside the row, see `list`).
 */
export function EditorField({ field, value, onChange, testId }) {
  const { label, type = "text", required, placeholder, options, number } = field;
  const wide = field.wide || type === "textarea" || type === "lines" || type === "image";

  if (type === "image") {
    return (
      <BannerImageField label={label} value={value || ""} onChange={onChange} cardTips={false} className="sm:col-span-2" testIdPrefix={testId} />
    );
  }

  if (type === "rows") {
    // Not JSX: the dev server's visual-edits plugin follows JSX from RowList to
    // EditorField and back again until it runs out of stack
    const nested = React.createElement(RowList, { list: field.list, rows: value || [], onChange, testId });
    return (
      <div className="sm:col-span-2 space-y-1.5">
        <span className="block text-xs font-medium text-ink-muted">{label}</span>
        {nested}
      </div>
    );
  }
  if (type === "checkbox") {
    return (
      <label className="flex items-center gap-2 text-sm cursor-pointer self-end pb-2">
        <input type="checkbox" checked={Boolean(value)} onChange={(e) => onChange(e.target.checked)} data-testid={testId} />
        {label}
      </label>
    );
  }

  let control;
  if (type === "multi") {
    control = (
      <MultiSelect value={value || []} valueFormat="array" options={options} onChange={(v) => onChange(v)} placeholder={placeholder} searchable data-testid={testId} />
    );
  } else if (type === "select") {
    control = (
      <CrmSelect value={value} onChange={(e) => onChange(number ? Number(e.target.value) : e.target.value)} aria-label={label} data-testid={testId}>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </CrmSelect>
    );
  } else if (type === "textarea" || type === "lines") {
    control = (
      <CrmTextarea
        rows={type === "lines" ? 5 : 3}
        aria-label={label}
        value={type === "lines" ? (value || []).join("\n") : value || ""}
        onChange={(e) => onChange(type === "lines" ? e.target.value.split("\n") : e.target.value)}
        placeholder={placeholder}
        data-testid={testId}
      />
    );
  } else {
    control = (
      <CrmInput aria-label={label} value={value || ""} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} data-testid={testId} />
    );
  }

  return <CrmField label={label} required={required} className={wide ? "sm:col-span-2" : undefined}>{control}</CrmField>;
}
