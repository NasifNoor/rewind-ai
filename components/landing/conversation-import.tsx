"use client";

import { motion } from "framer-motion";
import { FileImage, ImageUp, Sparkles } from "lucide-react";
import { useRef, useState } from "react";

export function ConversationImport() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState<string | null>(null);

  return (
    <section
      id="import"
      className="scroll-mt-20 px-5 py-16 sm:px-8 sm:py-24"
      aria-labelledby="import-heading"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5 }}
        className="relative mx-auto max-w-3xl overflow-hidden rounded-3xl border border-white/[0.11] bg-zinc-900 p-5 shadow-2xl shadow-black/30 sm:p-9"
      >
        <div className="pointer-events-none absolute -right-24 -top-24 size-64 rounded-full bg-violet-600/10 blur-3xl" />
        <div className="relative">
          <div className="mb-7 flex size-11 items-center justify-center rounded-xl border border-violet-300/15 bg-violet-500/15 text-violet-300">
            <ImageUp className="size-5" aria-hidden="true" />
          </div>
          <h2
            id="import-heading"
            className="text-2xl font-semibold tracking-tight text-white sm:text-3xl"
          >
            Import conversation
          </h2>
          <p className="mt-2 text-sm leading-6 text-zinc-400 sm:text-base">
            Upload screenshots or paste a conversation to discover what happened
            beneath the words.
          </p>

          <input
            ref={inputRef}
            type="file"
            accept="image/png,image/jpeg"
            className="sr-only"
            onChange={(event) =>
              setFileName(event.target.files?.[0]?.name ?? null)
            }
          />
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="mt-7 flex min-h-36 w-full flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-700 bg-zinc-950/45 px-5 text-center transition-colors hover:border-violet-400/50 hover:bg-violet-500/[0.04] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
          >
            <FileImage
              className="mb-3 size-6 text-violet-300"
              aria-hidden="true"
            />
            <span className="text-sm font-medium text-zinc-100">
              {fileName ?? "Drop screenshots here"}
            </span>
            <span className="mt-1 text-xs text-zinc-500">PNG • JPG • JPEG</span>
          </button>

          <div className="my-7 flex items-center gap-4 text-xs font-medium tracking-[0.16em] text-zinc-500">
            <span className="h-px flex-1 bg-white/[0.08]" />
            OR
            <span className="h-px flex-1 bg-white/[0.08]" />
          </div>
          <label htmlFor="conversation" className="sr-only">
            Paste your conversation
          </label>
          <textarea
            id="conversation"
            placeholder="Paste your conversation here..."
            className="min-h-36 w-full resize-y rounded-2xl border border-white/[0.09] bg-zinc-950/50 px-4 py-3.5 text-sm leading-6 text-zinc-200 outline-none placeholder:text-zinc-600 focus:border-violet-400/60 focus:ring-2 focus:ring-violet-400/15"
          />
          <button
            type="button"
            className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-violet-500 px-4 text-sm font-medium text-white transition-all hover:scale-[1.01] hover:bg-violet-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
          >
            <Sparkles className="size-4" aria-hidden="true" /> Analyze
            conversation
          </button>
        </div>
      </motion.div>
    </section>
  );
}
