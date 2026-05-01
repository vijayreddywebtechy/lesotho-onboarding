"use client";

import { ChevronRight, CirclePlus } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

const applications = [
  {
    id: 1,
    company: "Dev Panthangi",
    status: "Step: State ownership status",
    lastEdited: "8 hours ago",
    timeSinceStarted: "3 days",
    notifications: "4 new notifications",
    notificationsBold: true,
  },
  {
    id: 2,
    company: "Nadia Incorporated",
    status: "Step: Basic company information",
    lastEdited: "2 days ago",
    timeSinceStarted: "2 days",
    notifications: "no new notifications",
    notificationsBold: false,
  },
  {
    id: 3,
    company: "ABC Company",
    status: "Not yet started",
    lastEdited: "n/a",
    timeSinceStarted: "Not yet started",
    notifications: "n/a",
    notificationsBold: false,
  },
];

const Page = () => {
  const router = useRouter();

  return (
    <div className="bg-gray-100 py-8">
      <div className="page-container">
        <h1 className="text-2xl md:text-[28px] font-normal text-gray-950 leading-tight mb-6">
          My Applications
        </h1>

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
                  <tr
                    key={app.id}
                    className="border-b border-gray-150 last:border-b-0"
                  >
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
                        onClick={() => router.push("/before-we-start")}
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

        <div className="mt-5">
          <Button variant="primary" size="primary" onClick={() => router.push("/iom-company/before-we-start")}>
            <CirclePlus className="size-6" strokeWidth={1.5} />
            ADD APPLICATION
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Page;
