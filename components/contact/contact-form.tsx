"use client";

import { useEffect, useRef } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2, Send, TriangleAlert } from "lucide-react";
import { cn } from "@/lib/utils";
import { submitContactForm, type ContactFormState } from "@/app/contacto/actions";

const initialState: ContactFormState = { status: "idle" };

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-6 text-sm font-medium text-white shadow-glow transition-all duration-200 hover:bg-brand-700 disabled:opacity-60 dark:bg-brand-500 dark:text-ink-950 dark:hover:bg-brand-400 sm:w-auto"
    >
      {pending ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          A enviar...
        </>
      ) : (
        <>
          Enviar mensagem
          <Send className="h-4 w-4" />
        </>
      )}
    </button>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">{message}</p>;
}

const inputStyles =
  "w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 transition-colors focus:border-brand-500 dark:border-ink-800 dark:bg-ink-900 dark:text-white dark:placeholder:text-ink-500";

export function ContactForm() {
  const [state, formAction] = useFormState(submitContactForm, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
    }
  }, [state.status]);

  return (
    <form ref={formRef} action={formAction} className="space-y-5" noValidate>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="mb-1.5 block text-sm font-medium text-ink-700 dark:text-ink-300"
          >
            Nome
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="O seu nome"
            className={cn(
              inputStyles,
              state.fieldErrors?.name &&
                "border-red-400 focus:border-red-500 dark:border-red-500"
            )}
          />
          <FieldError message={state.fieldErrors?.name} />
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-sm font-medium text-ink-700 dark:text-ink-300"
          >
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="voce@email.com"
            className={cn(
              inputStyles,
              state.fieldErrors?.email &&
                "border-red-400 focus:border-red-500 dark:border-red-500"
            )}
          />
          <FieldError message={state.fieldErrors?.email} />
        </div>
      </div>

      <div>
        <label
          htmlFor="phone"
          className="mb-1.5 block text-sm font-medium text-ink-700 dark:text-ink-300"
        >
          Telefone <span className="text-ink-400">(opcional)</span>
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="+244 900 000 000"
          className={inputStyles}
        />
      </div>

      <div>
        <label
          htmlFor="message"
          className="mb-1.5 block text-sm font-medium text-ink-700 dark:text-ink-300"
        >
          Mensagem
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Conte-nos sobre o seu projeto..."
          className={cn(
            inputStyles,
            "resize-none",
            state.fieldErrors?.message &&
              "border-red-400 focus:border-red-500 dark:border-red-500"
          )}
        />
        <FieldError message={state.fieldErrors?.message} />
      </div>

      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <SubmitButton />

        {state.status !== "idle" && state.message && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn(
              "flex items-center gap-2 text-sm",
              state.status === "success"
                ? "text-emerald-600 dark:text-emerald-400"
                : "text-red-600 dark:text-red-400"
            )}
          >
            {state.status === "success" ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            ) : (
              <TriangleAlert className="h-4 w-4 shrink-0" />
            )}
            {state.message}
          </motion.p>
        )}
      </div>
    </form>
  );
}
