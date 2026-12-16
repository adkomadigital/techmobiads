import nodemailer, { type Transporter } from "nodemailer";
import type { SiteSettings } from "@/src/server/config/site-settings";

const globalForMail = globalThis as typeof globalThis & {
  techmobiadsMailer?: Transporter;
  techmobiadsMailConfig?: string;
};

export function getMailer(settings: SiteSettings) {
  const { smtpHost, smtpPort, smtpSecure, smtpUser, smtpPassword } = settings;
  if (!smtpHost || !smtpUser || !smtpPassword) {
    throw new Error(
      "SMTP host, username, and password must be configured in admin settings."
    );
  }

  const configKey = JSON.stringify([
    smtpHost,
    smtpPort,
    smtpSecure,
    smtpUser,
    smtpPassword,
  ]);
  if (globalForMail.techmobiadsMailConfig !== configKey) {
    globalForMail.techmobiadsMailer?.close();
    globalForMail.techmobiadsMailer = nodemailer.createTransport({
      host: smtpHost,
      port: Number(smtpPort),
      secure: smtpSecure,
      auth: { user: smtpUser, pass: smtpPassword },
    });
    globalForMail.techmobiadsMailConfig = configKey;
  }
  const mailer = globalForMail.techmobiadsMailer;
  if (!mailer) throw new Error("SMTP transporter could not be initialized.");
  return mailer;
}

export function getMailFrom(settings: SiteSettings) {
  const name = settings.smtpFromName || settings.siteName;
  const email = settings.smtpFromEmail;
  if (!email) throw new Error("SMTP sender email must be configured.");
  return `"${name.replace(/["\\]/g, "")}" <${email}>`;
}

export function getMailRecipient(settings: SiteSettings) {
  if (!settings.smtpTo) {
    throw new Error("SMTP lead recipient must be configured.");
  }
  return settings.smtpTo;
}