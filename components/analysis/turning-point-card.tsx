import { MessageSquareQuote } from "lucide-react";
import { SectionCard } from "@/components/analysis/section-card";
import type { TurningPoint } from "@/types/analysis";

export function TurningPointCard({ turningPoint }: { turningPoint: TurningPoint }) {
  return <SectionCard className="border-violet-400/20 bg-violet-500/[0.055]" delay={0.1}><div className="flex items-center gap-2 text-sm font-medium text-violet-200"><MessageSquareQuote className="size-4" aria-hidden="true" /> The turning point</div><div className="mt-5 flex flex-wrap items-center gap-2 text-xs font-medium"><span className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-zinc-300">Message #{turningPoint.messageIndex + 1}</span><span className="rounded-full border border-violet-300/15 bg-violet-400/10 px-2.5 py-1 text-violet-200">{turningPoint.speaker}</span></div><blockquote className="mt-4 rounded-xl border-l-2 border-violet-400 bg-zinc-950/50 px-5 py-4 text-base leading-7 text-zinc-100">“{turningPoint.message}”</blockquote><p className="mt-5 text-sm leading-6 text-zinc-300">{turningPoint.explanation}</p></SectionCard>;
}
