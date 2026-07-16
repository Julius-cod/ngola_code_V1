import {
  Globe2,
  Rocket,
  ShoppingCart,
  Code2,
  LifeBuoy,
  type LucideIcon,
} from "lucide-react";
import type { Service, NavLink } from "@/types";

export const navLinks: NavLink[] = [
  { label: "Início", href: "/" },
  { label: "Serviços", href: "/servicos" },
  { label: "Projetos", href: "/projetos" },
  { label: "Contacto", href: "/contacto" },
];

export const services: Service[] = [
  {
    slug: "websites-institucionais",
    title: "Websites Institucionais",
    shortDescription:
      "Presença digital sólida para apresentar a sua empresa com credibilidade.",
    description:
      "Desenvolvemos websites institucionais rápidos, elegantes e fáceis de gerir, pensados para transmitir confiança e profissionalismo desde o primeiro segundo. Ideal para empresas que querem uma presença online à altura da sua marca.",
    icon: Globe2,
    features: [
      "Design personalizado à identidade da marca",
      "Otimização para motores de busca (SEO)",
      "Totalmente responsivo — desktop, tablet e mobile",
      "Painel de gestão de conteúdo simples",
      "Performance otimizada e carregamento rápido",
    ],
  },
  {
    slug: "landing-pages",
    title: "Landing Pages",
    shortDescription:
      "Páginas de alta conversão desenhadas para campanhas e lançamentos.",
    description:
      "Criamos landing pages focadas em conversão, com copywriting estratégico, estrutura otimizada e chamadas para ação claras — perfeitas para campanhas de marketing, lançamentos de produtos e captação de leads.",
    icon: Rocket,
    features: [
      "Foco total em taxa de conversão",
      "Integração com ferramentas de analytics",
      "A/B testing e otimização contínua",
      "Formulários e captação de leads",
      "Entrega rápida — em poucos dias",
    ],
  },
  {
    slug: "lojas-virtuais",
    title: "Lojas Virtuais",
    shortDescription:
      "E-commerce completo para vender online com segurança e escala.",
    description:
      "Construímos lojas virtuais robustas e escaláveis, com gestão de catálogo, carrinho de compras, pagamentos e envios integrados — tudo pensado para o seu negócio crescer sem limites.",
    icon: ShoppingCart,
    features: [
      "Catálogo de produtos ilimitado",
      "Integração com meios de pagamento locais",
      "Gestão de stock e pedidos",
      "Experiência de compra fluida e segura",
      "Painel administrativo intuitivo",
    ],
  },
  {
    slug: "sistemas-web",
    title: "Sistemas Web",
    shortDescription:
      "Plataformas e sistemas sob medida para processos internos.",
    description:
      "Desenvolvemos sistemas web personalizados — desde plataformas de gestão interna a portais de clientes — construídos com arquitetura sólida, segura e preparada para escalar com a sua empresa.",
    icon: Code2,
    features: [
      "Arquitetura escalável e segura",
      "Integrações com APIs e sistemas externos",
      "Painéis administrativos à medida",
      "Automação de processos internos",
      "Suporte técnico dedicado",
    ],
  },
  {
    slug: "manutencao-de-websites",
    title: "Manutenção de Websites",
    shortDescription:
      "Monitorização, atualizações e suporte contínuo para o seu site.",
    description:
      "Garantimos que o seu website se mantém seguro, atualizado e a funcionar sem falhas, com planos de manutenção contínua, monitorização proativa e suporte técnico sempre que precisar.",
    icon: LifeBuoy,
    features: [
      "Atualizações de segurança regulares",
      "Monitorização de disponibilidade 24/7",
      "Backups automáticos",
      "Correção rápida de problemas",
      "Relatórios periódicos de desempenho",
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export const iconsRegistry: Record<string, LucideIcon> = {
  Globe2,
  Rocket,
  ShoppingCart,
  Code2,
  LifeBuoy,
};
