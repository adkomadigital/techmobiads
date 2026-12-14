import nodemailer, { type Transporter } from "nodemailer";

const globalForMail = globalThis as typeof globalThis & {
  techmobiadsMailer?: Transporter;
};

function getRequiredEnvironment(name: string) {
  const value = process.env[name]?.trim();

  if (!value) {
    throw new Error(`${name} is required for SMTP delivery.`);
  }

  return value;
}

export function getMailer() {
  if (!globalForMail.techmobiadsMailer) {
    globalForMail.techmobiadsMailer = nodemailer.createTransport({
      host: getRequiredEnvironment("MAIL_HOST"),
      port: Number(process.env.MAIL_PORT || 587),
      secure: process.env.MAIL_SECURE === "true",
      auth: {
        user: getRequiredEnvironment("MAIL_USER"),
        pass: getRequiredEnvironment("MAIL_PASSWORD"),
      },
    });
  }

  return globalForMail.techmobiadsMailer;
}

export function getMailFrom() {
  const name = process.env.MAIL_FROM_NAME || "Techmobiads";
  const email = getRequiredEnvironment("MAIL_FROM_EMAIL");
  return `"${name.replace(/["\\]/g, "")}" <${email}>`;
}

export function getMailRecipient() {
  return getRequiredEnvironment("MAIL_TO");
}