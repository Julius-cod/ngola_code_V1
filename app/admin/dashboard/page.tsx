import Link from "next/link";
import { FolderKanban, Mail, MailOpen, Plus } from "lucide-react";
import { getProjects } from "@/lib/queries/projects";
import { getMessagesStats } from "@/lib/queries/messages";

export const revalidate = 0;

export default async function AdminDashboardPage() {
  const [projects, messagesStats] = await Promise.all([
    getProjects(),
    getMessagesStats(),
  ]);

  const stats = [
    {
      label: "Projetos publicados",
      value: projects.length,
      icon: FolderKanban,
      href: "/admin/dashboard/projetos",
    },
    {
      label: "Mensagens recebidas",
      value: messagesStats.total,
      icon: Mail,
      href: "/admin/dashboard/mensagens",
    },
    {
      label: "Mensagens por ler",
      value: messagesStats.unread,
      icon: MailOpen,
      href: "/admin/dashboard/mensagens",
    },
  ];

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold text-ink-950 dark:text-white">
            Visão geral
          </h1>
          <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">
            Resumo da atividade do site NGOLA CODE.
          </p>
        </div>
        <Link
          href="/admin/dashboard/projetos/novo"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-brand-600 px-5 text-sm font-medium text-white shadow-glow transition-colors hover:bg-brand-700 dark:bg-brand-500 dark:text-ink-950 dark:hover:bg-brand-400"
        >
          <Plus className="h-4 w-4" />
          Novo projeto
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="surface flex items-center gap-4 rounded-2xl p-6 shadow-soft transition-transform hover:-translate-y-0.5 dark:shadow-soft-dark"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-950/40 dark:text-brand-400">
              <stat.icon className="h-5 w-5" />
            </span>
            <div>
              <p className="text-2xl font-semibold text-ink-950 dark:text-white">
                {stat.value}
              </p>
              <p className="text-sm text-ink-500 dark:text-ink-400">
                {stat.label}
              </p>
            </div>
          </Link>
        ))}
      </div>

      <div className="surface mt-8 rounded-2xl p-6 shadow-soft dark:shadow-soft-dark">
        <h2 className="text-sm font-semibold text-ink-950 dark:text-white">
          Projetos mais recentes
        </h2>
        {projects.length > 0 ? (
          <ul className="mt-4 divide-y divide-ink-200 dark:divide-ink-800">
            {projects.slice(0, 5).map((project) => (
              <li
                key={project.id}
                className="flex items-center justify-between gap-4 py-3"
              >
                <span className="text-sm font-medium text-ink-800 dark:text-ink-200">
                  {project.name}
                </span>
                <Link
                  href={`/admin/dashboard/projetos/${project.id}`}
                  className="text-sm font-medium text-brand-600 hover:underline dark:text-brand-400"
                >
                  Editar
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-sm text-ink-500 dark:text-ink-400">
            Ainda não criou nenhum projeto.
          </p>
        )}
      </div>
    </div>
  );
}
