"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { WeavePattern } from "@/components/ui/weave-pattern";

const stats = [
  { value: "40+", label: "Projetos entregues" },
  { value: "98%", label: "Clientes satisfeitos" },
  { value: "5 dias", label: "Prazo médio de entrega inicial" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-light bg-grid dark:bg-grid-dark [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
      <div className="absolute inset-0 bg-radial-fade" />
      <WeavePattern className="text-brand-600/[0.06] dark:text-brand-400/[0.05] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />

      <Container className="relative pb-20 pt-28 sm:pt-36 sm:pb-28">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="eyebrow surface rounded-full px-4 py-1.5 shadow-soft dark:shadow-soft-dark"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Desenvolvimento web feito em Angola
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-ink-950 dark:text-white sm:text-5xl md:text-6xl"
          >
            Código que impulsiona
            <br />
            negócios no digital.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-ink-500 dark:text-ink-400"
          >
            A NGOLA CODE desenha e constrói websites, lojas virtuais e
            sistemas web modernos — rápidos, seguros e prontos para fazer o
            seu negócio crescer.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
          >
            <Button href="/contacto" size="lg">
              Solicite um orçamento
              <ArrowUpRight className="h-4 w-4" />
            </Button>
            <Button href="/projetos" variant="ghost" size="lg">
              Ver projetos
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="surface mx-auto mt-16 grid max-w-3xl grid-cols-1 divide-y divide-ink-200 rounded-2xl shadow-soft dark:divide-ink-800 dark:shadow-soft-dark sm:grid-cols-3 sm:divide-x sm:divide-y-0"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="px-6 py-6 text-center">
              <p className="font-display text-3xl font-semibold text-ink-950 dark:text-white">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
