"use client";

import { useState } from "react";
import { Camera, Loader2, ScanLine, Upload } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import CameraCapture, { FileDropZone } from "@/components/passport/CameraCapture";
import ScanProgress from "@/components/passport/ScanProgress";
import { usePassportOCR } from "@/hooks/usePassportOCR";
import { buildFieldStatuses, mapOcrToTraveler } from "@/config/passportFieldMap";

/**
 * Scan passport — camera or file/PDF upload → OCR → parent autofill.
 * Always replaces existing traveler passport fields (no confirm).
 * Never auto-submits the application.
 */
export default function PassportScanner({ traveler, setTraveler, onStatuses, onManual }) {
  const { scan, loading, reset } = usePassportOCR();
  const [mode, setMode] = useState("idle"); // idle | camera | upload

  const runScan = async (file) => {
    if (!file) return;
    setMode("idle");
    try {
      const data = await scan(file);
      if (!data) return;
      setTraveler((prev) => mapOcrToTraveler(data, prev));
      onStatuses?.(data);
      const unsure = Object.values(buildFieldStatuses(data)).includes("needs_review");
      toast.success(
        unsure
          ? "Passport read. Please check the details marked \u201cPlease verify\u201d."
          : "Passport read. Please check the details before continuing.",
      );
    } catch (err) {
      toast.error(err.message || "Couldn't read this passport.");
      setMode("idle");
    }
  };

  return (
    <div className="mb-4 space-y-3" data-testid="passport-scanner">
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          className="rounded-full"
          onClick={() => setMode((m) => (m === "camera" ? "idle" : "camera"))}
          disabled={loading}
          data-testid="scan-passport-camera-btn"
        >
          <Camera className="w-4 h-4" />
          Scan passport
        </Button>
        <Button
          type="button"
          variant="secondary"
          className="rounded-full"
          onClick={() => setMode((m) => (m === "upload" ? "idle" : "upload"))}
          disabled={loading}
          data-testid="scan-passport-btn"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
          Upload passport
        </Button>
        <button
          type="button"
          className="text-xs text-ink-muted self-center underline-offset-2 hover:underline"
          onClick={() => {
            reset();
            onManual?.();
          }}
          data-testid="passport-enter-manually"
        >
          Enter manually
        </button>
      </div>

      <ScanProgress active={loading} />

      {mode === "camera" && !loading && (
        <CameraCapture onCapture={runScan} onCancel={() => setMode("idle")} disabled={loading} />
      )}
      {mode === "upload" && !loading && <FileDropZone onFile={runScan} disabled={loading} />}

      {mode === "idle" && !loading && (
        <div className="bg-surface-muted/50 rounded-lg p-3 border border-border flex items-start gap-2.5 mt-2 mb-1">
          <ScanLine className="w-4 h-4 text-teal shrink-0 mt-0.5" />
          <div className="text-xs text-ink-muted leading-relaxed">
            <span className="font-semibold text-ink block mb-0.5">Autofill with your passport (Optional)</span>
            Scan or upload your Indian passport's bio-data page to automatically fill in your details and save time.
          </div>
        </div>
      )}
    </div>
  );
}
