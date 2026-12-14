import { randomUUID, timingSafeEqual } from "node:crypto";
import { UniqueConstraintError } from "sequelize";
import { getDatabase } from "@/src/server/config/db";
import { AdminUser } from "@/src/server/models/user.model";
import { hashPassword } from "@/src/server/utils/password";

type RegistrationPayload = {
  name?: unknown;
  email?: unknown;
  password?: unknown;
};

function isRecord(value: unknown): value is RegistrationPayload {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isValidEmail(email: string) {
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function hasValidRegistrationKey(providedKey: string | null) {
  const configuredKey = process.env.ADMIN_REGISTRATION_KEY;
  if (!configuredKey || Buffer.byteLength(configuredKey, "utf8") < 32) {
    return null;
  }
  if (!providedKey) return false;

  const expected = Buffer.from(configuredKey, "utf8");
  const provided = Buffer.from(providedKey, "utf8");
  return (
    expected.length === provided.length && timingSafeEqual(expected, provided)
  );
}

export async function POST(request: Request) {
  const registrationKey = hasValidRegistrationKey(
    request.headers.get("x-admin-registration-key")
  );
  if (registrationKey === null) {
    return Response.json(
      { success: false, message: "Admin registration is not configured." },
      { status: 503 }
    );
  }
  if (!registrationKey) {
    return Response.json(
      { success: false, message: "Invalid admin registration key." },
      { status: 403 }
    );
  }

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
      { success: false, message: "Please submit valid registration details." },
      { status: 400 }
    );
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email =
    typeof payload.email === "string" ? payload.email.trim().toLowerCase() : "";
  const password = typeof payload.password === "string" ? payload.password : "";

  if (
    name.length < 2 ||
    name.length > 100 ||
    !isValidEmail(email) ||
    password.length === 0 ||
    password.length > 128
  ) {
    return Response.json(
      {
        success: false,
        message:
          "Provide a name (2-100 characters), valid email, and a password of up to 128 characters.",
      },
      { status: 400 }
    );
  }

  try {
    await getDatabase();
    const existingUser = await AdminUser.findOne({ where: { email } });
    if (existingUser) {
      return Response.json(
        { success: false, message: "An admin with this email already exists." },
        { status: 409 }
      );
    }

    const passwordHash = await hashPassword(password);
    const user = await AdminUser.create({
      id: randomUUID(),
      name,
      email,
      passwordHash,
      role: "admin",
    });

    return Response.json(
      {
        success: true,
        message: "Admin account created.",
        admin: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof UniqueConstraintError) {
      return Response.json(
        { success: false, message: "An admin with this email already exists." },
        { status: 409 }
      );
    }
    console.error("Unable to register admin account", error);
    return Response.json(
      { success: false, message: "Unable to create the admin account." },
      { status: 500 }
    );
  }
}
