import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyAdminJwt } from "@/src/server/utils/jwt";

export async function requireAdminSession() {
  const token = (await cookies()).get("admin_session")?.value;
  if (!token) redirect("/login");

  try {
    await verifyAdminJwt(token);
  } catch {
    redirect("/login");
  }
}
