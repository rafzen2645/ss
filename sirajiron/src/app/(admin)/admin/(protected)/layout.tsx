import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { getSession } from "@/server/auth/session";
import AdminShell from "@/components/admin/admin-shell";

type Props = {
  children: ReactNode;
};

export default async function AdminProtectedLayout({ children }: Props) {
  const session = await getSession();

  if (!session) {
    redirect("/admin/login");
  }

  return <AdminShell user={session.user}>{children}</AdminShell>;
}
