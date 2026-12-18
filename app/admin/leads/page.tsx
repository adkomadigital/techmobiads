import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { io } from "next/cache";
import { Op, type WhereOptions } from "sequelize";
import { ContactLead } from "@/src/server/models/contact.model";
import { getDatabase } from "@/src/server/config/db";

const pageSize = 20;
const interests = [
  "Advertiser partnership",
  "Publisher partnership",
  "Campaign planning",
  "Global expansion",
  "Other",
];
const dateRanges = [
  { value: "", label: "Any time" },
  { value: "7", label: "Last 7 days" },
  { value: "30", label: "Last 30 days" },
];

type SearchParams = {
  q?: string | string[];
  interest?: string | string[];
  range?: string | string[];
  page?: string | string[];
};

export const metadata: Metadata = {
  title: "Contact leads",
  robots: { index: false, follow: false },
};

export default function AdminLeadsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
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
          Review and filter submissions from the website contact form.
        </p>
      </section>

      <Suspense fallback={<LeadsLoading />}>
        <LeadsContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function LeadsContent({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const query = getSingleValue(params.q).trim().slice(0, 100);
  const selectedInterest = interests.includes(getSingleValue(params.interest))
    ? getSingleValue(params.interest)
    : "";
  const range = dateRanges.some(
    (item) => item.value === getSingleValue(params.range)
  )
    ? getSingleValue(params.range)
    : "";
  const requestedPage = Number.parseInt(getSingleValue(params.page), 10);
  const page =
    Number.isSafeInteger(requestedPage) && requestedPage > 0
      ? requestedPage
      : 1;

  return (
    <LeadTable
      query={query}
      interest={selectedInterest}
      range={range}
      requestedPage={page}
    />
  );
}

function getSingleValue(value: string | string[] | undefined) {
  return typeof value === "string" ? value : "";
}

function getRangeStartDate(days: number) {
  return new Date(Date.now() - days * 24 * 60 * 60 * 1000);
}

function LeadsLoading() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-8 text-sm text-slate-500">
      Loading contact leads...
    </div>
  );
}

async function LeadTable({
  query,
  interest,
  range,
  requestedPage,
}: {
  query: string;
  interest: string;
  range: string;
  requestedPage: number;
}) {
  await io();

  const filters: WhereOptions<ContactLead>[] = [];
  if (query) {
    const searchTerm = `%${query}%`;
    filters.push({
      [Op.or]: [
        { name: { [Op.like]: searchTerm } },
        { email: { [Op.like]: searchTerm } },
        { phone: { [Op.like]: searchTerm } },
        { interest: { [Op.like]: searchTerm } },
        { message: { [Op.like]: searchTerm } },
      ],
    });
  }
  if (interest) {
    filters.push({ interest });
  }
  if (range) {
    const days = Number(range);
    filters.push({
      createdAt: {
        [Op.gte]: getRangeStartDate(days),
      },
    });
  }
  const where: WhereOptions<ContactLead> =
    filters.length > 0 ? { [Op.and]: filters } : {};

  let count: number;
  let leads: ContactLead[];
  let page: number;
  let totalPages: number;

  try {
    await getDatabase();
    count = await ContactLead.count({ where });
    totalPages = Math.max(1, Math.ceil(count / pageSize));
    page = Math.min(requestedPage, totalPages);
    leads = await ContactLead.findAll({
      attributes: [
        "id",
        "createdAt",
        "name",
        "email",
        "phone",
        "interest",
        "message",
      ],
      where,
      order: [["createdAt", "DESC"]],
      limit: pageSize,
      offset: (page - 1) * pageSize,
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

  const firstResult = count === 0 ? 0 : (page - 1) * pageSize + 1;
  const lastResult = Math.min(page * pageSize, count);
  const firstVisiblePage = Math.max(1, Math.min(page - 2, totalPages - 4));
  const visiblePages = Array.from(
    { length: Math.min(totalPages, 5) },
    (_, index) => firstVisiblePage + index
  );

  return (
    <section className="space-y-4">
      <form
        action="/admin/leads"
        method="get"
        className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-[minmax(14rem,1fr)_minmax(12rem,0.65fr)_minmax(10rem,0.55fr)_auto]"
      >
        <label className="space-y-1.5 text-xs font-semibold text-slate-600">
          Search leads
          <input
            type="search"
            name="q"
            defaultValue={query}
            maxLength={100}
            placeholder="Name, email, phone, message..."
            className="form-control"
          />
        </label>
        <label className="space-y-1.5 text-xs font-semibold text-slate-600">
          Interest
          <select
            name="interest"
            defaultValue={interest}
            className="form-control"
          >
            <option value="">All interests</option>
            {interests.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label className="space-y-1.5 text-xs font-semibold text-slate-600">
          Received
          <select name="range" defaultValue={range} className="form-control">
            {dateRanges.map((item) => (
              <option key={item.value || "all"} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
        <div className="flex items-end gap-2">
          <button
            type="submit"
            className="min-h-12 rounded-xl bg-[#022378] px-5 text-sm font-bold text-white transition-colors hover:bg-[#071342]"
          >
            Apply
          </button>
          <Link
            href="/admin/leads"
            className="inline-flex min-h-12 items-center rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-50"
          >
            Clear
          </Link>
        </div>
      </form>

      {leads.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <h3 className="font-bold text-[#071342]">
            {count === 0 && (query || interest || range)
              ? "No leads match these filters"
              : "No contact leads yet"}
          </h3>
          <p className="mt-2 text-sm text-slate-500">
            {count === 0 && (query || interest || range)
              ? "Try changing your search or filters."
              : "New contact form submissions will appear here."}
          </p>
        </div>
      ) : (
        <>
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 px-5 py-4 text-xs font-medium text-slate-500">
              Showing {firstResult}–{lastResult} of {count}{" "}
              {count === 1 ? "lead" : "leads"}
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1050px] border-collapse text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-5 py-3 font-bold">Contact</th>
                    <th className="px-5 py-3 font-bold">Phone</th>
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
                        <p>{lead.phone || "—"}</p>
                      </td>
                      <td className="px-5 py-4 text-slate-700">
                        {lead.interest}
                      </td>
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

          <nav
            aria-label="Lead pagination"
            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3"
          >
            <p className="text-sm text-slate-500">
              Page {page} of {totalPages}
            </p>
            <div className="flex items-center gap-1">
              <PaginationLink
                page={page - 1}
                currentPage={page}
                totalPages={totalPages}
                query={query}
                interest={interest}
                range={range}
                label="Previous"
              />
              {visiblePages.map((pageNumber) => (
                <PaginationLink
                  key={pageNumber}
                  page={pageNumber}
                  currentPage={page}
                  totalPages={totalPages}
                  query={query}
                  interest={interest}
                  range={range}
                  label={String(pageNumber)}
                />
              ))}
              <PaginationLink
                page={page + 1}
                currentPage={page}
                totalPages={totalPages}
                query={query}
                interest={interest}
                range={range}
                label="Next"
              />
            </div>
          </nav>
        </>
      )}
    </section>
  );
}

function PaginationLink({
  page,
  currentPage,
  totalPages,
  query,
  interest,
  range,
  label,
}: {
  page: number;
  currentPage: number;
  totalPages: number;
  query: string;
  interest: string;
  range: string;
  label: string;
}) {
  const isCurrent = page === currentPage;
  const isDisabled = page < 1 || page > totalPages;
  const href = getPageHref(page, query, interest, range);
  const className = `inline-flex min-h-9 min-w-9 items-center justify-center rounded-lg border px-3 text-sm font-semibold transition-colors ${
    isCurrent
      ? "border-[#022378] bg-[#022378] text-white"
      : "border-slate-200 text-slate-600 hover:bg-slate-50"
  }`;

  if (isDisabled) {
    return (
      <span
        aria-disabled="true"
        className="inline-flex min-h-9 items-center rounded-lg px-3 text-sm font-medium text-slate-300"
      >
        {label}
      </span>
    );
  }

  return (
    <Link
      href={href}
      aria-current={isCurrent ? "page" : undefined}
      aria-label={
        label === "Previous" || label === "Next" ? label : `Page ${label}`
      }
      className={className}
    >
      {label}
    </Link>
  );
}

function getPageHref(
  page: number,
  query: string,
  interest: string,
  range: string
) {
  const params = new URLSearchParams();
  if (query) params.set("q", query);
  if (interest) params.set("interest", interest);
  if (range) params.set("range", range);
  params.set("page", String(page));
  return `/admin/leads?${params.toString()}`;
}
