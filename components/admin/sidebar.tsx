"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FolderKanban, LayoutDashboard, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/admin/dashboard", label: "Visão geral", icon: LayoutDashboard, exact: true },
  { href: "/admin/dashboard/projetos", label: "Projetos", icon: FolderKanban },
  { href: "/admin/dashboard/mensagens", label: "Mensagens", icon: Mail },
];

export function AdminSidebar({
  orientation = "vertical",
}: {
  orientation?: "vertical" | "horizontal";
}) {
  const pathname = usePathname();

  return (
    <nav
      className={cn(
        "flex gap-1",
        orientation === "vertical" ? "flex-col" : "w-full justify-around"
      )}
    >
      {links.map((link) => {
        const isActive = link.exact
          ? pathname === link.href
          : pathname.startsWith(link.href);

        return (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "flex items-center gap-2.5 rounded-xl text-sm font-medium transition-colors",
              orientation === "vertical"
                ? "px-3.5 py-2.5"
                : "flex-col gap-1 px-3 py-1.5 text-xs",
              isActive
                ? "bg-brand-600 text-white shadow-glow"
                : "text-ink-600 hover:bg-ink-100 dark:text-ink-300 dark:hover:bg-ink-800"
            )}
          >
            <link.icon className="h-4 w-4" />
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
