"use client";

import { Plus } from "lucide-react";

import { EditableMessage } from "@/components/upload/editable-message";
import type { ExtractedMessage } from "@/types/ocr";

type ConversationPreviewProps = {
  messages: ExtractedMessage[];
  disabled?: boolean;
  onAdd: () => void;
  onChange: (message: ExtractedMessage) => void;
  onDelete: (id: string) => void;
};

export function ConversationPreview({ messages, disabled = false, onAdd, onChange, onDelete }: ConversationPreviewProps) {
  if (messages.length === 0) return null;

  return <div className="mt-6"><div className="flex items-center justify-between gap-3"><div><h3 className="text-sm font-medium text-zinc-100">Detected conversation</h3><p className="mt-1 text-xs text-zinc-500">Review and edit messages before analyzing.</p></div><button type="button" disabled={disabled} onClick={onAdd} className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-2.5 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:bg-white/[0.06] disabled:opacity-50"><Plus className="size-3.5" /> Add message</button></div><ul className="mt-4 space-y-2"><>{messages.map((message) => <EditableMessage key={message.id} message={message} disabled={disabled} onChange={onChange} onDelete={onDelete} />)}</></ul></div>;
}
