"use client";

import { Trash2 } from "lucide-react";

import type { ExtractedMessage } from "@/types/ocr";

type EditableMessageProps = {
  message: ExtractedMessage;
  disabled?: boolean;
  onChange: (message: ExtractedMessage) => void;
  onDelete: (id: string) => void;
};

export function EditableMessage({ message, disabled = false, onChange, onDelete }: EditableMessageProps) {
  return <li className="rounded-xl border border-white/[0.08] bg-zinc-950/40 p-3"><div className="flex items-center gap-3"><input aria-label="Speaker" value={message.speaker} disabled={disabled} onChange={(event) => onChange({ ...message, speaker: event.target.value })} className="min-w-0 flex-1 bg-transparent text-sm font-medium text-violet-200 outline-none placeholder:text-zinc-600" placeholder="Speaker" /><button type="button" aria-label="Delete message" disabled={disabled} onClick={() => onDelete(message.id)} className="rounded-md p-1.5 text-zinc-500 transition-colors hover:bg-white/[0.06] hover:text-rose-300 disabled:opacity-50"><Trash2 className="size-4" /></button></div><textarea aria-label={`Message from ${message.speaker || "speaker"}`} value={message.message} disabled={disabled} onChange={(event) => onChange({ ...message, message: event.target.value })} className="mt-2 min-h-16 w-full resize-y bg-transparent text-sm leading-6 text-zinc-200 outline-none placeholder:text-zinc-600" placeholder="Message" /></li>;
}
