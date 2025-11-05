"use client";

import type { ComponentType, ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { LayoutDashboard, FileText, Image, Globe2, Users, Settings, Languages, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";

type NavLink = {
  label: string;
  icon: ComponentType<{ className?: string }>;
  href: string;
};

const links: NavLink[] = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/admin" },
  { label: "Pages", icon: FileText, href: "/admin/pages" },
  { label: "Media", icon: Image, href: "/admin/media" },
  { label: "Galleries", icon: Globe2, href: "/admin/galleries" },
  { label: "Forms", icon: FileText, href: "/admin/forms" },
  { label: "Users", icon: Users, href: "/admin/users" },
  { label: "Translations", icon: Languages, href: "/admin/translations" },
  { label: "Settings", icon: Settings, href: "/admin/settings" },
];

type Props = {
  user: {
    id: string;
    name?: string | null;
    email?: string | null;
  };
  children: ReactNode;
};

export default function AdminShell({ user, children }: Props) {
  const pathname = usePathname();

  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[260px_1fr]">
      <aside className="hidden min-h-screen flex-col justify-between border-r border-slate-800 bg-slate-950/90 p-6 lg:flex">
        <div className="space-y-6">
          <div>
            <Link href="/admin" className="text-xl font-semibold text-white">
              Siraj Admin
            </Link>
            <p className="mt-1 text-xs text-slate-400">
              Content & operations control center
            </p>
          </div>
          <nav className="space-y-1">
            {links.map((link) => {
              const Icon = link.icon;
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition",
                    active
                      ? "bg-primary/20 text-primary"
                      : "text-slate-300 hover:bg-slate-800 hover:text-white",
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="space-y-2">
          <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3 text-xs text-slate-300">
            <div className="font-semibold text-slate-100">{user.name ?? user.email}</div>
            <div>{user.email}</div>
          </div>
          <button
            type="button"
            onClick={() => signOut({ callbackUrl: "/admin/login" })}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-800 px-3 py-2 text-sm font-semibold text-slate-200 transition hover:border-primary hover:text-primary"
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
        </div>
      </aside>
      <main className="min-h-screen bg-slate-900 p-6 text-slate-100">
        <div className="lg:hidden mb-4 rounded-xl border border-slate-800 bg-slate-950/80 p-4 text-sm">
          Logged in as <span className="font-semibold">{user.email}</span>
        </div>
        {children}
      </main>
    </div>
  );
}
