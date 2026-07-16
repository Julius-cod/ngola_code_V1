"use client";

import { LogOut } from "lucide-react";
import { signOut } from "@/app/admin/actions";

export function SignOutButton() {
  return (
    <form action={signOut}>
      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-full border border-ink-200 px-4 py-2 text-sm font-medium text-ink-600 transition-colors hover:border-red-300 hover:text-red-600 dark:border-ink-800 dark:text-ink-300 dark:hover:border-red-500/50 dark:hover:text-red-400"
      >
        <LogOut className="h-4 w-4" />
        Sair
      </button>
    </form>
  );
}
