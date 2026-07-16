import type { Metadata } from "next";
import { Check, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { CTA } from "@/components/sections/cta";
import { services } from "@/lib/data";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Serviços",
  description:
    "Websites institucionais, landing pages, lojas virtuais, sistemas web e manutenção — tudo o que precisa para crescer no digital.",
};

export default function ServicosPage() {
  return (
    <>
      <PageHero
        eyebrow="Serviços"
        title="Soluções digitais para cada fase do seu negócio."
        description="Da apresentação institucional à venda online, construímos o produto certo para o momento certo da sua empresa."
      />

      <section className="pb-24 sm:pb-28">
        <Container>
          <div className="flex flex-col divide-y divide-ink-200 dark:divide-ink-800">
            {services.map((service, index) => (
              <div
                key={service.slug}
                id={service.slug}
                className="grid scroll-mt-24 grid-cols-1 gap-10 py-14 first:pt-0 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16"
              >
                <div
                  className={cn(
                    "flex flex-col",
                    index % 2 === 1 && "lg:order-2"
                  )}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-950/40 dark:text-brand-400">
                    <service.icon className="h-6 w-6" />
                  </div>
                  <span className="mt-6 font-mono text-xs text-ink-400 dark:text-ink-500">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink-950 dark:text-white sm:text-3xl">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-ink-500 dark:text-ink-400">
                    {service.description}
                  </p>
                  <Button href="/contacto" variant="ghost" className="mt-6 w-fit">
                    Pedir orçamento para este serviço
                    <ArrowUpRight className="h-4 w-4" />
                  </Button>
                </div>

                <div
                  className={cn(
                    "surface rounded-2xl p-8 shadow-soft dark:shadow-soft-dark",
                    index % 2 === 1 && "lg:order-1"
                  )}
                >
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-ink-400 dark:text-ink-500">
                    O que está incluído
                  </h3>
                  <ul className="mt-5 space-y-4">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-600/10 text-brand-600 dark:bg-brand-400/10 dark:text-brand-400">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span className="text-sm leading-relaxed text-ink-700 dark:text-ink-300">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CTA />
    </>
  );
}
