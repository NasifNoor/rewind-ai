import { Activity } from "lucide-react";
import { SectionCard } from "@/components/analysis/section-card";
import type { EmotionTimelineItem } from "@/types/analysis";

function confidencePercent(confidence: number): string { return `${Math.round(confidence * 100)}%`; }
export function EmotionTimeline({ items }: { items: EmotionTimelineItem[] }) {
  return <SectionCard delay={0.2}><div className="flex items-center gap-2 text-sm font-medium text-zinc-400"><Activity className="size-4 text-violet-300" aria-hidden="true" /> Emotion timeline</div><ol className="mt-5 space-y-5 border-l border-white/[0.09] pl-5">{items.map((item) => <li key={`${item.messageIndex}-${item.speaker}`} className="relative"><span className="absolute -left-[1.45rem] top-1.5 size-2 rounded-full border-2 border-zinc-900 bg-violet-400" /><div className="flex items-center justify-between gap-3"><span className="text-sm font-medium text-zinc-200">{item.speaker}</span><span className="rounded-full bg-violet-400/10 px-2 py-0.5 text-xs font-medium text-violet-200">{item.emotion}</span></div><p className="mt-1 text-xs text-zinc-500">Message #{item.messageIndex + 1}</p><div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.07]"><div className="h-full rounded-full bg-violet-400 transition-all duration-500" style={{ width: confidencePercent(item.confidence) }} /></div><p className="mt-1 text-right text-[11px] text-zinc-500">{confidencePercent(item.confidence)} confidence</p></li>)}</ol></SectionCard>;
}
