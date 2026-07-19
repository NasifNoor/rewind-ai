import { ArrowRight, BrainCircuit, ImagePlus, Split } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const steps: { icon: LucideIcon; title: string; description: string }[] = [
  { icon: ImagePlus, title: "Import conversation", description: "Add screenshots or paste a conversation." },
  { icon: BrainCircuit, title: "AI analysis", description: "Uncover the signals, emotions, and turning points." },
  { icon: Split, title: "Replay different futures", description: "Explore better paths, one response at a time." },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20 px-5 py-16 sm:px-8 sm:py-24" aria-labelledby="how-heading">
      <div className="mx-auto max-w-6xl rounded-3xl border border-white/[0.08] bg-white/[0.025] px-5 py-12 sm:px-10 sm:py-16">
        <div className="text-center"><p className="text-sm font-medium text-violet-300">How it works</p><h2 id="how-heading" className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">A new perspective in three steps.</h2></div>
        <div className="mt-12 grid gap-5 md:grid-cols-3 md:gap-0">
          {steps.map(({ icon: Icon, title, description }, index) => (
            <div key={title} className="relative px-5 text-center md:px-9">
              <div className="mx-auto flex size-12 items-center justify-center rounded-2xl border border-violet-300/15 bg-violet-500/10 text-violet-300"><Icon className="size-5" aria-hidden="true" /></div>
              <p className="mt-5 text-xs font-semibold tracking-[0.18em] text-zinc-500">0{index + 1}</p>
              <h3 className="mt-2 text-base font-semibold text-white">{title}</h3>
              <p className="mx-auto mt-2 max-w-52 text-sm leading-6 text-zinc-400">{description}</p>
              {index < steps.length - 1 && <ArrowRight className="absolute -right-3 top-5 hidden size-5 text-zinc-700 md:block" aria-hidden="true" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
