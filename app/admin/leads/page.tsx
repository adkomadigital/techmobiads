import { Suspense } from "react";
import type { Metadata } from "next";
import { io } from "next/cache";
import { ContactLead } from "@/src/server/models/contact.model";
import { getDatabase } from "@/src/server/config/db";

export const metadata: Metadata = {
  title: "Contact leads",
  robots: { index: false, follow: false },
};

export default function AdminLeadsPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <section>
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#38A900]">
          Enquiries
        </p>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#071342]">
          Contact leads
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Recent submissions from the website contact form.
        </p>
      </section>

      <Suspense fallback={<LeadsLoading />}>
        <LeadTable />
      </Suspense>
    </div>
  );
}

function LeadsLoading() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-8 text-sm text-slate-500">
      Loading contact leads...
    </div>
  );
}

async function LeadTable() {
  await io();

  let leads: ContactLead[];

  try {
    await getDatabase();
    leads = await ContactLead.findAll({
      attributes: [
        "id",
        "createdAt",
        "name",
        "email",
        "company",
        "phone",
        "interest",
        "message",
      ],
      order: [["createdAt", "DESC"]],
      limit: 100,
    });
  } catch (error) {
    console.error("Unable to load admin contact leads", error);
    return (
      <p
        role="alert"
        className="rounded-2xl border border-red-200 bg-red-50 p-5 text-sm font-medium text-red-800"
      >
        Contact leads could not be loaded. Check the database connection and
        refresh this page.
      </p>
    );
  }

  if (leads.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
        <h3 className="font-bold text-[#071342]">No contact leads yet</h3>
        <p className="mt-2 text-sm text-slate-500">
          New contact form submissions will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-100 px-5 py-4 text-xs font-medium text-slate-500">
        Showing the latest {leads.length} leads
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1050px] border-collapse text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-5 py-3 font-bold">Contact</th>
              <th className="px-5 py-3 font-bold">Company / phone</th>
              <th className="px-5 py-3 font-bold">Interest</th>
              <th className="px-5 py-3 font-bold">Message</th>
              <th className="px-5 py-3 font-bold">Received</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {leads.map((lead) => (
              <tr key={lead.id} className="align-top">
                <td className="px-5 py-4">
                  <p className="font-bold text-[#071342]">{lead.name}</p>
                  <a
                    href={`mailto:${lead.email}`}
                    className="mt-1 inline-block text-xs text-[#022378] hover:underline"
                  >
                    {lead.email}
                  </a>
                </td>
                <td className="px-5 py-4 text-slate-600">
                  <p>{lead.company || "—"}</p>
                  <p className="mt-1 text-xs">{lead.phone || "—"}</p>
                </td>
                <td className="px-5 py-4 text-slate-700">{lead.interest}</td>
                <td className="max-w-sm px-5 py-4 text-slate-600">
                  <p className="whitespace-pre-wrap break-words">
                    {lead.message}
                  </p>
                </td>
                <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-500">
                  {new Date(lead.createdAt).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
