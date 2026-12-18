import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { AlertTriangle, X } from "lucide-react";
import api from "@/lib/api";
import { apiErrorMessage } from "@/lib/utils";
import { INR } from "@/lib/productPricing";
import { CrmButton } from "@/components/ui/crm-button";
import { CrmField, CrmTextarea } from "@/components/ui/crm-field";

/** Linked case / order of a lead, with warnings from the backend. */
export function LinkedWorkPanel({ work }) {
  if (!work) return <p className="text-[11px] text-ink-muted">Loading linked work…</p>;
  const { case: c, order, warnings = [] } = work;
  if (!c && !order) {
    return <p className="text-[11px] text-ink-muted">No case or order is linked to this lead.</p>;
  }
  return (
    <div className="space-y-2" data-testid="lead-linked-work">
      <div className="rounded-lg border border-border bg-surface-muted/40 px-3 py-2 text-[12px] space-y-1">
        {c && (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-medium text-ink">Case</span>
            <Link to={`/cases/${c.id}`} className="text-teal hover:underline">{c.case_number || c.id.slice(0, 8)}</Link>
            <span className="text-ink-muted">Stage: {c.cancelled ? "cancelled" : c.stage}</span>
            <span className="text-ink-muted">Payment: {c.payment_status || "—"}</span>
            {c.total_amount ? <span className="text-ink-muted">{INR.format(Number(c.total_amount) || 0)}</span> : null}
          </div>
        )}
        {order && (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-medium text-ink">Order</span>
            <Link to="/service-orders" className="text-teal hover:underline">{order.id.slice(0, 8)}</Link>
            <span className="text-ink-muted">Status: {order.status}</span>
            <span className="text-ink-muted">Payment: {order.payment_status || "—"}</span>
            {order.amount ? <span className="text-ink-muted">{INR.format(Number(order.amount) || 0)}</span> : null}
          </div>
        )}
      </div>
      {warnings.length > 0 && (
        <ul className="rounded-lg border border-danger/30 bg-danger/5 px-3 py-2 text-[11px] text-danger space-y-1" data-testid="lead-linked-work-warnings">
          {warnings.map((w) => (
            <li key={w} className="flex gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-px" />
              <span>{w}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/**
 * Mark a lead lost. For a converted lead this also cancels its linked case / order;
 * when work has started or payment was received the user must tick a confirmation.
 */
export default function MarkLostDialog({ lead, onClose, onDone }) {
  const converted = lead.status === "converted";
  const [work, setWork] = useState(null);
  const [reason, setReason] = useState("");
  const [ack, setAck] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!converted) return;
    api.get(`/crm/leads/${lead.id}/linked-work`)
      .then((r) => setWork(r.data))
      .catch((err) => setError(apiErrorMessage(err, "Could not load linked work")));
  }, [lead.id, converted]);

  const needsAck = converted && (work?.warnings?.length || 0) > 0;

  const submit = async () => {
    if (!reason.trim()) return;
    setBusy(true);
    setError("");
    try {
      const r = await api.post(`/crm/leads/${lead.id}/mark-lost`, {
        reason: reason.trim(),
        confirm: needsAck ? ack : false,
      });
      const cancelled = r.data?.cancelled || {};
      const what = [cancelled.case_cancelled && "case", cancelled.order_cancelled && "order"].filter(Boolean);
      toast.success(what.length ? `Lead marked lost · linked ${what.join(" & ")} cancelled` : "Lead marked lost");
      onClose();
      onDone?.(r.data?.lead);
    } catch (err) {
      const detail = err?.response?.data?.detail;
      if (err?.response?.status === 409 && detail && typeof detail === "object") {
        setWork(detail); // newer state from server — ask for confirmation
        setAck(false);
      }
      setError(apiErrorMessage(err, "Could not mark lead lost"));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-ink/40 p-4" data-testid="mark-lost-dialog">
      <div className="bg-surface-card border border-border rounded-[12px] shadow-[var(--shadow-premium)] w-full max-w-lg p-4 space-y-3 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-ink">Mark {lead.full_name || "lead"} as lost</h3>
          <button type="button" onClick={onClose} className="text-ink-muted hover:text-ink">
            <X className="w-4 h-4" />
          </button>
        </div>
        {converted && (
          <>
            <p className="text-[12px] text-ink-muted">
              This lead is already converted. Marking it lost will <strong>cancel</strong> its linked case / order.
              Refunds, if any, are handled manually.
            </p>
            <LinkedWorkPanel work={work} />
          </>
        )}
        <CrmField label="Reason" required>
          <CrmTextarea
            rows={3}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Why is this lead lost?"
            data-testid="mark-lost-reason"
          />
        </CrmField>
        {needsAck && (
          <label className="flex items-start gap-2 text-[12px] text-ink">
            <input type="checkbox" checked={ack} onChange={(e) => setAck(e.target.checked)} className="mt-0.5" data-testid="mark-lost-ack" />
            I understand the linked work will be cancelled despite the warnings above.
          </label>
        )}
        {error && (
          <p className="text-[11px] text-danger font-medium rounded-lg border border-danger/30 bg-danger/5 px-3 py-2">{error}</p>
        )}
        <div className="flex justify-end gap-2">
          <CrmButton variant="outline" size="sm" onClick={onClose}>Cancel</CrmButton>
          <CrmButton
            variant="danger"
            size="sm"
            loading={busy}
            disabled={busy || !reason.trim() || (needsAck && !ack) || (converted && !work)}
            onClick={submit}
            data-testid="mark-lost-confirm"
          >
            {converted ? "Cancel work & mark lost" : "Mark lost"}
          </CrmButton>
        </div>
      </div>
    </div>
  );
}
