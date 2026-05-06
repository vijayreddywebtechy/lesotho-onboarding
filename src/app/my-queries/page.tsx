"use client";

import Link from "next/link";
import { Plus } from "lucide-react";

import { MainLayout } from "@/components/layout/main-layout";
import { PageBreadcrumb } from "@/components/common/PageBreadcrumb";
import { Button } from "@/components/ui/button";

// ── Types ──────────────────────────────────────────────────────────────────────

type QueryStatus = "New" | "In Progress" | "Resolved";

interface Query {
  id: number;
  dateCreated: string;
  category: string;
  subject: string;
  status: QueryStatus;
}

// ── Data ───────────────────────────────────────────────────────────────────────

const queries: Query[] = [
  {
    id: 1,
    dateCreated: "12/2/2025",
    category: "Category",
    subject: "Subject of the query goes here",
    status: "New",
  },
  {
    id: 2,
    dateCreated: "12/2/2025",
    category: "Category",
    subject: "Subject of the query goes here",
    status: "In Progress",
  },
  {
    id: 3,
    dateCreated: "12/2/2025",
    category: "Category",
    subject: "Subject of the query goes here",
    status: "Resolved",
  },
];

// ── Status Badge ───────────────────────────────────────────────────────────────

const statusConfig: Record<
  QueryStatus,
  { dotClass: string; badgeClass: string }
> = {
  New: {
    dotClass: "bg-th-primary-500",
    badgeClass: "border border-th-gray-200 text-th-gray-800 bg-white",
  },
  "In Progress": {
    dotClass: "bg-th-primary-500",
    badgeClass: "border border-th-gray-200 text-th-gray-800 bg-white",
  },
  Resolved: {
    dotClass: "bg-green-500",
    badgeClass: "border border-th-gray-200 text-th-gray-800 bg-white",
  },
};

function StatusBadge({ status }: { status: QueryStatus }) {
  const { dotClass, badgeClass } = statusConfig[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-normal ${badgeClass}`}
    >
      <span className={`size-2 shrink-0 rounded-full ${dotClass}`} />
      {status}
    </span>
  );
}

// ── Page ───────────────────────────────────────────────────────────────────────

export default function MyQueriesPage() {
  return (
    <MainLayout>
      <div className="bg-background py-8">
        <div className="page-container">
          <PageBreadcrumb items={[{ label: "My Queries" }]} />

          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl md:text-[28px] font-normal text-th-gray-950 leading-tight">
              My Queries
            </h1>
            <Button variant="outline-primary" size="primary" asChild>
              <Link href="/my-queries/create">
                <Plus className="!w-5 !h-5" strokeWidth={2} />
                Create New Query
              </Link>
            </Button>
          </div>

          <div className="border border-th-gray-200 rounded-xl bg-white overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="bg-th-gray-800">
                    <th className="px-6 py-4 text-left text-sm font-medium text-white whitespace-nowrap">
                      Date Created
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-white whitespace-nowrap">
                      Category
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-white whitespace-nowrap">
                      Subject
                    </th>
                    <th className="px-6 py-4 text-right text-sm font-medium text-white whitespace-nowrap">
                      Table header
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {queries.map((query, index) => (
                    <tr
                      key={query.id}
                      className={`border-b border-th-gray-200 last:border-b-0 ${
                        index % 2 === 0 ? "bg-white" : "bg-th-gray-100"
                      }`}
                    >
                      <td className="px-6 py-4 text-sm text-th-gray-700 whitespace-nowrap">
                        {query.dateCreated}
                      </td>
                      <td className="px-6 py-4 text-sm text-th-gray-700 whitespace-nowrap">
                        {query.category}
                      </td>
                      <td className="px-6 py-4 text-sm text-th-gray-700">
                        {query.subject}
                      </td>
                      <td className="px-6 py-4 text-right whitespace-nowrap">
                        <StatusBadge status={query.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
