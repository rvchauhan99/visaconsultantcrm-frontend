import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import { X } from "lucide-react";
import api from "@/lib/api";
import { apiErrorMessage } from "@/lib/utils";
import { CrmButton } from "@/components/ui/crm-button";
import { CrmField, CrmTextarea } from "@/components/ui/crm-field";
import { LinkedWorkPanel } from "@/components/crm/MarkLostDialog";

/** Admin: mark a lead closed (work completed). Only the lead changes; linked work is left as is. */
export default function CloseLeadDialog({ lead, onClose, onDone }) {
  const [work, setWork] = useState(null);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get(`/crm/leads/${lead.id}/linked-work`)
      .then((r) => setWork(r.data))
      .catch(() => setWork({ case: null, order: null, warnings: [] }));
  }, [lead.id]);

  const submit = async () => {
    setBusy(true);
    setError("");
    try {
      const r = await api.post(`/crm/leads/${lead.id}/close`, { note: note.trim() || null });
      toast.success("Lead closed");
      onClose();
      onDone?.(r.data?.lead);
    } catch (err) {
      setError(apiErrorMessage(err, "Could not close lead"));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-ink/40 p-4" data-testid="close-lead-dialog">
      <div className="bg-surface-card border border-border rounded-[12px] shadow-[var(--shadow-premium)] w-full max-w-lg p-4 space-y-3 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-ink">Close {lead.full_name || "lead"}</h3>
          <button type="button" onClick={onClose} className="text-ink-muted hover:text-ink">
            <X className="w-4 h-4" />
          </button>
        </div>
        <p className="text-[12px] text-ink-muted">
          Closed means the work for this lead is completed. The lead moves to the Closed tab (admins only).
          The linked case / order is not changed.
        </p>
        {(work?.case || work?.order) && <LinkedWorkPanel work={{ ...work, warnings: [] }} />}
        {work?.unfinished && (
          <p className="text-[11px] text-warning font-medium rounded-lg border border-warning/30 bg-warning/5 px-3 py-2" data-testid="close-lead-unfinished">
            The linked case / order is not finished yet. Close the lead anyway?
          </p>
        )}
        <CrmField label="Note">
          <CrmTextarea rows={2} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Optional" />
        </CrmField>
        {error && (
          <p className="text-[11px] text-danger font-medium rounded-lg border border-danger/30 bg-danger/5 px-3 py-2">{error}</p>
        )}
        <div className="flex justify-end gap-2">
          <CrmButton variant="outline" size="sm" onClick={onClose}>Cancel</CrmButton>
          <CrmButton variant="solid" size="sm" loading={busy} disabled={busy || !work} onClick={submit} data-testid="close-lead-confirm">
            Close lead
          </CrmButton>
        </div>
      </div>
    </div>
  );
}
