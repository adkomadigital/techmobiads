import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { io } from "next/cache";
import { verifyAdminJwt } from "@/src/server/utils/jwt";

export async function requireAdminSession() {
  await io();
  const token = (await cookies()).get("admin_session")?.value;
  if (!token) redirect("/login");

  try {
    await verifyAdminJwt(token);
  } catch {
    redirect("/login");
  }
}
