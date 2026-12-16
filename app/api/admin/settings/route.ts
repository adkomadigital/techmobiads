import type { NextRequest } from "next/server";
import {
  getUncachedSiteSettings,
  saveSiteSettings,
  toPublicSiteSettings,
  type SiteSettings,
} from "@/src/server/config/site-settings";
import { verifyAdminJwt } from "@/src/server/utils/jwt";

type SettingsPayload = Record<string, unknown>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const settingTextLimits: Record<string, number> = {
  siteName: 100,
  siteUrl: 2048,
  contactEmail: 254,
  contactPhone: 50,
  contactAddress: 300,
  socialFacebook: 2048,
  socialInstagram: 2048,
  socialX: 2048,
  socialLinkedIn: 2048,
  socialYouTube: 2048,
  metaTitle: 200,
  metaDescription: 320,
  metaKeywords: 500,
  customCode: 20000,
  smtpHost: 255,
  smtpPort: 5,
  smtpUser: 254,
  smtpPassword: 512,
  smtpFromName: 100,
  smtpFromEmail: 254,
  smtpTo: 254,
};

async function isAuthorized(request: NextRequest) {
  const token = request.cookies.get("admin_session")?.value;
  if (!token) return false;

  try {
    await verifyAdminJwt(token);
    return true;
  } catch {
    return false;
  }
}

function isRecord(value: unknown): value is SettingsPayload {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function validateSettings(value: unknown):
  | { settings: Omit<SiteSettings, "smtpPassword"> & { smtpPassword: string } }
  | { error: string } {
  if (!isRecord(value)) return { error: "Submit settings as a JSON object." };

  const normalized: Record<string, string> = {};
  for (const [field, maxLength] of Object.entries(settingTextLimits)) {
    const raw = value[field];
    if (typeof raw !== "string" || raw.length > maxLength) {
      return { error: `Invalid value for ${field}.` };
    }
    normalized[field] = field === "smtpPassword" ? raw : raw.trim();
  }

  if (!normalized.siteName || !normalized.metaTitle) {
    return { error: "Site name and meta title are required." };
  }

  const emailFields = ["contactEmail", "smtpFromEmail", "smtpTo"];
  for (const field of emailFields) {
    if (normalized[field] && !emailPattern.test(normalized[field])) {
      return { error: `Enter a valid email address for ${field}.` };
    }
  }

  const urlFields = [
    "siteUrl",
    "socialFacebook",
    "socialInstagram",
    "socialX",
    "socialLinkedIn",
    "socialYouTube",
  ];
  for (const field of urlFields) {
    const url = normalized[field];
    if (!url) continue;

    try {
      if (!["http:", "https:"].includes(new URL(url).protocol)) {
        return { error: `Use an HTTP or HTTPS URL for ${field}.` };
      }
    } catch {
      return { error: `Enter a valid URL for ${field}.` };
    }
  }

  if (!/^\d{1,5}$/.test(normalized.smtpPort)) {
    return { error: "SMTP port must be a number from 1 to 65535." };
  }
  const smtpPort = Number(normalized.smtpPort);
  if (smtpPort < 1 || smtpPort > 65535) {
    return { error: "SMTP port must be a number from 1 to 65535." };
  }

  if (value.smtpSecure !== true && value.smtpSecure !== false) {
    return { error: "Choose whether the SMTP connection is secure." };
  }
  if (
    value.customCodePlacement !== "head" &&
    value.customCodePlacement !== "body"
  ) {
    return { error: "Choose a valid custom code placement." };
  }
  return {
    settings: {
      siteName: normalized.siteName,
      siteUrl: normalized.siteUrl,
      contactEmail: normalized.contactEmail,
      contactPhone: normalized.contactPhone,
      contactAddress: normalized.contactAddress,
      socialFacebook: normalized.socialFacebook,
      socialInstagram: normalized.socialInstagram,
      socialX: normalized.socialX,
      socialLinkedIn: normalized.socialLinkedIn,
      socialYouTube: normalized.socialYouTube,
      metaTitle: normalized.metaTitle,
      metaDescription: normalized.metaDescription,
      metaKeywords: normalized.metaKeywords,
      customCode: normalized.customCode,
      customCodePlacement: value.customCodePlacement,
      smtpHost: normalized.smtpHost,
      smtpPort: String(smtpPort),
      smtpSecure: value.smtpSecure,
      smtpUser: normalized.smtpUser,
      smtpPassword: normalized.smtpPassword,
      smtpFromName: normalized.smtpFromName,
      smtpFromEmail: normalized.smtpFromEmail,
      smtpTo: normalized.smtpTo,
    },
  };
}

function responseSettings(settings: SiteSettings) {
  return {
    settings: toPublicSiteSettings(settings),
    smtpPasswordConfigured: settings.smtpPassword.length > 0,
  };
}

export async function GET(request: NextRequest) {
  if (!(await isAuthorized(request))) {
    return Response.json(
      { success: false, message: "Admin authentication required." },
      { status: 401 }
    );
  }

  try {
    return Response.json(responseSettings(await getUncachedSiteSettings()));
  } catch (error) {
    console.error("Unable to load site settings", error);
    return Response.json(
      { success: false, message: "Unable to load site settings." },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  if (!(await isAuthorized(request))) {
    return Response.json(
      { success: false, message: "Admin authentication required." },
      { status: 401 }
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json(
      { success: false, message: "Submit valid JSON settings." },
      { status: 400 }
    );
  }

  const validated = validateSettings(payload);
  if ("error" in validated) {
    return Response.json(
      { success: false, message: validated.error },
      { status: 400 }
    );
  }

  try {
    const currentSettings = await getUncachedSiteSettings();
    const settings = {
      ...validated.settings,
      smtpPassword:
        validated.settings.smtpPassword || currentSettings.smtpPassword,
    };
    await saveSiteSettings(settings);
    return Response.json({
      success: true,
      message: "Settings saved.",
      ...responseSettings(settings),
    });
  } catch (error) {
    console.error("Unable to save site settings", error);
    return Response.json(
      { success: false, message: "Unable to save site settings." },
      { status: 500 }
    );
  }
}
