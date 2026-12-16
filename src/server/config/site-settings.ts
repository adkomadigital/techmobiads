import {
  createCipheriv,
  createDecipheriv,
  hkdfSync,
  randomBytes,
} from "node:crypto";
import { cacheLife, cacheTag, revalidateTag } from "next/cache";
import { getDatabase } from "@/src/server/config/db";
import { SiteSetting } from "@/src/server/models/site-setting.model";

export const SITE_SETTINGS_CACHE_TAG = "techmobiads-site-settings";
const SMTP_PASSWORD_PREFIX = "encrypted:v1:";

export type CustomCodePlacement = "head" | "body";

export type SiteSettings = {
  siteName: string;
  siteUrl: string;
  contactEmail: string;
  contactPhone: string;
  contactAddress: string;
  socialFacebook: string;
  socialInstagram: string;
  socialX: string;
  socialLinkedIn: string;
  socialYouTube: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  customCode: string;
  customCodePlacement: CustomCodePlacement;
  smtpHost: string;
  smtpPort: string;
  smtpSecure: boolean;
  smtpUser: string;
  smtpPassword: string;
  smtpFromName: string;
  smtpFromEmail: string;
  smtpTo: string;
};

export type PublicSiteSettings = Omit<SiteSettings, "smtpPassword">;

const textSettingKeys: (keyof SiteSettings)[] = [
  "siteName",
  "siteUrl",
  "contactEmail",
  "contactPhone",
  "contactAddress",
  "socialFacebook",
  "socialInstagram",
  "socialX",
  "socialLinkedIn",
  "socialYouTube",
  "metaTitle",
  "metaDescription",
  "metaKeywords",
  "customCode",
  "smtpHost",
  "smtpPort",
  "smtpUser",
  "smtpPassword",
  "smtpFromName",
  "smtpFromEmail",
  "smtpTo",
];

function isPartialSiteSettings(
  value: unknown
): value is Partial<SiteSettings> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }

  const record = value as Record<string, unknown>;
  const validKeys = new Set([
    ...textSettingKeys,
    "smtpSecure",
    "customCodePlacement",
  ]);
  if (Object.keys(record).some((key) => !validKeys.has(key))) return false;

  if (
    textSettingKeys.some(
      (key) => key in record && typeof record[key] !== "string"
    )
  ) {
    return false;
  }
  if ("smtpSecure" in record && typeof record.smtpSecure !== "boolean") {
    return false;
  }
  if (
    "customCodePlacement" in record &&
    record.customCodePlacement !== "head" &&
    record.customCodePlacement !== "body"
  ) {
    return false;
  }
  return true;
}

function defaultSettings(): SiteSettings {
  return {
    siteName: process.env.NEXT_PUBLIC_SITE_NAME?.trim() || "Techmobiads",
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL?.trim() || "",
    contactEmail: "hello@techmobiads.com",
    contactPhone: "",
    contactAddress: "",
    socialFacebook: "",
    socialInstagram: "",
    socialX: "",
    socialLinkedIn: "",
    socialYouTube: "",
    metaTitle:
      "Techmobiads | Global Performance & Affiliate Marketing Network",
    metaDescription:
      "Techmobiads connects advertisers, brands, and publishers worldwide through measurable, result-oriented performance marketing solutions.",
    metaKeywords: "",
    customCode: "",
    customCodePlacement: "head",
    smtpHost: process.env.MAIL_HOST?.trim() || "",
    smtpPort: process.env.MAIL_PORT?.trim() || "587",
    smtpSecure: process.env.MAIL_SECURE === "true",
    smtpUser: process.env.MAIL_USER?.trim() || "",
    smtpPassword: process.env.MAIL_PASSWORD?.trim() || "",
    smtpFromName: process.env.MAIL_FROM_NAME?.trim() || "Techmobiads",
    smtpFromEmail: process.env.MAIL_FROM_EMAIL?.trim() || "",
    smtpTo: process.env.MAIL_TO?.trim() || "",
  };
}

function getSettingsEncryptionKey() {
  const jwtSecret = process.env.JWT_SECRET;
  if (!jwtSecret || Buffer.byteLength(jwtSecret, "utf8") < 32) {
    throw new Error(
      "JWT_SECRET must be configured with at least 32 bytes to protect saved SMTP credentials."
    );
  }

  return Buffer.from(
    hkdfSync(
      "sha256",
      Buffer.from(jwtSecret, "utf8"),
      Buffer.from("techmobiads-site-settings"),
      Buffer.from("smtp-password-v1"),
      32
    )
  );
}

function encryptSmtpPassword(password: string) {
  if (!password || password.startsWith(SMTP_PASSWORD_PREFIX)) return password;

  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", getSettingsEncryptionKey(), iv);
  const ciphertext = Buffer.concat([
    cipher.update(password, "utf8"),
    cipher.final(),
  ]);
  return `${SMTP_PASSWORD_PREFIX}${iv.toString("base64url")}:${cipher
    .getAuthTag()
    .toString("base64url")}:${ciphertext.toString("base64url")}`;
}

function decryptSmtpPassword(password: string) {
  if (!password.startsWith(SMTP_PASSWORD_PREFIX)) return password;

  const [ivValue, tagValue, ciphertextValue] = password
    .slice(SMTP_PASSWORD_PREFIX.length)
    .split(":");
  if (!ivValue || !tagValue || !ciphertextValue) {
    throw new Error("Stored SMTP password has an invalid encrypted format.");
  }

  const decipher = createDecipheriv(
    "aes-256-gcm",
    getSettingsEncryptionKey(),
    Buffer.from(ivValue, "base64url")
  );
  decipher.setAuthTag(Buffer.from(tagValue, "base64url"));
  return Buffer.concat([
    decipher.update(Buffer.from(ciphertextValue, "base64url")),
    decipher.final(),
  ]).toString("utf8");
}

async function loadSiteSettings(): Promise<SiteSettings> {
  await getDatabase();
  const record = await SiteSetting.findByPk("global");
  if (!record) return defaultSettings();

  const parsed: unknown = JSON.parse(record.value);
  if (!isPartialSiteSettings(parsed)) {
    throw new Error("Stored site settings have an invalid format.");
  }

  const settings = { ...defaultSettings(), ...parsed };
  return {
    ...settings,
    smtpPassword: decryptSmtpPassword(settings.smtpPassword),
  };
}

async function getCachedSiteSettings(): Promise<SiteSettings> {
  "use cache";
  cacheLife("minutes");
  cacheTag(SITE_SETTINGS_CACHE_TAG);
  return loadSiteSettings();
}

export async function getSiteSettings(): Promise<SiteSettings> {
  try {
    return await getCachedSiteSettings();
  } catch (error) {
    console.error(
      "Unable to load saved site settings; using built-in defaults",
      error
    );
    return defaultSettings();
  }
}

export async function getUncachedSiteSettings(): Promise<SiteSettings> {
  return loadSiteSettings();
}

export async function saveSiteSettings(settings: SiteSettings) {
  await getDatabase();
  const settingsToStore = {
    ...settings,
    smtpPassword: encryptSmtpPassword(settings.smtpPassword),
  };
  await SiteSetting.upsert({
    key: "global",
    value: JSON.stringify(settingsToStore),
  });
  revalidateTag(SITE_SETTINGS_CACHE_TAG, { expire: 0 });
}

export function toPublicSiteSettings(
  settings: SiteSettings
): PublicSiteSettings {
  const { smtpPassword, ...publicSettings } = settings;
  void smtpPassword;
  return publicSettings;
}

export function getSocialLinks(settings: SiteSettings) {
  return [
    { href: settings.socialFacebook, label: "Facebook" },
    { href: settings.socialInstagram, label: "Instagram" },
    { href: settings.socialX, label: "X" },
    { href: settings.socialLinkedIn, label: "LinkedIn" },
    { href: settings.socialYouTube, label: "YouTube" },
  ].filter((link) => link.href);
}
