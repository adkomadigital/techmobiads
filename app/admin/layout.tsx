import type { ReactNode } from "react";
import { Suspense } from "react";
import AdminShell from "@/app/admin/AdminShell";
import { requireAdminSession } from "@/src/server/utils/admin-session";

export const instant = false;

async function AuthenticatedAdmin({
  children,
}: {
  children: ReactNode;
}) {
  await requireAdminSession();
  return <AdminShell>{children}</AdminShell>;
}

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={null}>
      <AuthenticatedAdmin>{children}</AuthenticatedAdmin>
    </Suspense>
  );
}
