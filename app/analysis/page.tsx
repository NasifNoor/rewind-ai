"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { AlternativeRepliesCard } from "@/components/analysis/alternative-replies-card";
import { AnalysisHeader } from "@/components/analysis/analysis-header";
import { EmotionTimeline } from "@/components/analysis/emotion-timeline";
import { LessonsCard } from "@/components/analysis/lessons-card";
import { RootCausesCard } from "@/components/analysis/root-causes-card";
import { ScoreCard } from "@/components/analysis/score-card";
import { SummaryCard } from "@/components/analysis/summary-card";
import { TurningPointCard } from "@/components/analysis/turning-point-card";
import { getAnalysis } from "@/lib/storage";
import type { StoredAnalysisResult } from "@/lib/storage";

type AnalysisPageState = StoredAnalysisResult | { status: "loading" };

function AnalysisLoadingSkeleton() {
  return (
    <div className="mt-10 grid animate-pulse gap-5 lg:grid-cols-5 lg:gap-6" aria-label="Loading analysis">
      <div className="space-y-5 lg:col-span-3 lg:space-y-6">
        <div className="h-52 rounded-2xl border border-white/[0.09] bg-zinc-900/75" />
        <div className="h-44 rounded-2xl border border-white/[0.09] bg-zinc-900/75" />
        <div className="h-64 rounded-2xl border border-white/[0.09] bg-zinc-900/75" />
        <div className="h-96 rounded-2xl border border-white/[0.09] bg-zinc-900/75" />
      </div>
      <div className="space-y-5 lg:col-span-2 lg:space-y-6">
        <div className="h-96 rounded-2xl border border-white/[0.09] bg-zinc-900/75" />
        <div className="h-72 rounded-2xl border border-white/[0.09] bg-zinc-900/75" />
        <div className="h-96 rounded-2xl border border-white/[0.09] bg-zinc-900/75" />
      </div>
    </div>
  );
}

function EmptyAnalysisState({ status }: { status: Exclude<AnalysisPageState["status"], "loading" | "ready"> }) {
  const message = status === "corrupted"
    ? "Your saved analysis could not be read and has been cleared."
    : status === "unavailable"
      ? "Saved analysis is unavailable in this browser."
      : "No analysis found. Analyze a conversation first.";

  return (
    <div className="mt-10 flex min-h-80 items-center justify-center rounded-2xl border border-white/[0.09] bg-zinc-900/75 px-6 text-center shadow-2xl shadow-black/15">
      <div>
        <h2 className="text-xl font-semibold text-white">No analysis available</h2>
        <p className="mt-2 text-sm leading-6 text-zinc-400">{message}</p>
        <Link href="/" className="mt-6 inline-flex h-10 items-center justify-center rounded-lg bg-violet-500 px-4 text-sm font-medium text-white transition-colors hover:bg-violet-400">Back to Home</Link>
      </div>
    </div>
  );
}

export default function AnalysisPage() {
  const [pageState, setPageState] = useState<AnalysisPageState>({ status: "loading" });

  useEffect(() => {
    setPageState(getAnalysis());
  }, []);

  return (
    <main className="min-h-screen bg-zinc-950 px-5 py-7 text-zinc-100 sm:px-8 sm:py-10">
      <div className="mx-auto max-w-6xl">
        <AnalysisHeader />
        {pageState.status === "loading" && <AnalysisLoadingSkeleton />}
        {pageState.status === "ready" && (
          <div className="mt-10 grid gap-5 lg:grid-cols-5 lg:gap-6">
            <div className="space-y-5 lg:col-span-3 lg:space-y-6">
              <ScoreCard score={pageState.analysis.communicationScore} summary={pageState.analysis.summary} />
              <SummaryCard summary={pageState.analysis.summary} />
              <TurningPointCard turningPoint={pageState.analysis.turningPoint} />
              <AlternativeRepliesCard replies={pageState.analysis.alternativeReplies} />
            </div>
            <aside className="space-y-5 lg:col-span-2 lg:space-y-6">
              <RootCausesCard causes={pageState.analysis.rootCauses} />
              <LessonsCard lessons={pageState.analysis.lessons} />
              <EmotionTimeline items={pageState.analysis.emotionTimeline} />
            </aside>
          </div>
        )}
        {pageState.status !== "loading" && pageState.status !== "ready" && <EmptyAnalysisState status={pageState.status} />}
      </div>
    </main>
  );
}
