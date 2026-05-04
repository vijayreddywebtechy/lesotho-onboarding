"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronUp, ChevronDown, CirclePlus } from "lucide-react";
import type { SingleValue, MultiValue, ActionMeta } from "react-select";

import { PageBreadcrumb } from "@/components/common/PageBreadcrumb";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import CustomSelect, { type SelectOption } from "@/components/common/CustomSelect";
import { CustomSelectWithIcon } from "@/components/common/CustomSelectWithIcon";
import { DatePicker } from "@/components/common/DatePicker";
import { CurrencyInput } from "@/components/common/CurrencyInput";
import PageHeading from "@/components/common/PageHeading";

const titleOptions: SelectOption[] = [
  { value: "mr", label: "Mr" },
  { value: "mrs", label: "Mrs" },
  { value: "ms", label: "Ms" },
  { value: "miss", label: "Miss" },
  { value: "dr", label: "Dr" },
  { value: "prof", label: "Prof" },
  { value: "rev", label: "Rev" },
];

const primaryRoleOptions: SelectOption[] = [
  { value: "settlor", label: "Settlor" },
  { value: "trustee", label: "Trustee" },
  { value: "protector", label: "Protector" },
  { value: "beneficiary", label: "Beneficiary" },
  { value: "ubo", label: "Ultimate Beneficial Owner" },
  { value: "auth_signatory", label: "Authorised Signatory" },
  { value: "other", label: "Other" },
];

const fundsOriginOptions: SelectOption[] = [
  { value: "employment", label: "Employment Income" },
  { value: "business", label: "Business Income" },
  { value: "inheritance", label: "Inheritance" },
  { value: "investment", label: "Investment Returns" },
  { value: "gift", label: "Gift" },
  { value: "property", label: "Property Sale" },
  { value: "other", label: "Other" },
];

interface SettlorEntity {
  id: string;
  title: SelectOption | null;
  firstName: string;
  middleName: string;
  surname: string;
  formerName: string;
  premises: string;
  streetName: string;
  city: string;
  county: string;
  country: string;
  postCode: string;
  dateOfBirth: Date | undefined;
  nationality: string;
  uniqueIdNumber: string;
  primaryRole: SelectOption | null;
  ownershipPercentage: string;
  taxIdNumber: string;
  politicallyExposed: boolean;
  commerciallyExposed: boolean;
  wealthCurrency: string;
  wealthValue: string;
  fundsOriginCategory: SelectOption | null;
  fundsOriginNarrative: string;
  chronologicalJourney: string;
  expanded: boolean;
}

function createSettlor(): SettlorEntity {
  return {
    id: crypto.randomUUID(),
    title: null,
    firstName: "",
    middleName: "",
    surname: "",
    formerName: "",
    premises: "",
    streetName: "",
    city: "",
    county: "",
    country: "",
    postCode: "",
    dateOfBirth: undefined,
    nationality: "",
    uniqueIdNumber: "",
    primaryRole: null,
    ownershipPercentage: "",
    taxIdNumber: "",
    politicallyExposed: false,
    commerciallyExposed: false,
    wealthCurrency: "USD",
    wealthValue: "",
    fundsOriginCategory: null,
    fundsOriginNarrative: "",
    chronologicalJourney: "",
    expanded: true,
  };
}

type SettlorField = keyof Omit<SettlorEntity, "id" | "expanded">;
type SettlorFieldValue = string | boolean | Date | undefined | SelectOption | null;

interface SettlorCardProps {
  settlor: SettlorEntity;
  index: number;
  canDelete: boolean;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onChange: (id: string, field: SettlorField, value: SettlorFieldValue) => void;
}

function SettlorCard({ settlor, index, canDelete, onToggle, onDelete, onChange }: SettlorCardProps) {
  function sel(field: SettlorField) {
    return (
      newValue: SingleValue<SelectOption> | MultiValue<SelectOption>,
      _: ActionMeta<SelectOption>,
    ) => onChange(settlor.id, field, newValue as SelectOption | null);
  }

  return (
    <div className="border border-th-gray-200 rounded-xl bg-white mb-4 px-4 md:px-6 py-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg md:text-xl font-medium text-th-gray-800">
          Settlor Details
          {index > 0 && (
            <span className="ml-2 text-base font-normal text-th-gray-500">
              #{index + 1}
            </span>
          )}
        </h2>
        <button
          type="button"
          onClick={() => onToggle(settlor.id)}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-th-primary-500 text-th-primary-500 hover:bg-th-primary-500 hover:text-white transition-colors"
          aria-label={settlor.expanded ? "Collapse" : "Expand"}
        >
          {settlor.expanded ? (
            <ChevronUp className="h-6 w-6" />
          ) : (
            <ChevronDown className="h-6 w-6" />
          )}
        </button>
      </div>

      {settlor.expanded && (
        <>
          {/* Personal info + address */}
          <div className="w-full md:max-w-[964px]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5 mt-5">
              <div className="flex items-end gap-3">
                <div className="w-28 shrink-0">
                  <Label>Title</Label>
                  <CustomSelect
                    options={titleOptions}
                    value={settlor.title}
                    onChange={sel("title")}
                    placeholder="Select"
                  />
                </div>
                <div className="flex-1">
                  <Label htmlFor={`${settlor.id}-first-name`}>First Name</Label>
                  <Input
                    id={`${settlor.id}-first-name`}
                    type="text"
                    placeholder="Please enter"
                    value={settlor.firstName}
                    onChange={(e) => onChange(settlor.id, "firstName", e.target.value)}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor={`${settlor.id}-middle-name`}>Middle Name</Label>
                <Input
                  id={`${settlor.id}-middle-name`}
                  type="text"
                  placeholder="Please enter"
                  value={settlor.middleName}
                  onChange={(e) => onChange(settlor.id, "middleName", e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor={`${settlor.id}-surname`}>Surname</Label>
                <Input
                  id={`${settlor.id}-surname`}
                  type="text"
                  placeholder="Please enter"
                  value={settlor.surname}
                  onChange={(e) => onChange(settlor.id, "surname", e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor={`${settlor.id}-former-name`}>
                  Former name, such as maiden name or name previously used - please state if none
                </Label>
                <Input
                  id={`${settlor.id}-former-name`}
                  type="text"
                  placeholder="Please enter"
                  value={settlor.formerName}
                  onChange={(e) => onChange(settlor.id, "formerName", e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor={`${settlor.id}-premises`}>Premisses / Building Name &amp; No</Label>
                <Input
                  id={`${settlor.id}-premises`}
                  type="text"
                  placeholder="Please enter"
                  value={settlor.premises}
                  onChange={(e) => onChange(settlor.id, "premises", e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor={`${settlor.id}-street`}>Street Name</Label>
                <Input
                  id={`${settlor.id}-street`}
                  type="text"
                  placeholder="Please enter"
                  value={settlor.streetName}
                  onChange={(e) => onChange(settlor.id, "streetName", e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor={`${settlor.id}-city`}>City/Town</Label>
                <Input
                  id={`${settlor.id}-city`}
                  type="text"
                  placeholder="Please enter"
                  value={settlor.city}
                  onChange={(e) => onChange(settlor.id, "city", e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor={`${settlor.id}-county`}>County/District</Label>
                <Input
                  id={`${settlor.id}-county`}
                  type="text"
                  placeholder="Please enter"
                  value={settlor.county}
                  onChange={(e) => onChange(settlor.id, "county", e.target.value)}
                />
              </div>

              <div>
                <Label>Country</Label>
                <CustomSelectWithIcon
                  value={settlor.country}
                  onChange={(v) => onChange(settlor.id, "country", v)}
                  placeholder="Select"
                />
              </div>

              <div>
                <Label htmlFor={`${settlor.id}-postcode`}>Post Code/Zip Code</Label>
                <Input
                  id={`${settlor.id}-postcode`}
                  type="text"
                  placeholder="Please enter"
                  value={settlor.postCode}
                  onChange={(e) => onChange(settlor.id, "postCode", e.target.value)}
                />
              </div>
            </div>
          </div>

          <hr className="border-th-gray-200 my-6" />

          {/* Identity */}
          <div className="w-full md:max-w-[964px]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
              <div>
                <Label>Date of birth</Label>
                <DatePicker
                  value={settlor.dateOfBirth}
                  onChange={(d) => onChange(settlor.id, "dateOfBirth", d)}
                  placeholder="Select"
                />
              </div>

              <div>
                <Label>Nationality</Label>
                <CustomSelectWithIcon
                  value={settlor.nationality}
                  onChange={(v) => onChange(settlor.id, "nationality", v)}
                  placeholder="Select"
                />
              </div>

              <div>
                <Label htmlFor={`${settlor.id}-uid`}>Unique Identification Number</Label>
                <Input
                  id={`${settlor.id}-uid`}
                  type="text"
                  placeholder="Please enter"
                  value={settlor.uniqueIdNumber}
                  onChange={(e) => onChange(settlor.id, "uniqueIdNumber", e.target.value)}
                />
              </div>
            </div>
          </div>

          <hr className="border-th-gray-200 my-6" />

          {/* Role */}
          <div className="w-full md:max-w-[964px]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
              <div>
                <Label>Primary Role</Label>
                <CustomSelect
                  options={primaryRoleOptions}
                  value={settlor.primaryRole}
                  onChange={sel("primaryRole")}
                  placeholder="Please enter"
                />
              </div>

              <div>
                <Label htmlFor={`${settlor.id}-ownership`}>Ownership percentage</Label>
                <Input
                  id={`${settlor.id}-ownership`}
                  type="text"
                  placeholder="Please enter"
                  value={settlor.ownershipPercentage}
                  onChange={(e) => onChange(settlor.id, "ownershipPercentage", e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor={`${settlor.id}-tax-id`}>Tax Identification Number</Label>
                <Input
                  id={`${settlor.id}-tax-id`}
                  type="text"
                  placeholder="Please enter"
                  value={settlor.taxIdNumber}
                  onChange={(e) => onChange(settlor.id, "taxIdNumber", e.target.value)}
                />
              </div>
            </div>
          </div>

          <hr className="border-th-gray-200 my-6" />

          {/* Exposure checkboxes */}
          <div className="flex flex-col gap-3">
            <label className="flex items-center gap-2 cursor-pointer w-fit">
              <Checkbox
                checked={settlor.politicallyExposed}
                onCheckedChange={(v) => onChange(settlor.id, "politicallyExposed", v === true)}
              />
              <span className="text-sm text-th-gray-800">Politically Exposed Person</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer w-fit">
              <Checkbox
                checked={settlor.commerciallyExposed}
                onCheckedChange={(v) => onChange(settlor.id, "commerciallyExposed", v === true)}
              />
              <span className="text-sm text-th-gray-800">Commercially Exposed Person</span>
            </label>
          </div>

          <hr className="border-th-gray-200 my-6" />

          {/* Source of Wealth */}
          <div className="w-full md:max-w-[964px]">
            <h3 className="text-base md:text-lg font-medium text-th-gray-800 mb-5">
              Source of Wealth
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
              <div>
                <Label>Overall wealth value</Label>
                <CurrencyInput
                  currency={settlor.wealthCurrency}
                  onCurrencyChange={(v) => onChange(settlor.id, "wealthCurrency", v)}
                  value={settlor.wealthValue}
                  onValueChange={(v) => onChange(settlor.id, "wealthValue", v)}
                />
              </div>

              <div>
                <Label>Funds origin category</Label>
                <CustomSelect
                  options={fundsOriginOptions}
                  value={settlor.fundsOriginCategory}
                  onChange={sel("fundsOriginCategory")}
                  placeholder="Select"
                />
              </div>

              <div className="md:col-span-2">
                <Label htmlFor={`${settlor.id}-funds-narrative`}>
                  Provide detail (funds origin narrative)
                </Label>
                <textarea
                  id={`${settlor.id}-funds-narrative`}
                  rows={4}
                  placeholder="Please enter"
                  value={settlor.fundsOriginNarrative}
                  onChange={(e) => onChange(settlor.id, "fundsOriginNarrative", e.target.value)}
                  className="flex w-full rounded-lg border border-th-gray-600 hover:border-th-primary-500 focus:border-th-primary-500 focus:outline-none bg-white px-3 py-2 text-sm text-th-gray-800 placeholder:text-th-gray-600 placeholder:text-sm md:placeholder:text-base md:text-base resize-none"
                />
              </div>

              <div className="md:col-span-2">
                <Label htmlFor={`${settlor.id}-chronological`}>
                  Full Chronological Journey to Wealth
                </Label>
                <textarea
                  id={`${settlor.id}-chronological`}
                  rows={4}
                  placeholder="Please enter"
                  value={settlor.chronologicalJourney}
                  onChange={(e) => onChange(settlor.id, "chronologicalJourney", e.target.value)}
                  className="flex w-full rounded-lg border border-th-gray-600 hover:border-th-primary-500 focus:border-th-primary-500 focus:outline-none bg-white px-3 py-2 text-sm text-th-gray-800 placeholder:text-th-gray-600 placeholder:text-sm md:placeholder:text-base md:text-base resize-none"
                />
              </div>
            </div>
          </div>

          {canDelete && (
            <div className="flex justify-end mt-8">
              <button
                type="button"
                onClick={() => onDelete(settlor.id)}
                className="text-sm font-medium uppercase tracking-wide text-th-gray-700 hover:text-destructive transition-colors"
              >
                Delete
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

interface Props {
  title: string;
  nextRoute: string;
}

export default function SettlorDetailsContent({ title, nextRoute }: Props) {
  const router = useRouter();
  const [settlors, setSettlors] = useState<SettlorEntity[]>([createSettlor()]);

  function handleToggle(id: string) {
    setSettlors((prev) =>
      prev.map((s) => (s.id === id ? { ...s, expanded: !s.expanded } : s)),
    );
  }

  function handleDelete(id: string) {
    setSettlors((prev) => prev.filter((s) => s.id !== id));
  }

  function handleChange(id: string, field: SettlorField, value: SettlorFieldValue) {
    setSettlors((prev) =>
      prev.map((s) => (s.id === id ? { ...s, [field]: value } : s)),
    );
  }

  return (
    <div className="bg-background py-8">
      <div className="page-container">
        <PageBreadcrumb items={[{ label: title }]} />

        <PageHeading title={title} />

        {settlors.map((settlor, index) => (
          <SettlorCard
            key={settlor.id}
            settlor={settlor}
            index={index}
            canDelete={settlors.length > 1}
            onToggle={handleToggle}
            onDelete={handleDelete}
            onChange={handleChange}
          />
        ))}

        <div className="mb-10">
          <Button
            variant="primary"
            size="primary"
            className="uppercase tracking-wide gap-2"
            onClick={() => setSettlors((prev) => [...prev, createSettlor()])}
          >
            <CirclePlus className="size-6" strokeWidth={1.5} />
            Add Settlor
          </Button>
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
              onClick={() => router.push(nextRoute)}
            >
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
