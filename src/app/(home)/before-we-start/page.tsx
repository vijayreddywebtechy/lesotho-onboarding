"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { CustomSelectWithIcon } from "@/components/common/CustomSelectWithIcon";
import CustomSelect, { SelectOption } from "@/components/common/CustomSelect";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import type { SingleValue, MultiValue } from "react-select";
import { Label } from "@/components/ui/label";
import { Clock, FileText, UserCheck, CircleCheck } from "lucide-react";

const entityTypeOptions: SelectOption[] = [
  { value: "private", label: "Private Company" },
  { value: "public", label: "Public Company" },
  { value: "trust", label: "Trust" },
  { value: "partnership", label: "Partnership" },
  { value: "sole_prop", label: "Sole Proprietorship" },
  { value: "ngo", label: "NGO / Non-Profit" },
];

const whatToExpect = [
  "You'll need to complete the Application Form in full to progress with the onboarding.",
  "Check back frequently",
  "Reach out to your relationship manager, if you get stuck.",
];

export default function Page() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(2);
  const [jurisdiction, setJurisdiction] = useState<string>("");
  const [entityType, setEntityType] = useState<SelectOption | null>(null);
  const [isIntermediary, setIsIntermediary] = useState(false);

  const showSave = Boolean(jurisdiction && entityType);

  function handleEntityTypeChange(
    newValue: SingleValue<SelectOption> | MultiValue<SelectOption>
  ) {
    setEntityType(newValue as SelectOption | null);
  }

  if (step === 1) {
    return (
      <div className="bg-gray-100 py-8">
        <div className="page-container">
          <h1 className="text-2xl md:text-[28px] font-normal text-gray-950 leading-tight mb-1">
            Before We Start
          </h1>
          <p className="text-sm text-gray-500 mb-6">
            Get started on your client onboarding journey
          </p>

          {/* About this application */}
          <div className="border border-gray-150 px-6 py-8 rounded-xl bg-white mb-4">
            <div className="flex items-center gap-6">
              <FileText
                className="shrink-0 w-12 h-12 text-primary-500"
                strokeWidth={1.5}
              />
              <div className="flex flex-col gap-3">
                <h2 className="text-base font-semibold text-gray-800">
                  About this application
                </h2>
                <div className="flex items-start gap-2 text-sm text-gray-700">
                  <Clock className="shrink-0 w-4 h-4 text-gray-500 mt-0.5" strokeWidth={1.5} />
                  <span>This application will take you about 30-40 minutes to complete.</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-gray-700">
                  <FileText className="shrink-0 w-4 h-4 text-gray-500 mt-0.5" strokeWidth={1.5} />
                  <span>You can save it at any time, and continue later.</span>
                </div>
              </div>
            </div>
          </div>

          {/* What to expect */}
          <div className="border border-gray-150 px-6 py-8 rounded-xl bg-white mb-4">
            <div className="flex items-center gap-6">
              <UserCheck
                className="shrink-0 w-12 h-12 text-primary-500"
                strokeWidth={1.5}
              />
              <div className="flex flex-col gap-3">
                <h2 className="text-base font-semibold text-gray-800">
                  What to expect
                </h2>
                {whatToExpect.map((text) => (
                  <div key={text} className="flex items-start gap-2 text-sm text-gray-700">
                    <CircleCheck className="shrink-0 w-4 h-4 text-primary-500 mt-0.5" strokeWidth={1.5} />
                    <span>{text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Action Bar */}
          <div className="border border-gray-150 px-4 md:px-6 py-4 rounded-xl bg-white flex items-center justify-between">
            <Button
              variant="link"
              size="primary"
              className="uppercase tracking-wide text-primary-500 hover:bg-blue-100 hover:no-underline"
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              size="primary"
              className="uppercase tracking-wide"
              onClick={() => setStep(2)}
            >
              Next
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-100 py-8">
      <div className="page-container">
        <Breadcrumb className="mb-4">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/before-we-start">Before we start</BreadcrumbLink>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <h1 className="text-2xl md:text-[28px] font-normal text-gray-950 leading-tight mb-6">
          Before we start
        </h1>

        {/* Basic Details Card */}
        <div className="border border-gray-150 px-4 md:px-6 pt-5 pb-6 rounded-xl bg-white mb-4">
          <h2 className="text-lg md:text-xl font-normal text-gray-800 mb-5">
            Basic Details
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
            <div>
              <Label htmlFor="jurisdiction">Jurisdiction</Label>
              <CustomSelectWithIcon
                value={jurisdiction}
                onChange={setJurisdiction}
                placeholder="Please enter"
              />
            </div>

            <div>
              <Label htmlFor="entity-type">Entity Type</Label>
              <CustomSelect
                options={entityTypeOptions}
                value={entityType}
                onChange={handleEntityTypeChange}
                placeholder="Select"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Checkbox
              id="intermediary"
              checked={isIntermediary}
              onCheckedChange={(checked) => setIsIntermediary(checked === true)}
            />
            <Label
              htmlFor="intermediary"
              className="text-sm cursor-pointer select-none mb-0"
            >
              Are you an intermediary to the company
            </Label>
          </div>
        </div>

        {/* Action Bar */}
        <div className="border border-gray-150 px-4 md:px-6 py-4 rounded-xl bg-white flex items-center justify-between">
          <Button
            variant="link"
            size="primary"
            className="uppercase tracking-wide text-primary-500 hover:bg-blue-100 hover:no-underline"
          >
            Cancel
          </Button>
          <div className="flex items-center gap-3">
            {showSave && (
              <Button
                variant="outline"
                size="primary"
                className="uppercase tracking-wide border-primary-500 text-primary-500 hover:bg-blue-50 hover:text-primary-500"
              >
                Save
              </Button>
            )}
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
    </div>
  );
}
