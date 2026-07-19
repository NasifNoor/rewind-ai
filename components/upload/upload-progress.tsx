import { Check, LoaderCircle } from "lucide-react";

export type UploadProgressPhase = "idle" | "uploading" | "extracting" | "preparing" | "ready" | "analyzing";

const PROGRESS_COPY: Record<Exclude<UploadProgressPhase, "idle" | "ready">, string> = {
  uploading: "Uploading screenshots...",
  extracting: "Extracting text...",
  preparing: "Preparing conversation...",
  analyzing: "Analyzing conversation...",
};

export function UploadProgress({ phase }: { phase: UploadProgressPhase }) {
  if (phase === "idle") return null;
  if (phase === "ready") return <p className="mt-5 inline-flex items-center gap-2 text-sm text-emerald-300"><Check className="size-4" /> Conversation ready to analyze</p>;
  return <p className="mt-5 inline-flex items-center gap-2 text-sm text-violet-200" aria-live="polite"><LoaderCircle className="size-4 animate-spin" /> {PROGRESS_COPY[phase]}</p>;
}
