import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ImageOff, Pencil, Plus } from "lucide-react";
import { getProjects } from "@/lib/queries/projects";
import { DeleteProjectButton } from "@/components/admin/delete-project-button";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Projetos" };
export const revalidate = 0;

export default async function AdminProjectsPage() {
  const projects = await getProjects();

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold text-ink-950 dark:text-white">
            Projetos
          </h1>
          <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">
            {projects.length} projeto{projects.length !== 1 && "s"} publicado
            {projects.length !== 1 && "s"} no portefólio.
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

      <div className="surface mt-8 overflow-hidden rounded-2xl shadow-soft dark:shadow-soft-dark">
        {projects.length === 0 ? (
          <p className="p-8 text-center text-sm text-ink-500 dark:text-ink-400">
            Ainda não criou nenhum projeto.{" "}
            <Link
              href="/admin/dashboard/projetos/novo"
              className="font-medium text-brand-600 hover:underline dark:text-brand-400"
            >
              Criar o primeiro projeto
            </Link>
            .
          </p>
        ) : (
          <ul className="divide-y divide-ink-200 dark:divide-ink-800">
            {projects.map((project) => (
              <li
                key={project.id}
                className="flex items-center gap-4 p-4 sm:p-5"
              >
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-ink-100 dark:bg-ink-800">
                  {project.image_url ? (
                    <Image
                      src={project.image_url}
                      alt={project.name}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-ink-300 dark:text-ink-700">
                      <ImageOff className="h-5 w-5" />
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-ink-950 dark:text-white">
                    {project.name}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-ink-500 dark:text-ink-400">
                    /{project.slug} · adicionado em {formatDate(project.created_at)}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  <Link
                    href={`/admin/dashboard/projetos/${project.id}`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-ink-400 transition-colors hover:bg-brand-50 hover:text-brand-600 dark:text-ink-500 dark:hover:bg-brand-950/30 dark:hover:text-brand-400"
                    aria-label={`Editar ${project.name}`}
                  >
                    <Pencil className="h-4 w-4" />
                  </Link>
                  <DeleteProjectButton id={project.id} name={project.name} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
