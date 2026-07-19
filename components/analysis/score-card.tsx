import { Sparkles } from "lucide-react";

import { SectionCard } from "@/components/analysis/section-card";

type ScoreCardProps = { score: number; summary: string };
const SCORE_BANDS = [
  { minimum: 80, label: "Excellent", className: "border-emerald-400/20 bg-emerald-400/10 text-emerald-300" },
  { minimum: 60, label: "Good", className: "border-sky-400/20 bg-sky-400/10 text-sky-300" },
  { minimum: 40, label: "Needs attention", className: "border-amber-400/20 bg-amber-400/10 text-amber-300" },
  { minimum: 0, label: "Poor", className: "border-rose-400/20 bg-rose-400/10 text-rose-300" },
] as const;

export function ScoreCard({ score, summary }: ScoreCardProps) {
  const band = SCORE_BANDS.find((item) => score >= item.minimum) ?? SCORE_BANDS.at(-1)!;
  return <SectionCard className="relative overflow-hidden" delay={0.02}><div className="pointer-events-none absolute -right-20 -top-20 size-56 rounded-full bg-violet-500/10 blur-3xl" /><div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between"><div><div className="flex items-center gap-2 text-sm font-medium text-zinc-400"><Sparkles className="size-4 text-violet-300" aria-hidden="true" /> Communication score</div><div className="mt-4 flex items-end gap-4"><span className="text-6xl font-semibold tracking-[-0.07em] text-white">{score}</span><span className="mb-2 text-sm text-zinc-500">out of 100</span></div></div><span className={`inline-flex w-fit rounded-full border px-3 py-1 text-sm font-medium ${band.className}`}>{band.label}</span></div><p className="relative mt-6 max-w-2xl text-sm leading-6 text-zinc-300">{summary}</p></SectionCard>;
}
