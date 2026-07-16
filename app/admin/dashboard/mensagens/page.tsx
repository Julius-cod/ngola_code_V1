import type { Metadata } from "next";
import { Mail, MailOpen } from "lucide-react";
import { getMessages } from "@/lib/queries/messages";
import { MessageActions } from "@/components/admin/message-actions";
import { formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Mensagens" };
export const revalidate = 0;

export default async function AdminMessagesPage() {
  const messages = await getMessages();

  return (
    <div>
      <h1 className="text-2xl font-semibold text-ink-950 dark:text-white">
        Mensagens de contacto
      </h1>
      <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">
        {messages.length} mensagem{messages.length !== 1 && "s"} recebida
        {messages.length !== 1 && "s"} através do formulário de contacto.
      </p>

      <div className="surface mt-8 overflow-hidden rounded-2xl shadow-soft dark:shadow-soft-dark">
        {messages.length === 0 ? (
          <p className="p-8 text-center text-sm text-ink-500 dark:text-ink-400">
            Ainda não recebeu nenhuma mensagem.
          </p>
        ) : (
          <ul className="divide-y divide-ink-200 dark:divide-ink-800">
            {messages.map((message) => (
              <li
                key={message.id}
                className={cn(
                  "flex items-start gap-4 p-4 sm:p-5",
                  !message.is_read && "bg-brand-50/40 dark:bg-brand-950/10"
                )}
              >
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-950/40 dark:text-brand-400">
                  {message.is_read ? (
                    <MailOpen className="h-4 w-4" />
                  ) : (
                    <Mail className="h-4 w-4" />
                  )}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <p className="text-sm font-semibold text-ink-950 dark:text-white">
                      {message.name}
                    </p>
                    <a
                      href={`mailto:${message.email}`}
                      className="text-xs text-brand-600 hover:underline dark:text-brand-400"
                    >
                      {message.email}
                    </a>
                    {message.phone && (
                      <span className="text-xs text-ink-400 dark:text-ink-500">
                        {message.phone}
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                    {message.message}
                  </p>
                  <p className="mt-2 text-xs text-ink-400 dark:text-ink-500">
                    {formatDate(message.created_at)}
                  </p>
                </div>

                <MessageActions id={message.id} isRead={message.is_read} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
