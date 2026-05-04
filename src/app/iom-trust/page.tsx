"use client";

import { CirclePlus } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import PageHeading from "@/components/common/PageHeading";
import ApplicationsTable, { Application } from "@/components/common/ApplicationsTable";

const applications: Application[] = [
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
        <PageHeading title="My Applications" />

        <ApplicationsTable
          applications={applications}
          onRowClick={() => router.push("/before-we-start")}
        />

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
