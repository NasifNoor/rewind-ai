import { BotMessageSquare } from "lucide-react";
import { SectionCard } from "@/components/analysis/section-card";

export function SummaryCard({ summary }: { summary: string }) {
  return <SectionCard delay={0.06}><div className="flex items-center gap-2 text-sm font-medium text-zinc-400"><BotMessageSquare className="size-4 text-violet-300" aria-hidden="true" /> Summary</div><p className="mt-5 max-w-3xl text-lg leading-8 tracking-[-0.01em] text-zinc-200 sm:text-xl">{summary}</p></SectionCard>;
}
