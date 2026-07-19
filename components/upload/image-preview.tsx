"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";

import type { UploadedScreenshot } from "@/types/ocr";

type ImagePreviewProps = {
  images: UploadedScreenshot[];
  disabled?: boolean;
  onMove: (id: string, direction: "backward" | "forward") => void;
  onRemove: (id: string) => void;
  onUnreadable: (id: string) => void;
};

export function ImagePreview({ images, disabled = false, onMove, onRemove, onUnreadable }: ImagePreviewProps) {
  if (images.length === 0) return null;

  return <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">{images.map((image, index) => <article key={image.id} className="group relative overflow-hidden rounded-xl border border-white/[0.09] bg-zinc-950/50"><img src={image.previewUrl} alt={`Screenshot ${index + 1}`} onError={() => onUnreadable(image.id)} className="aspect-[4/5] w-full object-cover" /><div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-zinc-950/75 p-2 backdrop-blur-sm"><span className="max-w-20 truncate text-xs text-zinc-300">{index + 1}. {image.file.name}</span><div className="flex gap-1"><button type="button" aria-label="Move screenshot earlier" disabled={disabled || index === 0} onClick={() => onMove(image.id, "backward")} className="rounded p-1 text-zinc-300 hover:bg-white/10 disabled:opacity-30"><ChevronLeft className="size-3.5" /></button><button type="button" aria-label="Move screenshot later" disabled={disabled || index === images.length - 1} onClick={() => onMove(image.id, "forward")} className="rounded p-1 text-zinc-300 hover:bg-white/10 disabled:opacity-30"><ChevronRight className="size-3.5" /></button><button type="button" aria-label="Remove screenshot" disabled={disabled} onClick={() => onRemove(image.id)} className="rounded p-1 text-zinc-300 hover:bg-white/10 disabled:opacity-30"><X className="size-3.5" /></button></div></div></article>)}</div>;
}
