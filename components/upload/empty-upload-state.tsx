import { Images } from "lucide-react";

export function EmptyUploadState() {
  return <div className="mt-5 flex items-center gap-3 rounded-xl border border-white/[0.07] bg-zinc-950/30 p-4 text-sm text-zinc-400"><Images className="size-5 shrink-0 text-violet-300" aria-hidden="true" /> Add up to 10 screenshots in the order they appear in the conversation.</div>;
}
