"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { SingleValue, MultiValue, ActionMeta } from "react-select";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import CustomSelect, { type SelectOption } from "@/components/common/CustomSelect";
import { CustomSelectWithIcon } from "@/components/common/CustomSelectWithIcon";
import { DatePicker } from "@/components/common/DatePicker";

const legalPersonOptions: SelectOption[] = [
  { value: "company", label: "Company" },
  { value: "trust", label: "Trust" },
  { value: "partnership", label: "Partnership" },
  { value: "sole_proprietorship", label: "Sole Proprietorship" },
  { value: "ngo", label: "NGO / Non-Profit" },
];

const provisionOptions: SelectOption[] = [
  { value: "companies_act", label: "Companies Act" },
  { value: "trust_deed", label: "Trust Deed" },
  { value: "partnership_agreement", label: "Partnership Agreement" },
  { value: "other", label: "Other" },
];

export default function Page() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [tradingName, setTradingName] = useState("");
  const [legalPerson, setLegalPerson] = useState<SelectOption | null>(null);
  const [jurisdiction, setJurisdiction] = useState("");
  const [countryOfIncorporation, setCountryOfIncorporation] = useState("");
  const [provision, setProvision] = useState<SelectOption | null>(null);
  const [companyNumber, setCompanyNumber] = useState("");
  const [dateOfIncorporation, setDateOfIncorporation] = useState<Date | undefined>(undefined);

  function handleLegalPersonChange(
    newValue: SingleValue<SelectOption> | MultiValue<SelectOption>,
    _actionMeta: ActionMeta<SelectOption>
  ) {
    setLegalPerson(newValue as SelectOption | null);
  }

  function handleProvisionChange(
    newValue: SingleValue<SelectOption> | MultiValue<SelectOption>,
    _actionMeta: ActionMeta<SelectOption>
  ) {
    setProvision(newValue as SelectOption | null);
  }

  return (
    <div className="bg-background py-8">
      <div className="page-container">
        {/* Breadcrumb */}
        <Breadcrumb className="mb-4">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Entity/Organisation Detail</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        {/* Page Title */}
        <h1 className="text-2xl md:text-[28px] font-normal text-th-gray-950 leading-tight mb-6">
          Entity/Organisation Details
        </h1>

        {/* Form Card */}
        <div className="border border-th-gray-200 rounded-2xl bg-white mb-4 px-4 md:px-6 py-6">
          <h2 className="text-lg md:text-xl font-medium text-th-gray-800 mb-5">
            Entity/Organisation Details
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
            {/* Name */}
            <div>
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                type="text"
                placeholder="Please enter"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            {/* Trading Name */}
            <div>
              <Label htmlFor="trading-name">Trading Name</Label>
              <Input
                id="trading-name"
                type="text"
                placeholder="Please enter"
                value={tradingName}
                onChange={(e) => setTradingName(e.target.value)}
              />
            </div>

            {/* Type of Legal Person */}
            <div>
              <Label>Type of Legal Person</Label>
              <CustomSelect
                options={legalPersonOptions}
                value={legalPerson}
                onChange={handleLegalPersonChange}
                placeholder="Select"
              />
            </div>

            {/* Jurisdiction */}
            <div>
              <Label>Jurisdiction</Label>
              <CustomSelectWithIcon
                value={jurisdiction}
                onChange={setJurisdiction}
                placeholder="Select"
              />
            </div>

            {/* Country of Incorporation */}
            <div>
              <Label>Country of Incorporation</Label>
              <CustomSelectWithIcon
                value={countryOfIncorporation}
                onChange={setCountryOfIncorporation}
                placeholder="Select"
              />
            </div>

            {/* Provision Incorporated Under */}
            <div>
              <Label>Provision Incorporated Under</Label>
              <CustomSelect
                options={provisionOptions}
                value={provision}
                onChange={handleProvisionChange}
                placeholder="Select"
              />
            </div>

            {/* Company Number */}
            <div>
              <Label htmlFor="company-number">Company Number</Label>
              <Input
                id="company-number"
                type="text"
                placeholder="Please enter"
                value={companyNumber}
                onChange={(e) => setCompanyNumber(e.target.value)}
              />
            </div>

            {/* Date of Incorporation */}
            <div>
              <Label>Date of Incorporation</Label>
              <DatePicker
                value={dateOfIncorporation}
                onChange={setDateOfIncorporation}
                placeholder="Select"
              />
            </div>
          </div>
        </div>

        {/* Action Bar */}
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
              variant="outline"
              size="primary"
              className="uppercase tracking-wide border-th-primary-500 text-th-primary-500 bg-transparent hover:bg-th-primary-700 hover:text-white hover:border-th-primary-700 aria-expanded:bg-th-primary-500 aria-expanded:text-white"
            >
              Save
            </Button>
            <Button
              variant="primary"
              size="primary"
              
              onClick={() => router.push("/iom-company/address-details")}
            >
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
