import type { Metadata } from "next";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { ContactForm } from "@/components/contact/contact-form";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Fale com a NGOLA CODE e receba uma proposta personalizada para o seu projeto digital.",
};

const contactInfo = [
  {
    icon: MapPin,
    label: "Localização",
    value: "Luanda, Angola",
  },
  {
    icon: Mail,
    label: "Email",
    value: "contacto@ngolacode.ao",
    href: "mailto:contacto@ngolacode.ao",
  },
  {
    icon: Phone,
    label: "Telefone",
    value: "+244 900 000 000",
    href: "tel:+244900000000",
  },
  {
    icon: Clock,
    label: "Horário",
    value: "Segunda a Sexta, 08h–17h",
  },
];

export default function ContactoPage() {
  return (
    <>
      <PageHero
        eyebrow="Contacto"
        title="Vamos construir o seu projeto."
        description="Preencha o formulário com os detalhes da sua ideia e a nossa equipa entrará em contacto em até 24 horas úteis."
      />

      <section className="pb-24 sm:pb-28">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="space-y-4">
              {contactInfo.map((item) => (
                <div
                  key={item.label}
                  className="surface flex items-start gap-4 rounded-2xl p-5 shadow-soft dark:shadow-soft-dark"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-950/40 dark:text-brand-400">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-ink-400 dark:text-ink-500">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="mt-0.5 block text-sm font-medium text-ink-900 hover:text-brand-600 dark:text-white dark:hover:text-brand-400"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="mt-0.5 text-sm font-medium text-ink-900 dark:text-white">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="surface rounded-2xl p-6 shadow-soft dark:shadow-soft-dark sm:p-8">
              <h2 className="text-lg font-semibold text-ink-950 dark:text-white">
                Envie-nos uma mensagem
              </h2>
              <p className="mt-1.5 text-sm text-ink-500 dark:text-ink-400">
                Responderemos assim que possível.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
