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

const taxCodeFatcaOptions: SelectOption[] = [
  { value: "w9", label: "W-9 – US Person" },
  { value: "w8ben", label: "W-8BEN – Foreign Individual" },
  { value: "w8bene", label: "W-8BEN-E – Foreign Entity" },
  { value: "w8imy", label: "W-8IMY – Intermediary" },
  { value: "w8exp", label: "W-8EXP – Foreign Government / Tax-Exempt" },
  { value: "w8eci", label: "W-8ECI – Effectively Connected Income" },
];

const taxCodeCrsOptions: SelectOption[] = [
  { value: "resident_individual", label: "Resident Individual" },
  { value: "active_nffe", label: "Active NFFE" },
  { value: "passive_nffe", label: "Passive NFFE" },
  { value: "reporting_fi", label: "Reporting Financial Institution" },
  { value: "non_reporting_fi", label: "Non-Reporting Financial Institution" },
  { value: "other", label: "Other" },
];

export default function Page() {
  const router = useRouter();

  const [country, setCountry] = useState("");
  const [tin, setTin] = useState("");
  const [taxCodeFatca, setTaxCodeFatca] = useState<SelectOption | null>(null);
  const [taxCodeCrs, setTaxCodeCrs] = useState<SelectOption | null>(null);
  const [tinGiin, setTinGiin] = useState("");
  const [vatNo, setVatNo] = useState("");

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
              <BreadcrumbPage>Tax Status</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <h1 className="text-2xl md:text-[28px] font-normal text-th-gray-950 leading-tight mb-6">
          Tax Status
        </h1>

        <div className="border border-th-gray-200 rounded-xl bg-white mb-4 px-4 md:px-6 pt-5 pb-6">
          <h2 className="text-lg md:text-xl font-medium text-th-gray-800 mb-5">
            Tax Status
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
            <div>
              <Label>Country</Label>
              <CustomSelectWithIcon
                value={country}
                onChange={setCountry}
                placeholder="Select"
              />
            </div>

            <div>
              <Label htmlFor="tin">TIN</Label>
              <Input
                id="tin"
                type="text"
                placeholder="Please enter"
                value={tin}
                onChange={(e) => setTin(e.target.value)}
              />
            </div>

            <div>
              <Label>Tax Code FATCA</Label>
              <CustomSelect
                options={taxCodeFatcaOptions}
                value={taxCodeFatca}
                onChange={handleSelectChange(setTaxCodeFatca)}
                placeholder="Select"
              />
            </div>

            <div>
              <Label>Tax Code CRS</Label>
              <CustomSelect
                options={taxCodeCrsOptions}
                value={taxCodeCrs}
                onChange={handleSelectChange(setTaxCodeCrs)}
                placeholder="Select"
              />
            </div>

            <div>
              <Label htmlFor="tin-giin">TIN / GIIN</Label>
              <Input
                id="tin-giin"
                type="text"
                placeholder="Please enter"
                value={tinGiin}
                onChange={(e) => setTinGiin(e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="vat-no">VAT No (IOM | UK)</Label>
              <Input
                id="vat-no"
                type="text"
                placeholder="Please enter"
                value={vatNo}
                onChange={(e) => setVatNo(e.target.value)}
              />
            </div>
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
