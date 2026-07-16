"use client";

import { useFormState, useFormStatus } from "react-dom";
import { Loader2, LogIn, TriangleAlert } from "lucide-react";
import { signIn, type LoginState } from "@/app/admin/actions";

const initialState: LoginState = { status: "idle" };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-brand-600 text-sm font-medium text-white shadow-glow transition-colors hover:bg-brand-700 disabled:opacity-60 dark:bg-brand-500 dark:text-ink-950 dark:hover:bg-brand-400"
    >
      {pending ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          A entrar...
        </>
      ) : (
        <>
          Entrar
          <LogIn className="h-4 w-4" />
        </>
      )}
    </button>
  );
}

export function LoginForm({ redirectTo }: { redirectTo: string }) {
  const [state, formAction] = useFormState(signIn, initialState);

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="redirectTo" value={redirectTo} />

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
          required
          placeholder="admin@ngolacode.ao"
          className="w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 transition-colors focus:border-brand-500 dark:border-ink-800 dark:bg-ink-900 dark:text-white dark:placeholder:text-ink-500"
        />
      </div>

      <div>
        <label
          htmlFor="password"
          className="mb-1.5 block text-sm font-medium text-ink-700 dark:text-ink-300"
        >
          Palavra-passe
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          placeholder="••••••••"
          className="w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 transition-colors focus:border-brand-500 dark:border-ink-800 dark:bg-ink-900 dark:text-white dark:placeholder:text-ink-500"
        />
      </div>

      {state.status === "error" && state.message && (
        <p className="flex items-center gap-2 text-sm text-red-600 dark:text-red-400">
          <TriangleAlert className="h-4 w-4 shrink-0" />
          {state.message}
        </p>
      )}

      <SubmitButton />
    </form>
  );
}
