"use client";

import { motion } from "framer-motion";
import { Target, ShieldCheck, Zap } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const pillars = [
  {
    icon: Target,
    title: "Foco em resultados",
    description:
      "Cada projeto é pensado para gerar impacto real no negócio do cliente — não apenas para ficar bonito.",
  },
  {
    icon: ShieldCheck,
    title: "Qualidade e segurança",
    description:
      "Código limpo, testado e seguro, seguindo as melhores práticas do mercado de desenvolvimento web.",
  },
  {
    icon: Zap,
    title: "Entrega ágil",
    description:
      "Processos eficientes que permitem lançar o seu projeto rapidamente, sem comprometer a qualidade.",
  },
];

export function About() {
  return (
    <section className="py-24 sm:py-28">
      <Container>
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          >
            <SectionHeading
              eyebrow="Quem somos"
              title="Uma equipa dedicada a construir o digital de Angola."
            />
            <p className="mt-6 text-base leading-relaxed text-ink-500 dark:text-ink-400">
              A NGOLA CODE nasceu para responder a uma necessidade clara:
              empresas angolanas precisam de parceiros tecnológicos que
              entendam o mercado local e entreguem qualidade internacional.
              Combinamos design cuidado com engenharia de software sólida
              para criar produtos digitais que funcionam — hoje e à medida
              que o seu negócio cresce.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-500 dark:text-ink-400">
              Trabalhamos com empresas de diversos setores, da banca ao
              retalho, passando pela educação e logística, sempre com o
              mesmo compromisso: entregar software rápido, seguro e fácil
              de manter.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-5">
            {pillars.map((pillar, index) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="surface flex gap-4 rounded-2xl p-6 shadow-soft dark:shadow-soft-dark"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-950/40 dark:text-brand-400">
                  <pillar.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-ink-950 dark:text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-500 dark:text-ink-400">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
