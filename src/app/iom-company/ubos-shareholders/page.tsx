"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { SingleValue, MultiValue, ActionMeta } from "react-select";
import { Info } from "lucide-react";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import CustomSelect, { type SelectOption } from "@/components/common/CustomSelect";

const countOptions: SelectOption[] = Array.from({ length: 11 }, (_, i) => ({
  value: String(i),
  label: String(i),
}));

export default function Page() {
  const router = useRouter();

  const [corporateShareholders, setCorporateShareholders] =
    useState<SelectOption | null>(null);
  const [trustShareholders, setTrustShareholders] =
    useState<SelectOption | null>(null);
  const [personalShareholders, setPersonalShareholders] =
    useState<SelectOption | null>(null);
  const [corporateDirectors, setCorporateDirectors] =
    useState<SelectOption | null>(null);
  const [otherControl, setOtherControl] = useState<"yes" | "no">("yes");

  function handleSelectChange(setter: (v: SelectOption | null) => void) {
    return (
      newValue: SingleValue<SelectOption> | MultiValue<SelectOption>,
      _: ActionMeta<SelectOption>,
    ) => setter(newValue as SelectOption | null);
  }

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
              <BreadcrumbPage>
                Ultimate Beneficial Owners (UBOs) and Shareholders
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <h1 className="text-2xl md:text-[28px] font-normal text-th-gray-950 leading-tight mb-6">
          Ultimate Beneficial Owners (UBOs) and Shareholders
        </h1>

        <div className="border border-th-gray-200 rounded-xl bg-white mb-4 px-4 md:px-6 py-6">
          {/* Shareholder counts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5 mb-6">
            <div>
              <Label>How many Corporate Shareholders?</Label>
              <CustomSelect
                options={countOptions}
                value={corporateShareholders}
                onChange={handleSelectChange(setCorporateShareholders)}
                placeholder="Please select"
              />
            </div>

            <div>
              <Label>How many Trust Shareholders?</Label>
              <CustomSelect
                options={countOptions}
                value={trustShareholders}
                onChange={handleSelectChange(setTrustShareholders)}
                placeholder="Please select"
              />
            </div>

            <div>
              <Label>How many Personal shareholders/Directors?</Label>
              <CustomSelect
                options={countOptions}
                value={personalShareholders}
                onChange={handleSelectChange(setPersonalShareholders)}
                placeholder="Please select"
              />
            </div>

            <div>
              <Label>How many Corporate Directors?</Label>
              <CustomSelect
                options={countOptions}
                value={corporateDirectors}
                onChange={handleSelectChange(setCorporateDirectors)}
                placeholder="Please select"
              />
            </div>
          </div>

          <hr className="border-th-gray-200 mb-6" />

          {/* Other control question */}
          <div>
            <p className="text-sm md:text-base text-th-gray-700 mb-4">
              Are there are other persons who exercise control by any other
              means?
            </p>

            <RadioGroup
              value={otherControl}
              onValueChange={(v) => setOtherControl(v as "yes" | "no")}
              className="flex items-center gap-6 mb-4"
            >
              <div className="flex items-center gap-2">
                <RadioGroupItem value="yes" id="otherControl-yes" />
                <Label htmlFor="otherControl-yes" className="text-sm md:text-base text-th-gray-700 cursor-pointer mb-0">
                  Yes
                </Label>
              </div>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="no" id="otherControl-no" />
                <Label htmlFor="otherControl-no" className="text-sm md:text-base text-th-gray-700 cursor-pointer mb-0">
                  No
                </Label>
              </div>
            </RadioGroup>

            {otherControl === "yes" && (
              <div className="flex items-start gap-3 rounded-lg p-4 bg-th-gray-100 border-l-2 border-th-gray-700">
                <Info className="h-6 w-6 shrink-0 mt-0.5 text-th-gray-700" />
                <div>
                  <p className="text-sm font-medium text-th-gray-800 mb-1">
                    Info
                  </p>
                  <p className="text-sm text-th-gray-800">
                    Please provide details of any additional persons who
                    exercise control by other means in the next sections. Go to
                    your Application Dashboard and select &ldquo;Additional
                    Persons with Control&rdquo; to complete this information.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="border border-th-gray-200 px-4 md:px-6 py-6 rounded-xl bg-white flex items-center justify-between gap-4">
          <Button
            variant="link"
            size="primary"
            className="uppercase tracking-wide text-th-primary-500 hover:bg-th-primary-500/10 hover:no-underline"
          >
            Cancel
          </Button>
          <div className="flex items-center gap-3">
            <Button
              variant="outline-primary"
              size="primary"
              
            >
              Save
            </Button>
            <Button
              variant="primary"
              size="primary"
              
              onClick={() => router.push("/iom-company/corporate-director")}
            >
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
