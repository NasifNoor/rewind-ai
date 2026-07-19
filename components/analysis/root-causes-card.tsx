import { CircleAlert, Link2, MessagesSquare } from "lucide-react";
import { SectionCard } from "@/components/analysis/section-card";
import type { RootCause } from "@/types/analysis";

const causeIcons = [CircleAlert, Link2, MessagesSquare];
export function RootCausesCard({ causes }: { causes: RootCause[] }) {
  return <SectionCard delay={0.14}><h2 className="text-base font-semibold text-white">Root causes</h2><div className="mt-5 grid gap-3">{causes.map((cause, index) => { const Icon = causeIcons[index % causeIcons.length]; return <article key={cause.title} className="rounded-xl border border-white/[0.07] bg-zinc-950/40 p-4"><Icon className="size-4 text-violet-300" aria-hidden="true" /><h3 className="mt-3 text-sm font-medium text-zinc-100">{cause.title}</h3><p className="mt-1.5 text-sm leading-5 text-zinc-400">{cause.description}</p></article>; })}</div></SectionCard>;
}
