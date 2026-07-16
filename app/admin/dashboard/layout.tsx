import Link from "next/link";
import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { AdminSidebar } from "@/components/admin/sidebar";
import { SignOutButton } from "@/components/admin/sign-out-button";
import { Logo } from "@/components/ui/logo";
import { ThemeToggle } from "@/components/theme-toggle";

export const metadata: Metadata = {
  title: {
    default: "Painel Administrativo",
    template: "%s | Painel · NGOLA CODE",
  },
  robots: { index: false, follow: false },
};

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="min-h-screen bg-ink-50/50 dark:bg-ink-950">
      <div className="mx-auto grid min-h-screen max-w-8xl grid-cols-1 lg:grid-cols-[260px_1fr]">
        <aside className="hidden border-r border-ink-200 bg-white px-5 py-6 dark:border-ink-800 dark:bg-ink-900 lg:flex lg:flex-col">
          <Logo />
          <div className="mt-8 flex-1">
            <AdminSidebar />
          </div>
          <Link
            href="/"
            className="text-xs text-ink-400 transition-colors hover:text-brand-600 dark:text-ink-500 dark:hover:text-brand-400"
          >
            ← Voltar ao site
          </Link>
        </aside>

        <div className="flex flex-col">
          <header className="flex items-center justify-between border-b border-ink-200 bg-white px-6 py-4 dark:border-ink-800 dark:bg-ink-900 lg:hidden">
            <Logo />
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <SignOutButton />
            </div>
          </header>

          <header className="hidden items-center justify-between border-b border-ink-200 bg-white px-8 py-4 dark:border-ink-800 dark:bg-ink-900 lg:flex">
            <p className="text-sm text-ink-500 dark:text-ink-400">
              Sessão iniciada como{" "}
              <span className="font-medium text-ink-900 dark:text-white">
                {user?.email}
              </span>
            </p>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <SignOutButton />
            </div>
          </header>

          <main className="flex-1 px-5 py-8 sm:px-8">{children}</main>

          <nav className="sticky bottom-0 flex items-center justify-around border-t border-ink-200 bg-white px-4 py-2 dark:border-ink-800 dark:bg-ink-900 lg:hidden">
            <AdminSidebar orientation="horizontal" />
          </nav>
        </div>
      </div>
    </div>
  );
}
