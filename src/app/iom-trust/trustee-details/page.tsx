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
import PageHeading from "@/components/common/PageHeading";

const countOptions: SelectOption[] = Array.from({ length: 11 }, (_, i) => ({
  value: String(i),
  label: String(i),
}));

interface SubSection {
  label: string;
  expanded: boolean;
}

interface AuditorDetails {
  name: string;
  premises: string;
  streetName: string;
  city: string;
  county: string;
  country: string;
  postCode: string;
}

interface TrusteeEntity {
  id: string;
  corporateName: string;
  premises: string;
  streetName: string;
  city: string;
  county: string;
  country: string;
  postCode: string;
  dateOfIncorporation: Date | undefined;
  placeOfIncorporation: string;
  listedOnStockExchange: boolean;
  stockExchangeName: string;
  regulatedBy: string;
  bearerSharesDirect: "yes" | "no";
  bearerSharesAbility: "yes" | "no";
  numCorporateDirectors: SelectOption | null;
  numPersonalDirectors: SelectOption | null;
  numCorporateShareholders: SelectOption | null;
  numTrustShareholders: SelectOption | null;
  numPersonalShareholders: SelectOption | null;
  subSections: SubSection[];
  auditor: AuditorDetails;
  expanded: boolean;
}

function createTrustee(): TrusteeEntity {
  return {
    id: crypto.randomUUID(),
    corporateName: "",
    premises: "",
    streetName: "",
    city: "",
    county: "",
    country: "",
    postCode: "",
    dateOfIncorporation: undefined,
    placeOfIncorporation: "",
    listedOnStockExchange: true,
    stockExchangeName: "",
    regulatedBy: "",
    bearerSharesDirect: "no",
    bearerSharesAbility: "no",
    numCorporateDirectors: { value: "1", label: "1" },
    numPersonalDirectors: { value: "1", label: "1" },
    numCorporateShareholders: { value: "1", label: "1" },
    numTrustShareholders: { value: "1", label: "1" },
    numPersonalShareholders: { value: "1", label: "1" },
    subSections: [
      { label: "Corporate Director", expanded: false },
      { label: "Personal Directors and/or Authorised Signatories", expanded: false },
      { label: "Corporate Shareholder", expanded: false },
      { label: "Trust Shareholders", expanded: false },
      { label: "PersonalShareholders", expanded: false },
    ],
    auditor: {
      name: "",
      premises: "",
      streetName: "",
      city: "",
      county: "",
      country: "",
      postCode: "",
    },
    expanded: true,
  };
}

type TrusteeField = keyof Omit<TrusteeEntity, "id" | "expanded" | "subSections" | "auditor">;
type TrusteeFieldValue =
  | string
  | boolean
  | Date
  | undefined
  | SelectOption
  | null
  | "yes"
  | "no";

type AuditorField = keyof AuditorDetails;

interface TrusteeCardProps {
  trustee: TrusteeEntity;
  index: number;
  canDelete: boolean;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onChange: (id: string, field: TrusteeField, value: TrusteeFieldValue) => void;
  onAuditorChange: (id: string, field: AuditorField, value: string) => void;
  onSubSectionToggle: (id: string, sectionIndex: number) => void;
}

function SubSectionRow({
  section,
  count,
  onToggle,
}: {
  section: SubSection;
  count: number;
  onToggle: () => void;
}) {
  return (
    <div className="border border-th-gray-200 rounded-xl px-4 md:px-6 py-4 flex items-center justify-between mb-3">
      <span className="text-base font-medium text-th-gray-800">
        {section.label} - {count}
      </span>
      <button
        type="button"
        onClick={onToggle}
        className="flex h-9 w-9 items-center justify-center rounded-lg border border-th-gray-400 text-th-gray-600 hover:border-th-primary-500 hover:text-th-primary-500 transition-colors"
        aria-label={section.expanded ? "Collapse" : "Expand"}
      >
        {section.expanded ? (
          <ChevronUp className="h-5 w-5" />
        ) : (
          <ChevronDown className="h-5 w-5" />
        )}
      </button>
    </div>
  );
}

function TrusteeCard({
  trustee,
  index,
  canDelete,
  onToggle,
  onDelete,
  onChange,
  onAuditorChange,
  onSubSectionToggle,
}: TrusteeCardProps) {
  function sel(field: TrusteeField) {
    return (
      newValue: SingleValue<SelectOption> | MultiValue<SelectOption>,
      _: ActionMeta<SelectOption>,
    ) => onChange(trustee.id, field, newValue as SelectOption | null);
  }

  const sectionCounts = [
    Number(trustee.numCorporateDirectors?.value ?? 1),
    Number(trustee.numPersonalDirectors?.value ?? 1),
    Number(trustee.numCorporateShareholders?.value ?? 1),
    Number(trustee.numTrustShareholders?.value ?? 1),
    Number(trustee.numPersonalShareholders?.value ?? 1),
  ];

  return (
    <div className="border border-th-gray-200 rounded-xl bg-white mb-4 px-4 md:px-6 py-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg md:text-xl font-medium text-th-gray-800">
          Trustee Details
          {index > 0 && (
            <span className="ml-2 text-base font-normal text-th-gray-500">
              #{index + 1}
            </span>
          )}
        </h2>
        <button
          type="button"
          onClick={() => onToggle(trustee.id)}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-th-primary-500 text-th-primary-500 hover:bg-th-primary-500 hover:text-white transition-colors"
          aria-label={trustee.expanded ? "Collapse" : "Expand"}
        >
          {trustee.expanded ? (
            <ChevronUp className="h-6 w-6" />
          ) : (
            <ChevronDown className="h-6 w-6" />
          )}
        </button>
      </div>

      {trustee.expanded && (
        <>
          {/* Address fields */}
          <div className="w-full md:max-w-[964px]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5 mt-5">
              <div>
                <Label htmlFor={`${trustee.id}-corp-name`}>
                  Trustee / nominee corporate name (acting as trustee)
                </Label>
                <Input
                  id={`${trustee.id}-corp-name`}
                  type="text"
                  placeholder="Please enter"
                  value={trustee.corporateName}
                  onChange={(e) => onChange(trustee.id, "corporateName", e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor={`${trustee.id}-premises`}>
                  Premisses / Building Name &amp; No
                </Label>
                <Input
                  id={`${trustee.id}-premises`}
                  type="text"
                  placeholder="Please enter"
                  value={trustee.premises}
                  onChange={(e) => onChange(trustee.id, "premises", e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor={`${trustee.id}-street`}>Street Name</Label>
                <Input
                  id={`${trustee.id}-street`}
                  type="text"
                  placeholder="Please enter"
                  value={trustee.streetName}
                  onChange={(e) => onChange(trustee.id, "streetName", e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor={`${trustee.id}-city`}>City/Town</Label>
                <Input
                  id={`${trustee.id}-city`}
                  type="text"
                  placeholder="Please enter"
                  value={trustee.city}
                  onChange={(e) => onChange(trustee.id, "city", e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor={`${trustee.id}-county`}>County/District</Label>
                <Input
                  id={`${trustee.id}-county`}
                  type="text"
                  placeholder="Please enter"
                  value={trustee.county}
                  onChange={(e) => onChange(trustee.id, "county", e.target.value)}
                />
              </div>

              <div>
                <Label>Country</Label>
                <CustomSelectWithIcon
                  value={trustee.country}
                  onChange={(v) => onChange(trustee.id, "country", v)}
                  placeholder="Select"
                />
              </div>

              <div>
                <Label htmlFor={`${trustee.id}-postcode`}>Post Code/Zip Code</Label>
                <Input
                  id={`${trustee.id}-postcode`}
                  type="text"
                  placeholder="Please enter"
                  value={trustee.postCode}
                  onChange={(e) => onChange(trustee.id, "postCode", e.target.value)}
                />
              </div>

              <div>
                <Label>Date of incorporation</Label>
                <DatePicker
                  value={trustee.dateOfIncorporation}
                  onChange={(d) => onChange(trustee.id, "dateOfIncorporation", d)}
                  placeholder="Select"
                />
              </div>

              <div>
                <Label>Place of incorporation</Label>
                <CustomSelectWithIcon
                  value={trustee.placeOfIncorporation}
                  onChange={(v) => onChange(trustee.id, "placeOfIncorporation", v)}
                  placeholder="Select"
                />
              </div>
            </div>
          </div>

          <hr className="border-th-gray-200 my-6" />

          {/* Stock exchange */}
          <div className="w-full md:max-w-[964px]">
            <label className="flex items-center gap-2 cursor-pointer w-fit mb-5">
              <Checkbox
                checked={trustee.listedOnStockExchange}
                onCheckedChange={(v) =>
                  onChange(trustee.id, "listedOnStockExchange", v === true)
                }
              />
              <span className="text-sm text-th-gray-800">
                Listed on Recognized Stock Exchange
              </span>
            </label>

            {trustee.listedOnStockExchange && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                <div>
                  <Label htmlFor={`${trustee.id}-exchange-name`}>
                    Name of Recognized Stock Exchange
                  </Label>
                  <Input
                    id={`${trustee.id}-exchange-name`}
                    type="text"
                    placeholder="Please enter"
                    value={trustee.stockExchangeName}
                    onChange={(e) =>
                      onChange(trustee.id, "stockExchangeName", e.target.value)
                    }
                  />
                </div>

                <div>
                  <Label htmlFor={`${trustee.id}-regulated-by`}>Regulated By</Label>
                  <Input
                    id={`${trustee.id}-regulated-by`}
                    type="text"
                    placeholder="Please enter"
                    value={trustee.regulatedBy}
                    onChange={(e) =>
                      onChange(trustee.id, "regulatedBy", e.target.value)
                    }
                  />
                </div>
              </div>
            )}
          </div>

          <hr className="border-th-gray-200 my-6" />

          {/* Bearer shares */}
          <div className="w-full md:max-w-[964px] flex flex-col gap-6">
            <div>
              <p className="text-sm text-th-gray-800 mb-3">
                Does the company directly or indirectly have bearer shares in the ownership chain?
              </p>
              <div className="flex items-center gap-6">
                {(["yes", "no"] as const).map((val) => (
                  <label key={val} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name={`${trustee.id}-bearer-direct`}
                      value={val}
                      checked={trustee.bearerSharesDirect === val}
                      onChange={() => onChange(trustee.id, "bearerSharesDirect", val)}
                      className="accent-th-primary-500 h-4 w-4"
                    />
                    <span className="text-sm text-th-gray-800 capitalize">{val}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm text-th-gray-800 mb-3">
                Does the Company, or any part of the Structure that ultimately owns the Company,
                have the ability to issue bearer shares, even where this ability if not currently
                being exercised?
              </p>
              <div className="flex items-center gap-6">
                {(["yes", "no"] as const).map((val) => (
                  <label key={val} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name={`${trustee.id}-bearer-ability`}
                      value={val}
                      checked={trustee.bearerSharesAbility === val}
                      onChange={() => onChange(trustee.id, "bearerSharesAbility", val)}
                      className="accent-th-primary-500 h-4 w-4"
                    />
                    <span className="text-sm text-th-gray-800 capitalize">{val}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <hr className="border-th-gray-200 my-6" />

          {/* Count dropdowns */}
          <div className="w-full md:max-w-[964px]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
              <div>
                <Label>How many Corporate Directors of the Trustee</Label>
                <CustomSelect
                  options={countOptions}
                  value={trustee.numCorporateDirectors}
                  onChange={sel("numCorporateDirectors")}
                  placeholder="Please enter"
                />
              </div>

              <div>
                <Label>
                  How many Personal Directors and/or Authorised Signatories of the Trustee
                </Label>
                <CustomSelect
                  options={countOptions}
                  value={trustee.numPersonalDirectors}
                  onChange={sel("numPersonalDirectors")}
                  placeholder="Please enter"
                />
              </div>

              <div>
                <Label>How many Corporate Shareholders of the Trustee</Label>
                <CustomSelect
                  options={countOptions}
                  value={trustee.numCorporateShareholders}
                  onChange={sel("numCorporateShareholders")}
                  placeholder="Please enter"
                />
              </div>

              <div>
                <Label>How many Trust Shareholders of the Trustee</Label>
                <CustomSelect
                  options={countOptions}
                  value={trustee.numTrustShareholders}
                  onChange={sel("numTrustShareholders")}
                  placeholder="Please enter"
                />
              </div>

              <div>
                <Label>How many PersonalShareholders of the Trustee</Label>
                <CustomSelect
                  options={countOptions}
                  value={trustee.numPersonalShareholders}
                  onChange={sel("numPersonalShareholders")}
                  placeholder="Please enter"
                />
              </div>
            </div>
          </div>

          {/* Sub-sections */}
          <div className="mt-6">
            {trustee.subSections.map((section, sIdx) => (
              <SubSectionRow
                key={section.label}
                section={section}
                count={sectionCounts[sIdx]}
                onToggle={() => onSubSectionToggle(trustee.id, sIdx)}
              />
            ))}
          </div>

          {/* Auditor details */}
          <div className="mt-6">
            <h3 className="text-base md:text-lg font-medium text-th-gray-800 mb-5">
              Auditor details
            </h3>
            <div className="w-full md:max-w-[964px]">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                <div>
                  <Label htmlFor={`${trustee.id}-aud-name`}>Auditor Name</Label>
                  <Input
                    id={`${trustee.id}-aud-name`}
                    type="text"
                    placeholder="Please enter"
                    value={trustee.auditor.name}
                    onChange={(e) => onAuditorChange(trustee.id, "name", e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor={`${trustee.id}-aud-premises`}>
                    Premisses / Building Name &amp; No
                  </Label>
                  <Input
                    id={`${trustee.id}-aud-premises`}
                    type="text"
                    placeholder="Please enter"
                    value={trustee.auditor.premises}
                    onChange={(e) => onAuditorChange(trustee.id, "premises", e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor={`${trustee.id}-aud-street`}>Street Name</Label>
                  <Input
                    id={`${trustee.id}-aud-street`}
                    type="text"
                    placeholder="Please enter"
                    value={trustee.auditor.streetName}
                    onChange={(e) => onAuditorChange(trustee.id, "streetName", e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor={`${trustee.id}-aud-city`}>City/Town</Label>
                  <Input
                    id={`${trustee.id}-aud-city`}
                    type="text"
                    placeholder="Please enter"
                    value={trustee.auditor.city}
                    onChange={(e) => onAuditorChange(trustee.id, "city", e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor={`${trustee.id}-aud-county`}>County/District</Label>
                  <Input
                    id={`${trustee.id}-aud-county`}
                    type="text"
                    placeholder="Please enter"
                    value={trustee.auditor.county}
                    onChange={(e) => onAuditorChange(trustee.id, "county", e.target.value)}
                  />
                </div>

                <div>
                  <Label>Country</Label>
                  <CustomSelectWithIcon
                    value={trustee.auditor.country}
                    onChange={(v) => onAuditorChange(trustee.id, "country", v)}
                    placeholder="Select"
                  />
                </div>

                <div>
                  <Label htmlFor={`${trustee.id}-aud-postcode`}>Post Code/Zip Code</Label>
                  <Input
                    id={`${trustee.id}-aud-postcode`}
                    type="text"
                    placeholder="Please enter"
                    value={trustee.auditor.postCode}
                    onChange={(e) => onAuditorChange(trustee.id, "postCode", e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>

          {canDelete && (
            <div className="flex justify-end mt-8">
              <button
                type="button"
                onClick={() => onDelete(trustee.id)}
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

export default function Page() {
  const router = useRouter();
  const [trustees, setTrustees] = useState<TrusteeEntity[]>([createTrustee()]);

  function handleToggle(id: string) {
    setTrustees((prev) =>
      prev.map((t) => (t.id === id ? { ...t, expanded: !t.expanded } : t)),
    );
  }

  function handleDelete(id: string) {
    setTrustees((prev) => prev.filter((t) => t.id !== id));
  }

  function handleChange(id: string, field: TrusteeField, value: TrusteeFieldValue) {
    setTrustees((prev) =>
      prev.map((t) => (t.id === id ? { ...t, [field]: value } : t)),
    );
  }

  function handleAuditorChange(id: string, field: AuditorField, value: string) {
    setTrustees((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, auditor: { ...t.auditor, [field]: value } } : t,
      ),
    );
  }

  function handleSubSectionToggle(id: string, sectionIndex: number) {
    setTrustees((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const updated = t.subSections.map((s, i) =>
          i === sectionIndex ? { ...s, expanded: !s.expanded } : s,
        );
        return { ...t, subSections: updated };
      }),
    );
  }

  return (
    <div className="bg-background py-8">
      <div className="page-container">
        <PageBreadcrumb items={[{ label: "Trustee Details" }]} />

        <PageHeading title="Trustee Details" />

        {trustees.map((trustee, index) => (
          <TrusteeCard
            key={trustee.id}
            trustee={trustee}
            index={index}
            canDelete={trustees.length > 1}
            onToggle={handleToggle}
            onDelete={handleDelete}
            onChange={handleChange}
            onAuditorChange={handleAuditorChange}
            onSubSectionToggle={handleSubSectionToggle}
          />
        ))}

        <div className="mb-10">
          <Button
            variant="primary"
            size="primary"
            className="uppercase tracking-wide gap-2"
            onClick={() => setTrustees((prev) => [...prev, createTrustee()])}
          >
            <CirclePlus className="size-6" strokeWidth={1.5} />
            Add Trustee / Nominee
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
              onClick={() => router.push("/iom-trust/auditor-details")}
            >
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
