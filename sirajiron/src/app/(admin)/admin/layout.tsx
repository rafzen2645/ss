import type { ReactNode } from "react";
import AdminProviders from "@/components/admin/admin-providers";
import "@/app/globals.css";

type Props = {
  children: ReactNode;
};

export default function AdminRootLayout({ children }: Props) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <AdminProviders>{children}</AdminProviders>
    </div>
  );
}
