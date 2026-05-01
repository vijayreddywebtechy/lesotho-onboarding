
"use client";

import { Button } from "@/components/ui/button";
import { ClipboardEdit, FileCheck2 } from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import icnFormFill from "@/assets/icons/icn_form_fill.svg";
import icnDocumentSuccess from "@/assets/icons/icn_document_success.svg";

const taskItems = [
  { id: 1, title: "Entity/Organisation Details" },
  { id: 2, title: "Address Details" },
  { id: 3, title: "Account Nature and Activity" },
  { id: 4, title: "Contact information" },
  { id: 5, title: "Tax Status" },
  { id: 6, title: "Account Requirements" },
  { id: 7, title: "Corporate Director" },
  { id: 8, title: "Corporate Shareholder" },
  { id: 9, title: "UBO & or Controlling Parties" },
];

const completedItems = [{ id: 1, title: "Introduction" }];

type Props = {}

function page({}: Props) {
  const router = useRouter();
  return (
    <div className="bg-background py-8">
      <div className="page-container">
        <h1 className="text-2xl md:text-[28px] font-normal text-th-gray-950 leading-tight mb-6">
          Application Dashboard
        </h1>

        {/* Task Card */}
        <div className="border border-th-gray-200 rounded-xl bg-white mb-4 p-4 md:p-6">
          <h2 className="text-lg md:text-xl font-medium text-th-gray-800 mb-3">
            Task
          </h2>
          <div className="">
            {taskItems.map((item, index) => (
              <div
                key={item.id}
                className={`px-4 md:px-6 py-4 flex items-center justify-between gap-4 border border-th-gray-200 rounded-xl bg-white ${
                  index < taskItems.length - 1 ? "mb-4" : ""
                }`}
              >
                <div className="flex items-center gap-4 min-w-0">
                  <Image
                    src={icnFormFill}
                    alt={item.title}
                    width={32}
                    height={32}
                    className="h-8 w-8"
                  />
                  <div className="min-w-0">
                    <p className="text-sm md:text-base font-medium text-th-gray-800 truncate">
                      {item.title}
                    </p>
                    <p className="text-xs text-th-primary-700 font-medium mt-0.5">
                      Complete the required fields
                    </p>
                  </div>
                </div>
                <Button
                  variant="outline-primary"
                  size="primary"
                  className="shrink-0 px-3 py-2 h-auto uppercase tracking-wider font-medium"
                >
                  Complete
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* Completed Card */}
        <div className="border border-th-gray-200 rounded-xl bg-white mb-4 p-4 md:p-6">
          <h2 className="text-lg md:text-xl font-medium text-th-gray-800 mb-3">
            Completed
          </h2>
          <div>
            {completedItems.map((item, index) => (
              <div
                key={item.id}
                className={`px-4 md:px-6 py-4 flex items-center justify-between gap-4 border border-th-gray-200 rounded-xl bg-white ${
                  index < completedItems.length - 1 ? "mb-4" : ""
                }`}
              >
                <div className="flex items-center gap-4 min-w-0">
                  <Image
                    src={icnDocumentSuccess}
                    alt={item.title}
                    width={32}
                    height={32}
                    className="h-8 w-8"
                  />
                  <div className="min-w-0">
                    <p className="text-sm md:text-base font-medium text-th-gray-800 truncate">
                      {item.title}
                    </p>
                    <p className="text-xs text-green-600 font-medium mt-0.5">
                      Completed
                    </p>
                  </div>
                </div>
                <Button
                  variant="outline-primary"
                  size="primary"
                  className="shrink-0 px-3 py-2 h-auto uppercase tracking-wider font-medium"
                >
                  View
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* Action Bar */}
        <div className="border border-th-gray-200 px-4 md:px-6 py-6 rounded-xl bg-white flex items-center justify-between gap-4">
          <Button
            variant="link"
            size="primary"
            className="uppercase tracking-wide text-th-primary-500 hover:bg-th-primary-700/10 hover:no-underline"
          >
            Cancel
          </Button>
          <div className="flex items-center gap-3">
            <Button variant="outline-primary" size="primary">
              Save
            </Button>
            <Button
              variant="primary"
              size="primary"
              onClick={() =>
                router.push("/iom-company/entity-organisation-details")
              }
            >
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default page