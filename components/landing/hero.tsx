"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

export function Hero() {
  return (
    <section className="relative isolate px-5 pb-20 pt-24 sm:px-8 sm:pb-28 sm:pt-32 lg:pb-32 lg:pt-40">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[36rem] bg-[radial-gradient(ellipse_50%_40%_at_50%_10%,rgba(124,58,237,0.20),transparent_72%)]" />
      <motion.div
        className="mx-auto flex max-w-4xl flex-col items-center text-center"
        initial="hidden"
        animate="visible"
        transition={{ staggerChildren: 0.1 }}
      >
        <motion.div
          variants={fadeUp}
          transition={{ duration: 0.5 }}
          className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1.5 text-xs font-medium text-violet-200"
        >
          <span className="size-1.5 rounded-full bg-violet-300 shadow-[0_0_10px_2px_rgba(196,181,253,0.65)]" />
          A better way to understand conversations
        </motion.div>
        <motion.h1
          variants={fadeUp}
          transition={{ duration: 0.55 }}
          className="max-w-3xl text-5xl font-semibold tracking-[-0.055em] text-white sm:text-7xl lg:text-8xl"
        >
          Rewind
        </motion.h1>
        <motion.p
          variants={fadeUp}
          transition={{ duration: 0.55 }}
          className="mt-5 text-xl font-medium tracking-tight text-zinc-200 sm:text-2xl"
        >
          Every conversation had another possible future.
        </motion.p>
        <motion.p
          variants={fadeUp}
          transition={{ duration: 0.55 }}
          className="mt-6 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg"
        >
          Upload a conversation and discover the exact moment communication
          broke down, why it happened, and how it could have gone differently.
        </motion.p>
        <motion.div
          variants={fadeUp}
          transition={{ duration: 0.55 }}
          className="mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row"
        >
          <a
            href="#import"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-violet-500 px-5 text-sm font-medium text-white shadow-xl shadow-violet-500/20 transition-all hover:scale-[1.02] hover:bg-violet-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
          >
            Analyze conversation{" "}
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
          <a
            href="#how-it-works"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 text-sm font-medium text-zinc-200 transition-all hover:scale-[1.02] hover:border-white/20 hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
          >
            <Play className="size-3.5 fill-current" aria-hidden="true" /> View
            demo
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
