"use client";

import { motion } from "framer-motion";
import { GitBranch, HeartPulse, Lightbulb, Search } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const features: { icon: LucideIcon; title: string; description: string }[] = [
  { icon: Search, title: "Turning point", description: "Find the exact moment the conversation changed." },
  { icon: HeartPulse, title: "Emotion timeline", description: "Visualize how emotions evolved beneath every message." },
  { icon: GitBranch, title: "Alternative futures", description: "Explore how different responses could change the outcome." },
  { icon: Lightbulb, title: "Communication coach", description: "Learn better habits for the conversations that matter." },
];

export function FeatureGrid() {
  return (
    <section id="features" className="scroll-mt-20 px-5 py-16 sm:px-8 sm:py-24" aria-labelledby="features-heading">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-xl">
          <p className="text-sm font-medium text-violet-300">See what words alone can&apos;t show</p>
          <h2 id="features-heading" className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">A clearer view of every conversation.</h2>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, description }, index) => (
            <motion.article key={title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.4, delay: index * 0.06 }} whileHover={{ y: -5 }} className="group rounded-2xl border border-white/[0.09] bg-zinc-900 p-6 shadow-xl shadow-black/10 transition-colors hover:border-violet-400/30">
              <div className="flex size-10 items-center justify-center rounded-xl bg-violet-500/10 text-violet-300 transition-colors group-hover:bg-violet-500/20"><Icon className="size-5" aria-hidden="true" /></div>
              <h3 className="mt-7 text-base font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-400">{description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
