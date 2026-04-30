"use client";

import { useRouter } from "next/navigation";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { FilePenLine, UserCheck } from "lucide-react";

const cards = [
  {
    icon: (
      <FilePenLine
        className="w-16 h-16 text-th-primary-500"
        strokeWidth={1.2}
      />
    ),
    title: "Saving",
    description:
      "You may save the form at any time and return to complete later.",
  },
  {
    icon: (
      <UserCheck className="w-16 h-16 text-th-primary-500" strokeWidth={1.2} />
    ),
    title: "Validation",
    description:
      "Once the form is complete, please submit for initial review. Where additional information is required, the application will be returned to you with feedback.",
  },
];

export default function Page() {
  const router = useRouter();

  return (
    <div className="bg-th-gray-100 py-8">
      <div className="page-container">
        <Breadcrumb className="mb-4">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/instructions-guidance">
                Instruction - Guidance
              </BreadcrumbLink>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <h1 className="text-2xl md:text-[28px] font-normal text-th-gray-950 leading-tight mb-3">
          Instruction - Guidance
        </h1>
        <p className="text-sm sm:text-base md:text-lg leading-tight text-th-gray-700 mb-5">
          This form has been designed to ensure that only essential information
          is provided. All sections should be fully completed before this is
          submitted to ensure that your application is processed as quickly as
          possible.
        </p>

        <div className="flex flex-col gap-4 mb-4">
          {cards.map((card) => (
            <div
              key={card.title}
              className="border border-th-gray-150 rounded-xl bg-white flex items-center gap-6 px-6 md:px-10 py-8"
            >
              <div className="shrink-0 flex items-center justify-center w-16 h-16 md:w-20 md:h-20">
                {card.icon}
              </div>
              <div>
                <h2 className="text-base md:text-xl font-medium text-th-gray-700 mb-3">
                  {card.title}
                </h2>
                <p className="text-sm text-th-gray-500 max-w-xl">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Action Bar */}
        <div className="border border-th-gray-150 px-4 md:px-6 py-4 rounded-xl bg-white flex items-center justify-between">
          <Button
            variant="link"
            size="primary"
            className="uppercase tracking-wide text-th-primary-500 hover:bg-th-primary-500/10 hover:no-underline"
          >
            Cancel
          </Button>
          <Button
            variant="primary"
            size="primary"
            className="uppercase tracking-wide"
            onClick={() => router.push("/good-to-know")}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
