"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { WeavePattern } from "@/components/ui/weave-pattern";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  className?: string;
}

export function PageHero({
  eyebrow,
  title,
  description,
  className,
}: PageHeroProps) {
  return (
    <section className={cn("relative overflow-hidden", className)}>
      <div className="absolute inset-0 bg-grid-light bg-grid dark:bg-grid-dark [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
      <div className="absolute inset-0 bg-radial-fade" />
      <WeavePattern className="text-brand-600/[0.06] dark:text-brand-400/[0.05] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />

      <Container className="relative pb-16 pt-28 sm:pt-32 sm:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink-950 dark:text-white sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-ink-500 dark:text-ink-400">
            {description}
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
