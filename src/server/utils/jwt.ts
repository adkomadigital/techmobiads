import { jwtVerify, SignJWT } from "jose";

const JWT_ISSUER = "techmobiads";
const JWT_AUDIENCE = "techmobiads-admin";
const JWT_LIFETIME = "1h";

function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret || Buffer.byteLength(secret, "utf8") < 32) {
    throw new Error("JWT_SECRET must be configured with at least 32 bytes");
  }
  return new TextEncoder().encode(secret);
}

export async function createAdminJwt(user: {
  id: string;
  email: string;
}) {
  return new SignJWT({ email: user.email, role: "admin" })
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setSubject(user.id)
    .setIssuer(JWT_ISSUER)
    .setAudience(JWT_AUDIENCE)
    .setIssuedAt()
    .setExpirationTime(JWT_LIFETIME)
    .sign(getJwtSecret());
}

export async function verifyAdminJwt(token: string) {
  const { payload } = await jwtVerify(token, getJwtSecret(), {
    algorithms: ["HS256"],
    issuer: JWT_ISSUER,
    audience: JWT_AUDIENCE,
  });

  if (
    payload.role !== "admin" ||
    typeof payload.sub !== "string" ||
    typeof payload.email !== "string"
  ) {
    throw new Error("Invalid admin session token");
  }

  return payload;
}