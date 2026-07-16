import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { Container } from "@/components/ui/container";
import { navLinks, services } from "@/lib/data";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink-200 bg-ink-50/60 dark:border-ink-800 dark:bg-ink-900/40">
      <Container className="py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-500 dark:text-ink-400">
              Desenvolvemos websites, lojas virtuais e sistemas web que
              ajudam empresas angolanas a crescer no digital.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-ink-950 dark:text-white">
              Navegação
            </h3>
            <ul className="mt-4 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ink-500 transition-colors hover:text-brand-600 dark:text-ink-400 dark:hover:text-brand-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-ink-950 dark:text-white">
              Serviços
            </h3>
            <ul className="mt-4 space-y-3">
              {services.slice(0, 5).map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/servicos#${service.slug}`}
                    className="text-sm text-ink-500 transition-colors hover:text-brand-600 dark:text-ink-400 dark:hover:text-brand-400"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-ink-950 dark:text-white">
              Contacto
            </h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start gap-2.5 text-sm text-ink-500 dark:text-ink-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
                Luanda, Angola
              </li>
              <li className="flex items-start gap-2.5 text-sm text-ink-500 dark:text-ink-400">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
                <a
                  href="mailto:contacto@ngolacode.ao"
                  className="hover:text-brand-600 dark:hover:text-brand-400"
                >
                  contacto@ngolacode.ao
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-ink-500 dark:text-ink-400">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
                <a
                  href="tel:+244900000000"
                  className="hover:text-brand-600 dark:hover:text-brand-400"
                >
                  +244 900 000 000
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-ink-200 pt-8 text-sm text-ink-400 dark:border-ink-800 sm:flex-row">
          <p>© {year} NGOLA CODE. Todos os direitos reservados.</p>
          <p>Desenvolvido com Next.js &amp; Tailwind CSS.</p>
        </div>
      </Container>
    </footer>
  );
}
