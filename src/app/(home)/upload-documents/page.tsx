"use client";

import { useRouter } from "next/navigation";
import { FileSearch, Upload } from "lucide-react";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";

const documents = [
  {
    id: "doc-1",
    name: "Document - 1",
    description: "Write a description here if needed",
  },
  {
    id: "doc-2",
    name: "Document - 1",
    description: "Write a description here if needed",
  },
  {
    id: "doc-3",
    name: "Document - 1",
    description: "Write a description here if needed",
  },
];

export default function Page() {
  const router = useRouter();

  return (
    <div className="bg-background py-8">
      <div className="page-container">
        <Breadcrumb className="mb-4">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Upload the documents</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <h1 className="text-2xl md:text-[28px] font-normal text-th-gray-950 leading-tight mb-6">
          Upload the documents
        </h1>

        <div className="border border-th-gray-200 rounded-xl bg-white mb-4 px-4 md:px-6 pt-5 pb-6">
          <h2 className="text-lg md:text-xl font-medium text-th-gray-800 mb-5">
            Document Checklist
          </h2>

          <div className="flex flex-col divide-y divide-th-gray-200">
            {documents.map((doc) => (
              <div
                key={doc.id}
                className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
              >
                <div className="flex items-center gap-4">
                  <div className="shrink-0 text-th-primary-500">
                    <FileSearch className="h-10 w-10" strokeWidth={1.4} />
                  </div>
                  <div>
                    <p className="text-sm md:text-base font-medium text-th-gray-800">
                      {doc.name}
                    </p>
                    <p className="text-xs md:text-sm text-th-primary-500 mt-0.5">
                      {doc.description}
                    </p>
                  </div>
                </div>

                <Button
                  variant="outline"
                  size="primary"
                  className="shrink-0 uppercase tracking-wide bg-white border-th-primary-500 text-th-primary-500 hover:border-th-primary-700 hover:bg-th-primary-700 hover:text-white gap-2"
                >
                  <Upload className="h-4 w-4" />
                  Upload
                </Button>
              </div>
            ))}
          </div>
        </div>

        <div className="border border-th-gray-200 px-4 md:px-6 py-4 rounded-xl bg-white flex items-center justify-between gap-4">
          <Button
            variant="link"
            size="primary"
            className="uppercase tracking-wide text-th-primary-500 hover:bg-th-primary-500/10 hover:no-underline"
          >
            Cancel
          </Button>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="primary"
              className="uppercase tracking-wide bg-white border-th-primary-500 text-th-primary-500 hover:border-th-primary-700 hover:bg-th-primary-700 hover:text-white"
            >
              Save
            </Button>
            <Button
              variant="primary"
              size="primary"
              className="uppercase tracking-wide"
              onClick={() => router.push("/")}
            >
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
