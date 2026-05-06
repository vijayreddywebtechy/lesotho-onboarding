"use client";

import Link from "next/link";
import {
  MoreVertical,
  ChevronUp,
  TrendingUp,
  PieChart as PieIcon,
  ClipboardList,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Legend,
} from "recharts";

import { MainLayout } from "@/components/layout/main-layout";
import { Button } from "@/components/ui/button";

// ── Data ───────────────────────────────────────────────────────────────────────

const summaryStats = [
  { label: "Total onboarded members", value: 558 },
  { label: "Active Member", value: 498 },
  { label: "In Progress", value: 8 },
  { label: "Dropoff", value: 56 },
];

const areaData = [
  { week: "week 1", value: 40 },
  { week: "week 2", value: 28 },
  { week: "week 3", value: 38 },
  { week: "week 4", value: 45 },
];

const donutData = [
  { name: "Successful", value: 70, fill: "#2E9EF5" },
  { name: "In Progress", value: 20, fill: "#F59E0B" },
  { name: "Failed", value: 10, fill: "#9B1C4C" },
];

const applications = [
  { id: 1, name: "Application 1", progress: 89 },
  { id: 2, name: "Application 2", progress: 46 },
  { id: 3, name: "Application 3", progress: 20 },
  { id: 4, name: "Application 4", progress: 78 },
  { id: 5, name: "Application 5", progress: 90 },
  { id: 6, name: "Application 6", progress: 86 },
  { id: 7, name: "Application 7", progress: 80 },
];

// ── Sub-components ─────────────────────────────────────────────────────────────

function CardIconBadge({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-th-primary-900 text-white">
      {children}
    </div>
  );
}

// ── Page ───────────────────────────────────────────────────────────────────────

export default function DashboardPage() {
  return (
    <MainLayout>
      {/* ── Blue gradient section: welcome + stats only ── */}
      <div className="relative">
        <div className="absolute inset-0 z-2 bg-gradient-to-b from-th-primary-500 to-th-primary-700 w-full h-[490px]"></div>
        {/* Welcome banner */}
        <div className="page-container pt-8 pb-6 flex sm:flex-row flex-col sm:items-center justify-between gap-4 z-10 relative">
          <div>
            <p className="text-sm text-white font-medium mb-1">Welcome back</p>
            <h1 className="text-2xl md:text-3xl font-medium text-white">
              John Jacob
            </h1>
          </div>
          <Button
            size="primary"
            className="w-max shrink-0 border border-white bg-transparent text-th-primary-700 bg-white hover:text-th-primary-500 hover:border-th-primary-500 font-medium tracking-widest"
            asChild
          >
            <Link href="/onboarding/new">New Onboarding</Link>
          </Button>
        </div>

        {/* Overall Summary */}
        <div className="page-container relative z-10 mb-6">
          <h2 className="text-lg md:text-xl font-medium text-white mb-4">
            Overall Summary
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {summaryStats.map((stat) => (
              <div key={stat.label} className="bg-white px-5 py-5 rounded-xl">
                <p className="text-xs text-th-gray-500 font-medium mb-2">
                  {stat.label}
                </p>
                <p className="text-3xl md:text-[32px] font-normal text-th-gray-800">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="page-container relative z-10">
          {/* Charts row — overlaps the blue/white boundary */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
            {/* Monthly Onboarding Progress */}
            <div className="rounded-2xl bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3 mb-5">
                <CardIconBadge>
                  <TrendingUp className="h-5 w-5" />
                </CardIconBadge>
                <h3 className="text-base font-medium text-th-gray-800">
                  Monthly Onboarding progress
                </h3>
              </div>
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart
                  data={areaData}
                  margin={{ top: 4, right: 8, left: -20, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ADD8E6" stopOpacity={0.8} />
                      <stop
                        offset="95%"
                        stopColor="#ADD8E6"
                        stopOpacity={0.1}
                      />
                    </linearGradient>
                  </defs>
                  <CartesianGrid vertical={false} stroke="#E3E6EA" />
                  <XAxis
                    dataKey="week"
                    tick={{ fontSize: 12, fill: "#697786" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    domain={[0, 50]}
                    ticks={[0, 10, 20, 30, 40, 50]}
                    tick={{ fontSize: 12, fill: "#697786" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: 8,
                      border: "1px solid #E3E6EA",
                      fontSize: 13,
                    }}
                    cursor={{
                      stroke: "#0051FF",
                      strokeWidth: 1,
                      strokeDasharray: "4 2",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#ADD8E6"
                    strokeWidth={2.5}
                    fill="url(#areaGrad)"
                    dot={false}
                    activeDot={{ r: 5, fill: "#0051FF" }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Monthly Totals */}
            <div className="rounded-2xl bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3 mb-5">
                <CardIconBadge>
                  <PieIcon className="h-5 w-5" />
                </CardIconBadge>
                <h3 className="text-base font-medium text-th-gray-800">
                  Monthly Totals
                </h3>
              </div>
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={donutData}
                    cx="40%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={118}
                    dataKey="value"
                    startAngle={90}
                    endAngle={-270}
                  />
                  <Legend
                    layout="vertical"
                    align="right"
                    verticalAlign="middle"
                    iconType="circle"
                    iconSize={10}
                    formatter={(value) => (
                      <span style={{ fontSize: 13, color: "#222E37" }}>
                        {value}
                      </span>
                    )}
                  />
                  <Tooltip
                    formatter={(value) => [`${value}%`]}
                    contentStyle={{
                      borderRadius: 8,
                      border: "1px solid #E3E6EA",
                      fontSize: 13,
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* ── White section: charts + applications table ── */}
      <div className="bg-background pb-8">
        <div className="page-container">
          <div className="border border-th-gray-200 rounded-2xl bg-white p-5">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <CardIconBadge>
                  <ClipboardList className="h-5 w-5" />
                </CardIconBadge>
                <h3 className="text-base font-medium text-th-gray-800">
                  Application In Progress
                </h3>
              </div>
              <div className="flex items-center gap-1">
                <button className="flex h-8 w-8 items-center justify-center rounded text-th-primary-700 hover:bg-th-gray-100">
                  <MoreVertical className="h-5 w-5" />
                </button>
                <button className="flex h-8 w-8 items-center justify-center rounded text-th-primary-700 hover:bg-th-gray-100">
                  <ChevronUp className="h-5 w-5" strokeWidth={2.5} />
                </button>
              </div>
            </div>

            <table className="min-w-full">
              <thead>
                <tr className="border-b border-th-gray-200">
                  <th className="pb-3 text-left text-sm font-medium text-th-gray-800">
                    Name
                  </th>
                  <th className="pb-3 text-right text-sm font-medium text-th-gray-800 pr-12">
                    Progress percentage
                  </th>
                </tr>
              </thead>
              <tbody>
                {applications.map((app) => (
                  <tr
                    key={app.id}
                    className="border-b border-th-gray-200 last:border-b-0"
                  >
                    <td className="py-3 text-sm text-th-gray-700">
                      {app.name}
                    </td>
                    <td className="py-3 text-right pr-2">
                      <div className="inline-flex items-center gap-3">
                        <span className="text-sm text-th-gray-700">
                          {app.progress}%
                        </span>
                        <button className="flex h-8 w-8 items-center justify-center rounded border border-th-primary-500 text-th-primary-500 hover:bg-th-primary-500 hover:text-white transition-colors">
                          <MoreVertical className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
