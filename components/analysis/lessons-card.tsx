import { Check } from "lucide-react";
import { SectionCard } from "@/components/analysis/section-card";

export function LessonsCard({ lessons }: { lessons: string[] }) {
  return <SectionCard delay={0.18}><h2 className="text-base font-semibold text-white">Communication lessons</h2><ul className="mt-5 space-y-4">{lessons.map((lesson) => <li key={lesson} className="flex gap-3 text-sm leading-6 text-zinc-300"><span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-400/10 text-emerald-300"><Check className="size-3" strokeWidth={3} aria-hidden="true" /></span>{lesson}</li>)}</ul></SectionCard>;
}
