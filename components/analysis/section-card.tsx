"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionCardProps = { children: ReactNode; className?: string; delay?: number };

export function SectionCard({ children, className, delay = 0 }: SectionCardProps) {
  return <motion.section initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.42, delay }} className={cn("rounded-2xl border border-white/[0.09] bg-zinc-900/75 p-5 shadow-2xl shadow-black/15 backdrop-blur-sm sm:p-6", className)}>{children}</motion.section>;
}
