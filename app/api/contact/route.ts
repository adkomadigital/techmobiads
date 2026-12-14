import { randomUUID } from "node:crypto";
import {
  getMailer,
  getMailFrom,
  getMailRecipient,
} from "@/src/server/config/mail";
import { ContactLead } from "@/src/server/models/contact.model";
import { getDatabase } from "@/src/server/config/db";

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  company?: unknown;
  phone?: unknown;
  interest?: unknown;
  message?: unknown;
};

const allowedInterests = new Set([
  "Advertiser partnership",
  "Publisher partnership",
  "Campaign planning",
  "Global expansion",
  "Other",
]);

function getText(value: unknown, maxLength: number) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };
    return entities[character];
  });
}

async function sendLeadNotification(lead: {
  name: string;
  email: string;
  company: string;
  phone: string;
  interest: string;
  message: string;
}) {
  const safe = {
    name: escapeHtml(lead.name),
    email: escapeHtml(lead.email),
    company: escapeHtml(lead.company || "Not provided"),
    phone: escapeHtml(lead.phone || "Not provided"),
    interest: escapeHtml(lead.interest),
    message: escapeHtml(lead.message).replace(/\n/g, "<br />"),
  };

  await getMailer().sendMail({
    from: getMailFrom(),
    to: getMailRecipient(),
    replyTo: lead.email,
    subject: `New website lead: ${lead.interest}`,
    text: [
      `Name: ${lead.name}`,
      `Email: ${lead.email}`,
      `Company: ${lead.company || "Not provided"}`,
      `Phone: ${lead.phone || "Not provided"}`,
      `Interest: ${lead.interest}`,
      "",
      lead.message,
    ].join("\n"),
    html: `
      <h2>New website lead</h2>
      <p><strong>Name:</strong> ${safe.name}</p>
      <p><strong>Email:</strong> ${safe.email}</p>
      <p><strong>Company:</strong> ${safe.company}</p>
      <p><strong>Phone:</strong> ${safe.phone}</p>
      <p><strong>Interest:</strong> ${safe.interest}</p>
      <p><strong>Message:</strong><br />${safe.message}</p>
    `,
  });
}

export async function POST(request: Request) {
  let payload: ContactPayload;

  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return Response.json(
      { message: "Please submit a valid request." },
      { status: 400 }
    );
  }

  const name = getText(payload.name, 100);
  const email = getText(payload.email, 254);
  const company = getText(payload.company, 150);
  const phone = getText(payload.phone, 50);
  const interest = getText(payload.interest, 100);
  const message = getText(payload.message, 3000);

  if (
    name.length < 2 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !allowedInterests.has(interest) ||
    message.length < 10
  ) {
    return Response.json(
      {
        message:
          "Please provide your name, a valid email, a topic, and a short message.",
      },
      { status: 400 }
    );
  }

  const lead = {
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    name,
    email,
    company,
    phone,
    interest,
    message,
  };

  try {
    await getDatabase();
    await ContactLead.create(lead);
  } catch (error) {
    console.error("Unable to save contact lead to MySQL", error);
    return Response.json(
      {
        message:
          "Your request could not be saved. Please try again or email hello@techmobiads.com.",
      },
      { status: 500 }
    );
  }

  try {
    await sendLeadNotification(lead);
  } catch (error) {
    console.error("Contact lead saved but SMTP notification failed", error);
    return Response.json(
      {
        message:
          "Your request was saved, but email notification failed. Our team will still receive it.",
      },
      { status: 201 }
    );
  }

  return Response.json(
    {
      message:
        "Thanks — your request has been received. Our team will be in touch.",
    },
    { status: 201 }
  );
}
