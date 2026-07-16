import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ProjectForm } from "@/components/admin/project-form";
import { createProject } from "@/app/admin/dashboard/projetos/actions";

export const metadata: Metadata = { title: "Novo Projeto" };

export default function NewProjectPage() {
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
        Novo projeto
      </h1>
      <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">
        Preencha os dados abaixo para publicar um novo projeto no portefólio.
      </p>

      <div className="surface mt-8 rounded-2xl p-6 shadow-soft dark:shadow-soft-dark sm:p-8">
        <ProjectForm action={createProject} submitLabel="Publicar projeto" />
      </div>
    </div>
  );
}
