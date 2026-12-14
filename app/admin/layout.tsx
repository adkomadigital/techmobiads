import type { ReactNode } from "react";
import AdminShell from "@/app/admin/AdminShell";
import { requireAdminSession } from "@/src/server/utils/admin-session";

export const instant = false;

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  await requireAdminSession();
  return <AdminShell>{children}</AdminShell>;
}
