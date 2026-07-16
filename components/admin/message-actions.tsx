"use client";

import { useTransition } from "react";
import { Loader2, Mail, MailOpen, Trash2 } from "lucide-react";
import {
  deleteMessage,
  markMessageAsRead,
} from "@/app/admin/dashboard/mensagens/actions";

export function MessageActions({
  id,
  isRead,
}: {
  id: string;
  isRead: boolean;
}) {
  const [isPending, startTransition] = useTransition();

  function handleToggleRead() {
    startTransition(async () => {
      await markMessageAsRead(id, !isRead);
    });
  }

  function handleDelete() {
    const confirmed = window.confirm(
      "Tem a certeza que quer eliminar esta mensagem?"
    );
    if (!confirmed) return;

    startTransition(async () => {
      await deleteMessage(id);
    });
  }

  return (
    <div className="flex shrink-0 items-center gap-1">
      <button
        type="button"
        onClick={handleToggleRead}
        disabled={isPending}
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-ink-400 transition-colors hover:bg-brand-50 hover:text-brand-600 disabled:opacity-50 dark:text-ink-500 dark:hover:bg-brand-950/30 dark:hover:text-brand-400"
        aria-label={isRead ? "Marcar como não lida" : "Marcar como lida"}
        title={isRead ? "Marcar como não lida" : "Marcar como lida"}
      >
        {isPending ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : isRead ? (
          <MailOpen className="h-4 w-4" />
        ) : (
          <Mail className="h-4 w-4" />
        )}
      </button>
      <button
        type="button"
        onClick={handleDelete}
        disabled={isPending}
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-ink-400 transition-colors hover:bg-red-50 hover:text-red-600 disabled:opacity-50 dark:text-ink-500 dark:hover:bg-red-950/30 dark:hover:text-red-400"
        aria-label="Eliminar mensagem"
        title="Eliminar mensagem"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  );
}
