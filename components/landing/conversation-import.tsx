"use client";

import { motion } from "framer-motion";
import { ImageUp, LoaderCircle, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { toast, Toaster } from "sonner";

import { ConversationPreview } from "@/components/upload/conversation-preview";
import { EmptyUploadState } from "@/components/upload/empty-upload-state";
import { ImagePreview } from "@/components/upload/image-preview";
import { UploadProgress } from "@/components/upload/upload-progress";
import type { UploadProgressPhase } from "@/components/upload/upload-progress";
import { UploadZone } from "@/components/upload/upload-zone";
import { extractConversation } from "@/lib/ocr";
import { analysisSchema } from "@/lib/schema";
import { saveAnalysis } from "@/lib/storage";
import type { ExtractedMessage, UploadedScreenshot } from "@/types/ocr";

type InputMode = "paste" | "upload";

const MAX_SCREENSHOTS = 10;
const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024;
const PREPARATION_DELAY_MS = 200;
const ACCEPTED_FILE_TYPES = new Set(["image/png", "image/jpeg", "image/webp"]);

function getErrorMessage(payload: unknown): string | null {
  if (
    typeof payload === "object" &&
    payload !== null &&
    "error" in payload &&
    typeof payload.error === "string"
  ) {
    return payload.error;
  }

  return null;
}

function createId(prefix: string): string {
  return `${prefix}-${crypto.randomUUID()}`;
}

function wait(milliseconds: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, milliseconds));
}

function serializeConversation(messages: ExtractedMessage[]): string {
  return messages
    .map(({ speaker, message }) => ({
      speaker: speaker.trim(),
      message: message.trim(),
    }))
    .filter(({ speaker, message }) => speaker && message)
    .map(({ speaker, message }) => `${speaker}: ${message}`)
    .join("\n");
}

export function ConversationImport() {
  const router = useRouter();
  const screenshotsRef = useRef<UploadedScreenshot[]>([]);
  const [inputMode, setInputMode] = useState<InputMode>("paste");
  const [conversation, setConversation] = useState("");
  const [screenshots, setScreenshots] = useState<UploadedScreenshot[]>([]);
  const [messages, setMessages] = useState<ExtractedMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [uploadPhase, setUploadPhase] = useState<UploadProgressPhase>("idle");

  useEffect(() => {
    screenshotsRef.current = screenshots;
  }, [screenshots]);

  useEffect(
    () => () => {
      screenshotsRef.current.forEach((screenshot) =>
        URL.revokeObjectURL(screenshot.previewUrl),
      );
    },
    [],
  );

  async function submitAnalysis(rawConversation: string, source: InputMode) {
    if (isLoading) return;

    const preparedConversation = rawConversation.trim();
    if (!preparedConversation) {
      toast.error(
        source === "paste"
          ? "Please enter a conversation."
          : "Add at least one complete message before analyzing.",
      );
      return;
    }

    setIsLoading(true);
    if (source === "upload") setUploadPhase("analyzing");

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ conversation: preparedConversation }),
      });
      const payload: unknown = await response.json().catch(() => null);

      if (!response.ok)
        throw new Error(
          getErrorMessage(payload) ??
            "Unable to analyze the conversation. Please try again.",
        );

      const parsedAnalysis = analysisSchema.safeParse(payload);
      if (!parsedAnalysis.success)
        throw new Error("The analysis response was invalid. Please try again.");
      if (!saveAnalysis(parsedAnalysis.data))
        throw new Error("Unable to save the analysis. Please try again.");

      router.push("/analysis");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "A network error occurred. Please try again.",
      );
    } finally {
      setIsLoading(false);
      if (source === "upload")
        setUploadPhase(messages.length > 0 ? "ready" : "idle");
    }
  }

  function handleFilesSelected(files: File[]) {
    if (isLoading || files.length === 0) return;
    if (screenshots.length + files.length > MAX_SCREENSHOTS) {
      toast.error(`You can upload up to ${MAX_SCREENSHOTS} screenshots.`);
      return;
    }

    const invalidType = files.find(
      (file) => !ACCEPTED_FILE_TYPES.has(file.type),
    );
    if (invalidType) {
      toast.error("Unsupported file. Upload PNG, JPEG, or WEBP screenshots.");
      return;
    }

    const oversizedFile = files.find((file) => file.size > MAX_FILE_SIZE_BYTES);
    if (oversizedFile) {
      toast.error("Each screenshot must be 10 MB or smaller.");
      return;
    }

    setUploadPhase("uploading");
    setScreenshots((current) => [
      ...current,
      ...files.map((file) => ({
        id: createId("image"),
        file,
        previewUrl: URL.createObjectURL(file),
      })),
    ]);
    window.setTimeout(() => setUploadPhase("idle"), PREPARATION_DELAY_MS);
  }

  function removeScreenshot(id: string) {
    setScreenshots((current) => {
      const removed = current.find((screenshot) => screenshot.id === id);
      if (removed) URL.revokeObjectURL(removed.previewUrl);
      return current.filter((screenshot) => screenshot.id !== id);
    });
    setMessages([]);
    setUploadPhase("idle");
  }

  function moveScreenshot(id: string, direction: "backward" | "forward") {
    setScreenshots((current) => {
      const currentIndex = current.findIndex(
        (screenshot) => screenshot.id === id,
      );
      const offset = direction === "backward" ? -1 : 1;
      const nextIndex = currentIndex + offset;
      if (currentIndex < 0 || nextIndex < 0 || nextIndex >= current.length)
        return current;
      const reordered = [...current];
      [reordered[currentIndex], reordered[nextIndex]] = [
        reordered[nextIndex],
        reordered[currentIndex],
      ];
      return reordered;
    });
    setMessages([]);
    setUploadPhase("idle");
  }

  function handleUnreadableImage(id: string) {
    removeScreenshot(id);
    toast.error(
      "One screenshot could not be read. Please upload a different image.",
    );
  }

  async function handleExtraction() {
    if (screenshots.length === 0 || isLoading) {
      if (screenshots.length === 0)
        toast.error("Add at least one screenshot first.");
      return;
    }

    setUploadPhase("extracting");
    try {
      const extractedMessages = await extractConversation(
        screenshots.map((screenshot) => screenshot.file),
      );
      if (extractedMessages.length === 0) {
        setUploadPhase("idle");
        toast.error("No text was detected. Try clearer screenshots.");
        return;
      }

      setUploadPhase("preparing");
      await wait(PREPARATION_DELAY_MS);
      setMessages(extractedMessages);
      setUploadPhase("ready");
    } catch {
      setUploadPhase("idle");
      toast.error(
        "We could not extract text from these screenshots. Please try again.",
      );
    }
  }

  function updateMessage(updatedMessage: ExtractedMessage) {
    setMessages((current) =>
      current.map((message) =>
        message.id === updatedMessage.id ? updatedMessage : message,
      ),
    );
  }

  function addMessage() {
    setMessages((current) => [
      ...current,
      { id: createId("message"), speaker: "", message: "" },
    ]);
  }

  const uploadBusy =
    uploadPhase === "uploading" ||
    uploadPhase === "extracting" ||
    uploadPhase === "preparing" ||
    uploadPhase === "analyzing";

  return (
    <>
      <Toaster theme="dark" />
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
              Paste a conversation to discover what happened beneath the words.
            </p>

            {inputMode === "paste" ? (
              <div className="mt-7">
                <label htmlFor="conversation" className="sr-only">
                  Paste your conversation
                </label>
                <textarea
                  id="conversation"
                  placeholder="Paste your conversation here..."
                  value={conversation}
                  onChange={(event) => setConversation(event.target.value)}
                  disabled={isLoading}
                  className="min-h-36 w-full resize-y rounded-2xl border border-white/[0.09] bg-zinc-950/50 px-4 py-3.5 text-sm leading-6 text-zinc-200 outline-none placeholder:text-zinc-600 focus:border-violet-400/60 focus:ring-2 focus:ring-violet-400/15"
                />
                <button
                  type="button"
                  onClick={() => submitAnalysis(conversation, "paste")}
                  disabled={isLoading}
                  className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-violet-500 px-4 text-sm font-medium text-white transition-all hover:scale-[1.01] hover:bg-violet-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300 disabled:pointer-events-none disabled:opacity-60"
                >
                  {isLoading ? (
                    <LoaderCircle
                      className="size-4 animate-spin"
                      aria-hidden="true"
                    />
                  ) : (
                    <Sparkles className="size-4" aria-hidden="true" />
                  )}
                  {isLoading ? "Analyzing..." : "Analyze conversation"}
                </button>
              </div>
            ) : (
              <div role="tabpanel">
                <UploadZone
                  disabled={isLoading || uploadBusy}
                  onFilesSelected={handleFilesSelected}
                />
                {screenshots.length === 0 ? (
                  <EmptyUploadState />
                ) : (
                  <ImagePreview
                    images={screenshots}
                    disabled={isLoading || uploadBusy}
                    onMove={moveScreenshot}
                    onRemove={removeScreenshot}
                    onUnreadable={handleUnreadableImage}
                  />
                )}
                <UploadProgress phase={uploadPhase} />
                {screenshots.length > 0 && messages.length === 0 && (
                  <button
                    type="button"
                    onClick={handleExtraction}
                    disabled={uploadBusy || isLoading}
                    className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 text-sm font-medium text-zinc-100 transition-colors hover:bg-white/[0.08] disabled:pointer-events-none disabled:opacity-60"
                  >
                    <Sparkles className="size-4 text-violet-300" /> Extract
                    conversation
                  </button>
                )}
                <ConversationPreview
                  messages={messages}
                  disabled={isLoading || uploadBusy}
                  onAdd={addMessage}
                  onChange={updateMessage}
                  onDelete={(id) =>
                    setMessages((current) =>
                      current.filter((message) => message.id !== id),
                    )
                  }
                />
                {messages.length > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      submitAnalysis(serializeConversation(messages), "upload")
                    }
                    disabled={isLoading || uploadBusy}
                    className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-violet-500 px-4 text-sm font-medium text-white transition-all hover:scale-[1.01] hover:bg-violet-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300 disabled:pointer-events-none disabled:opacity-60"
                  >
                    {isLoading ? (
                      <LoaderCircle
                        className="size-4 animate-spin"
                        aria-hidden="true"
                      />
                    ) : (
                      <Sparkles className="size-4" aria-hidden="true" />
                    )}
                    {isLoading ? "Analyzing..." : "Analyze conversation"}
                  </button>
                )}
              </div>
            )}
          </div>
        </motion.div>
      </section>
    </>
  );
}
