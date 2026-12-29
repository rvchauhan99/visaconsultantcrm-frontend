"use client";

import { useState } from "react";
import { Archive, Camera, CheckCircle2, Loader2, Upload } from "lucide-react";
import { DocumentPicture } from "@/components/country-page/process";
import CameraCapture from "@/components/passport/CameraCapture";
import DocumentActions from "@/components/ui/document-actions";
import { useVaultByKey } from "@/hooks/customer-api";
import { acceptOf, useDocUpload } from "@/hooks/use-doc-upload";
import { track } from "@/lib/telemetry";
import { cn } from "@/lib/utils";

const actionClass =
  "inline-flex items-center gap-1.5 h-9 px-4 rounded-full text-sm font-semibold transition cursor-pointer";

/** One document as a large card: choose a file, drop it here, or take a picture. */
export default function DocumentTile({ doc, value, onUpload, camera = false }) {
  const [cameraOpen, setCameraOpen] = useState(false);
  const [over, setOver] = useState(false);
  const { busy, upload } = useDocUpload(doc, onUpload);
  const { data: saved = [] } = useVaultByKey(doc.doc_key, Boolean(doc.vault_eligible));

  const reuse = (v) => {
    onUpload({ file_url: v.file_url, filename: v.filename, storage_key: v.storage_key || null, size_mb: 0, from_vault: true });
    track("vault_reuse", { doc_key: doc.doc_key, vault_id: v.id });
  };

  return (
    <div
      data-testid={`upload-${doc.doc_key}`}
      onDragOver={(e) => { e.preventDefault(); setOver(true); }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => { e.preventDefault(); setOver(false); upload(e.dataTransfer.files?.[0]); }}
      className={cn(
        "rounded-3xl border p-4 transition-colors",
        value ? "border-emerald-200 bg-emerald-50/50" : over ? "border-visa bg-visa/5" : "border-dashed border-slate-300 bg-white",
      )}
    >
      <div className="flex items-start gap-4">
        <DocumentPicture docKey={doc.doc_key} />
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-ink">
            {doc.name}{doc.required === false ? <span className="font-normal text-ink-muted"> (optional)</span> : null}
          </h3>
          {value ? (
            <p className="text-sm text-emerald-800 mt-1 flex items-start gap-1.5" data-testid={`uploaded-${doc.doc_key}`}>
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span className="break-all line-clamp-2">{value.filename}</span>
            </p>
          ) : (
            <>
              {doc.description ? <p className="text-sm text-ink-muted leading-snug mt-1">{doc.description}</p> : null}
              <p className="text-xs text-ink-muted mt-1">{(doc.formats || []).join(", ").toUpperCase()}, up to {doc.max_size_mb} MB</p>
            </>
          )}
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <label className={cn(actionClass, value ? "border border-slate-300 text-ink hover:bg-white" : "bg-visa text-white hover:bg-visa-hover", busy && "opacity-60 pointer-events-none")}>
              {busy ? <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" /> : <Upload className="w-4 h-4" aria-hidden="true" />}
              {busy ? "Uploading…" : value ? "Replace" : "Upload"}
              <input
                type="file"
                className="sr-only"
                accept={acceptOf(doc)}
                disabled={busy}
                aria-label={`${value ? "Replace" : "Upload"} ${doc.name}`}
                onChange={(e) => { upload(e.target.files?.[0]); e.target.value = ""; }}
                data-testid={`upload-input-${doc.doc_key}`}
              />
            </label>
            {camera && !value ? (
              <button type="button" onClick={() => setCameraOpen((v) => !v)} aria-expanded={cameraOpen} className={cn(actionClass, "border border-slate-300 text-ink hover:bg-slate-50")} data-testid={`camera-${doc.doc_key}`}>
                <Camera className="w-4 h-4" aria-hidden="true" /> Use camera
              </button>
            ) : null}
            {value ? <DocumentActions fileUrl={value.file_url} filename={value.filename} testIdPrefix={`apply-doc-${doc.doc_key}`} showDownload={false} /> : null}
            {!value && doc.sample_file_url ? (
              <a href={doc.sample_file_url} target="_blank" rel="noreferrer" className="text-sm font-semibold text-visa underline underline-offset-4" data-testid={`sample-${doc.doc_key}`}>See a sample</a>
            ) : null}
          </div>
        </div>
      </div>
      {!value && saved.length ? (
        <div className="mt-4 flex flex-wrap items-center gap-2" data-testid={`vault-list-${doc.doc_key}`}>
          <span className="text-xs text-ink-muted">Or use a saved file:</span>
          {saved.slice(0, 3).map((v) => (
            <button key={v.id} type="button" onClick={() => reuse(v)} className="inline-flex items-center gap-1.5 max-w-full text-xs font-semibold text-visa bg-visa/5 hover:bg-visa/10 rounded-full px-3 py-1.5 cursor-pointer">
              <Archive className="w-3.5 h-3.5 shrink-0" aria-hidden="true" /> <span className="truncate">{v.filename}</span>
            </button>
          ))}
        </div>
      ) : null}
      {cameraOpen && !value ? (
        <div className="mt-4">
          <CameraCapture disabled={busy} onCancel={() => setCameraOpen(false)} onCapture={(file) => { setCameraOpen(false); upload(file); }} />
        </div>
      ) : null}
    </div>
  );
}
