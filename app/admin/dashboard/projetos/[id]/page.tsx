import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ProjectForm } from "@/components/admin/project-form";
import { updateProject } from "@/app/admin/dashboard/projetos/actions";
import { getProjectById } from "@/lib/queries/projects";

export const metadata: Metadata = { title: "Editar Projeto" };
export const revalidate = 0;

interface EditProjectPageProps {
  params: { id: string };
}

export default async function EditProjectPage({ params }: EditProjectPageProps) {
  const project = await getProjectById(params.id);

  if (!project) {
    notFound();
  }

  const boundUpdateProject = updateProject.bind(null, project.id);

  return (
    <div className="mx-auto max-w-2xl">
      <Link
        href="/admin/dashboard/projetos"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-500 transition-colors hover:text-brand-600 dark:text-ink-400 dark:hover:text-brand-400"
      >
        <ArrowLeft className="h-4 w-4" />
        Voltar aos projetos
      </Link>

      <h1 className="mt-4 text-2xl font-semibold text-ink-950 dark:text-white">
        Editar projeto
      </h1>
      <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">
        Atualize os dados de <strong>{project.name}</strong>.
      </p>

      <div className="surface mt-8 rounded-2xl p-6 shadow-soft dark:shadow-soft-dark sm:p-8">
        <ProjectForm
          action={boundUpdateProject}
          project={project}
          submitLabel="Guardar alterações"
        />
      </div>
    </div>
  );
}
