import { useState } from "react";
import { toast } from "sonner";
import api from "@/lib/api";
import { track } from "@/lib/telemetry";

/** Checks one file against the document's rules and stores it. Resolves to true once it is saved. */
export function useDocUpload(doc, onUpload) {
  const [busy, setBusy] = useState(false);

  const upload = async (file) => {
    if (!file || busy) return false;
    if (file.size > (doc.max_size_mb || 5) * 1024 * 1024) {
      toast.error(`This file is too large — max ${doc.max_size_mb}MB`);
      return false;
    }
    const ext = (file.name.split(".").pop() || "").toLowerCase();
    const formats = doc.formats || [];
    if (formats.length && !formats.includes(ext) && !(ext === "jpeg" && formats.includes("jpg"))) {
      toast.error(`Format not allowed — use ${formats.join(", ").toUpperCase()}`);
      return false;
    }
    setBusy(true);
    try {
      const form = new FormData();
      form.append("file", file);
      const res = await api.post(`/documents/upload?doc_key=${encodeURIComponent(doc.doc_key)}`, form, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      onUpload(res.data);
      track("doc_upload_success", { doc_key: doc.doc_key });
      toast.success(`${doc.name} uploaded`);
      return true;
    } catch (err) {
      toast.error(err.response?.data?.detail || "Upload failed");
      return false;
    } finally {
      setBusy(false);
    }
  };

  return { busy, upload };
}

export const acceptOf = (doc) =>
  (doc.formats || []).flatMap((f) => (f === "jpg" ? [".jpg", ".jpeg"] : [`.${f}`])).join(",");
