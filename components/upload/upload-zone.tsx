"use client";

import { ImageUp } from "lucide-react";
import { useRef, useState } from "react";

type UploadZoneProps = {
  disabled?: boolean;
  onFilesSelected: (files: File[]) => void;
};

const ACCEPTED_IMAGE_TYPES = "image/png,image/jpeg,image/webp";

export function UploadZone({ disabled = false, onFilesSelected }: UploadZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  function selectFiles(fileList: FileList | null) {
    if (fileList) {
      onFilesSelected(Array.from(fileList));
    }
  }

  return (
    <div
      onDragEnter={(event) => { event.preventDefault(); if (!disabled) setIsDragging(true); }}
      onDragOver={(event) => event.preventDefault()}
      onDragLeave={(event) => { event.preventDefault(); setIsDragging(false); }}
      onDrop={(event) => { event.preventDefault(); setIsDragging(false); if (!disabled) selectFiles(event.dataTransfer.files); }}
      className={`mt-7 flex min-h-36 w-full flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-700 bg-zinc-950/45 px-5 text-center transition-colors hover:border-violet-400/50 hover:bg-violet-500/[0.04] ${isDragging ? "border-violet-400/70 bg-violet-500/[0.08]" : ""}`}
    >
      <input ref={inputRef} type="file" accept={ACCEPTED_IMAGE_TYPES} multiple disabled={disabled} className="sr-only" onChange={(event) => { selectFiles(event.target.files); event.target.value = ""; }} />
      <ImageUp className="mb-3 size-6 text-violet-300" aria-hidden="true" />
      <span className="text-sm font-medium text-zinc-100">Drop screenshots here</span>
      <span className="mt-1 text-xs text-zinc-500">PNG, JPEG, or WEBP · up to 10 MB each</span>
      <button type="button" disabled={disabled} onClick={() => inputRef.current?.click()} className="mt-4 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-white/20 hover:bg-white/[0.08] disabled:cursor-not-allowed disabled:opacity-50">Choose files</button>
    </div>
  );
}
