"use client";

import { useTransition } from "react";
import { Loader2, Trash2 } from "lucide-react";
import { deleteProject } from "@/app/admin/dashboard/projetos/actions";

export function DeleteProjectButton({
  id,
  name,
}: {
  id: string;
  name: string;
}) {
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    const confirmed = window.confirm(
      `Tem a certeza que quer eliminar o projeto "${name}"? Esta ação não pode ser desfeita.`
    );
    if (!confirmed) return;

    startTransition(async () => {
      try {
        await deleteProject(id);
      } catch (error) {
        window.alert(
          error instanceof Error ? error.message : "Erro ao eliminar projeto."
        );
      }
    });
  }

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={isPending}
      className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-ink-400 transition-colors hover:bg-red-50 hover:text-red-600 disabled:opacity-50 dark:text-ink-500 dark:hover:bg-red-950/30 dark:hover:text-red-400"
      aria-label={`Eliminar ${name}`}
    >
      {isPending ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <Trash2 className="h-4 w-4" />
      )}
    </button>
  );
}
