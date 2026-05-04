"use client";

import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface Application {
  id: number;
  company: string;
  status: string;
  lastEdited: string;
  timeSinceStarted: string;
  notifications: string;
  notificationsBold: boolean;
}

interface ApplicationsTableProps {
  applications: Application[];
  onRowClick: (app: Application) => void;
}

const ApplicationsTable = ({ applications, onRowClick }: ApplicationsTableProps) => (
  <div className="border border-gray-150 px-4 rounded-xl bg-white">
    <div className="overflow-x-auto">
      <table className="min-w-full">
        <thead>
          <tr className="border-b border-gray-150">
            <th className="py-[18px] pr-6 text-left text-sm font-bold text-gray-700 whitespace-nowrap">
              Company/Trust Name
            </th>
            <th className="py-[18px] pr-6 text-left text-sm font-bold text-gray-700 whitespace-nowrap">
              Application status
            </th>
            <th className="py-[18px] pr-6 text-left text-sm font-bold text-gray-700 whitespace-nowrap">
              Last edited
            </th>
            <th className="py-[18px] pr-6 text-left text-sm font-bold text-gray-700 whitespace-nowrap">
              Time since application started
            </th>
            <th className="py-[18px] pr-6 text-left text-sm font-bold text-gray-700 whitespace-nowrap">
              Review Notification
            </th>
            <th className="pb-[18px]" />
          </tr>
        </thead>
        <tbody>
          {applications.map((app) => (
            <tr key={app.id} className="border-b border-gray-150 last:border-b-0">
              <td className="py-3 pr-6 text-sm font-normal text-gray-700 whitespace-nowrap">
                {app.company}
              </td>
              <td className="py-3 pr-6 text-sm font-normal text-gray-700 whitespace-nowrap">
                {app.status}
              </td>
              <td className="py-3 pr-6 text-sm font-normal text-gray-700 whitespace-nowrap">
                {app.lastEdited}
              </td>
              <td className="py-3 pr-6 text-sm font-normal text-gray-700 whitespace-nowrap">
                {app.timeSinceStarted}
              </td>
              <td className="py-3 pr-6 text-sm font-normal text-gray-700 whitespace-nowrap">
                {app.notificationsBold ? (
                  <>
                    <span className="font-bold">
                      {app.notifications.split(" ")[0]}
                    </span>{" "}
                    {app.notifications.split(" ").slice(1).join(" ")}
                  </>
                ) : (
                  app.notifications
                )}
              </td>
              <td className="py-3 text-right whitespace-nowrap">
                <Button
                  variant="outline"
                  className="size-8 bg-white text-th-primary-500 border border-th-primary-500 hover:bg-th-primary-700 hover:border-th-primary-700 hover:text-white aria-expanded:bg-primary-500 aria-expanded:text-white"
                  aria-label={`View ${app.company}`}
                  onClick={() => onRowClick(app)}
                >
                  <ChevronRight className="!w-6 !h-6" strokeWidth={1.5} />
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default ApplicationsTable;
