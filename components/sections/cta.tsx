"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { WeavePattern } from "@/components/ui/weave-pattern";

export function CTA() {
  return (
    <section className="py-24 sm:py-28">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl bg-ink-950 px-8 py-16 text-center sm:px-16 sm:py-20"
        >
          <WeavePattern className="text-white/[0.05]" />
          <div className="absolute inset-0 bg-radial-fade opacity-60" />

          <div className="relative mx-auto max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Pronto para tirar o seu projeto do papel?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-300">
              Conte-nos sobre a sua ideia e receba uma proposta personalizada
              — sem compromisso.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button href="/contacto" size="lg">
                Solicite um orçamento
                <ArrowUpRight className="h-4 w-4" />
              </Button>
              <Button
                href="/projetos"
                variant="ghost"
                size="lg"
                className="border-white/20 text-white hover:border-brand-400 hover:text-brand-400"
              >
                Ver portefólio
              </Button>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
