"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { SingleValue, MultiValue, ActionMeta } from "react-select";

import { PageBreadcrumb } from "@/components/common/PageBreadcrumb";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import PageHeading from "@/components/common/PageHeading";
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

  // Tax Status card
  const [country, setCountry] = useState("");
  const [tin, setTin] = useState("");
  const [taxCodeFatca, setTaxCodeFatca] = useState<SelectOption | null>(null);
  const [taxCodeCrs, setTaxCodeCrs] = useState<SelectOption | null>(null);
  const [tinGiin, setTinGiin] = useState("");

  // Controlling Person Data card
  const [fullName, setFullName] = useState("");
  const [formerNames, setFormerNames] = useState("");
  const [premises, setPremises] = useState("");
  const [streetName, setStreetName] = useState("");
  const [city, setCity] = useState("");
  const [county, setCounty] = useState("");
  const [cpCountry, setCpCountry] = useState("");
  const [postCode, setPostCode] = useState("");
  const [jurisdictionOfTaxResidence, setJurisdictionOfTaxResidence] = useState("");
  const [taxIdentificationNumber, setTaxIdentificationNumber] = useState("");

  function handleSelectChange(setter: (v: SelectOption | null) => void) {
    return (
      newValue: SingleValue<SelectOption> | MultiValue<SelectOption>,
      _: ActionMeta<SelectOption>,
    ) => setter(newValue as SelectOption | null);
  }

  return (
    <div className="bg-background py-8">
      <div className="page-container">
        <PageBreadcrumb items={[{ label: "Tax Status" }]} />

        <PageHeading title="Tax Status" />

        {/* Tax Status card */}
        <div className="border border-th-gray-200 rounded-xl bg-white mb-4 px-4 md:px-6 py-6">
          <h2 className="text-lg md:text-xl font-medium text-th-gray-800 mb-5">
            Tax Status
          </h2>
          <div className="w-full md:max-w-[964px]">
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
            </div>
          </div>
        </div>

        {/* Controlling Person Data card */}
        <div className="border border-th-gray-200 rounded-xl bg-white mb-4 px-4 md:px-6 py-6">
          <h2 className="text-lg md:text-xl font-medium text-th-gray-800 mb-5">
            Controlling Person Data (if applicable)
          </h2>
          <div className="w-full md:max-w-[964px]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
              <div>
                <Label htmlFor="full-name">Full Name</Label>
                <Input
                  id="full-name"
                  type="text"
                  placeholder="Please enter"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="former-names">Former names / aliases (if any)</Label>
                <Input
                  id="former-names"
                  type="text"
                  placeholder="Please enter"
                  value={formerNames}
                  onChange={(e) => setFormerNames(e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="cp-premises">Premisses / Building Name &amp; No</Label>
                <Input
                  id="cp-premises"
                  type="text"
                  placeholder="Please enter"
                  value={premises}
                  onChange={(e) => setPremises(e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="cp-street">Street Name</Label>
                <Input
                  id="cp-street"
                  type="text"
                  placeholder="Please enter"
                  value={streetName}
                  onChange={(e) => setStreetName(e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="cp-city">City/Town</Label>
                <Input
                  id="cp-city"
                  type="text"
                  placeholder="Please enter"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="cp-county">County/District</Label>
                <Input
                  id="cp-county"
                  type="text"
                  placeholder="Please enter"
                  value={county}
                  onChange={(e) => setCounty(e.target.value)}
                />
              </div>

              <div>
                <Label>Country</Label>
                <CustomSelectWithIcon
                  value={cpCountry}
                  onChange={setCpCountry}
                  placeholder="Select"
                />
              </div>

              <div>
                <Label htmlFor="cp-postcode">Post Code/Zip Code</Label>
                <Input
                  id="cp-postcode"
                  type="text"
                  placeholder="Please enter"
                  value={postCode}
                  onChange={(e) => setPostCode(e.target.value)}
                />
              </div>

              <div>
                <Label>Jurisdiction of Tax Residence</Label>
                <CustomSelectWithIcon
                  value={jurisdictionOfTaxResidence}
                  onChange={setJurisdictionOfTaxResidence}
                  placeholder="Select"
                />
              </div>

              <div>
                <Label htmlFor="tax-id-number">Tax Identification Number</Label>
                <Input
                  id="tax-id-number"
                  type="text"
                  placeholder="Please enter"
                  value={taxIdentificationNumber}
                  onChange={(e) => setTaxIdentificationNumber(e.target.value)}
                />
              </div>
            </div>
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
            <Button variant="outline-primary" size="primary">
              Save
            </Button>
            <Button
              variant="primary"
              size="primary"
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
