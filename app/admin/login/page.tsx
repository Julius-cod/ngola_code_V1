import type { Metadata } from "next";
import { Logo } from "@/components/ui/logo";
import { LoginForm } from "@/components/admin/login-form";
import { WeavePattern } from "@/components/ui/weave-pattern";

export const metadata: Metadata = {
  title: "Login do Administrador",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage({
  searchParams,
}: {
  searchParams: { next?: string };
}) {
  const redirectTo = searchParams.next || "/admin/dashboard";

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-ink-50/60 px-6 py-16 dark:bg-ink-950">
      <div className="absolute inset-0 bg-grid-light bg-grid dark:bg-grid-dark [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />
      <WeavePattern className="text-brand-600/[0.05] dark:text-brand-400/[0.05]" />

      <div className="surface relative w-full max-w-sm rounded-2xl p-8 shadow-soft dark:shadow-soft-dark">
        <div className="flex justify-center">
          <Logo />
        </div>
        <h1 className="mt-6 text-center text-xl font-semibold text-ink-950 dark:text-white">
          Painel Administrativo
        </h1>
        <p className="mt-1.5 text-center text-sm text-ink-500 dark:text-ink-400">
          Acesso restrito à equipa NGOLA CODE.
        </p>

        <div className="mt-7">
          <LoginForm redirectTo={redirectTo} />
        </div>
      </div>
    </div>
  );
}
