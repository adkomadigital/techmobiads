import { NextResponse } from "next/server";
import { getDatabase } from "@/src/server/config/db";
import { AdminUser } from "@/src/server/models/user.model";
import { createAdminJwt } from "@/src/server/utils/jwt";
import { verifyPassword } from "@/src/server/utils/password";

const SESSION_COOKIE = "admin_session";
const SESSION_MAX_AGE = 60 * 60;

type LoginPayload = {
  email?: unknown;
  password?: unknown;
};

function isRecord(value: unknown): value is LoginPayload {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isValidEmail(email: string) {
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json(
      { success: false, message: "Please submit valid JSON." },
      { status: 400 }
    );
  }

  if (!isRecord(payload)) {
    return Response.json(
      { success: false, message: "Please submit your email and password." },
      { status: 400 }
    );
  }

  const email =
    typeof payload.email === "string" ? payload.email.trim().toLowerCase() : "";
  const password = typeof payload.password === "string" ? payload.password : "";
  if (!isValidEmail(email) || password.length === 0 || password.length > 128) {
    return Response.json(
      { success: false, message: "Please enter a valid email and password." },
      { status: 400 }
    );
  }

  try {
    await getDatabase();
    const user = await AdminUser.findOne({ where: { email, role: "admin" } });
    const passwordMatches = user
      ? await verifyPassword(password, user.passwordHash)
      : false;

    if (!user || !passwordMatches) {
      return Response.json(
        { success: false, message: "Invalid email or password." },
        { status: 401 }
      );
    }

    const token = await createAdminJwt({ id: user.id, email: user.email });
    const response = NextResponse.json(
      {
        success: true,
        message: "Login successful.",
        admin: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      },
      { status: 200 }
    );
    response.cookies.set(SESSION_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: SESSION_MAX_AGE,
    });
    return response;
  } catch (error) {
    console.error("Unable to log in admin account", error);
    return Response.json(
      { success: false, message: "Unable to log in right now." },
      { status: 500 }
    );
  }
}
