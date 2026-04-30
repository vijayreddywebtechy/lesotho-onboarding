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

        <div className="border border-th-gray-200 rounded-xl bg-white mb-4 px-4 md:px-6 pt-5 pb-6">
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
            <p className="text-sm md:text-base text-th-gray-800 mb-4">
              Are there are other persons who exercise control by any other
              means?
            </p>

            <div className="flex items-center gap-6 mb-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="otherControl"
                  value="yes"
                  checked={otherControl === "yes"}
                  onChange={() => setOtherControl("yes")}
                  className="h-4 w-4 accent-th-primary-500 cursor-pointer"
                />
                <span className="text-sm md:text-base text-th-gray-800">
                  Yes
                </span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="otherControl"
                  value="no"
                  checked={otherControl === "no"}
                  onChange={() => setOtherControl("no")}
                  className="h-4 w-4 accent-th-primary-500 cursor-pointer"
                />
                <span className="text-sm md:text-base text-th-gray-800">
                  No
                </span>
              </label>
            </div>

            {otherControl === "yes" && (
              <div className="flex items-start gap-3 border border-th-gray-200 rounded-lg p-4 bg-th-gray-100">
                <Info className="h-5 w-5 shrink-0 mt-0.5 text-th-gray-700" />
                <div>
                  <p className="text-sm font-medium text-th-gray-800 mb-1">
                    Info
                  </p>
                  <p className="text-sm text-th-gray-600">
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
