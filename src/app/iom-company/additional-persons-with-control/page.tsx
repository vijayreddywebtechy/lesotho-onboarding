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
import CustomSelect, {
  type SelectOption,
} from "@/components/common/CustomSelect";
import { CustomSelectWithIcon } from "@/components/common/CustomSelectWithIcon";
import { DatePicker } from "@/components/common/DatePicker";

const titleOptions: SelectOption[] = [
  { value: "mr", label: "Mr" },
  { value: "mrs", label: "Mrs" },
  { value: "ms", label: "Ms" },
  { value: "miss", label: "Miss" },
  { value: "dr", label: "Dr" },
  { value: "prof", label: "Prof" },
  { value: "rev", label: "Rev" },
];

const roleOptions: SelectOption[] = [
  { value: "director", label: "Director" },
  { value: "signatory", label: "Signatory" },
  { value: "ubo", label: "Ultimate Beneficial Owner" },
  { value: "auth_signatory", label: "Authorised Signatory" },
  { value: "shareholder", label: "Shareholder" },
  { value: "poa", label: "Power of Attorney" },
  { value: "trustee", label: "Trustee" },
  { value: "other", label: "Other" },
];

interface PersonEntity {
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
  secondaryRole: SelectOption | null;
  tertiaryRole: SelectOption | null;
  ownershipPercentage: string;
  taxIdNumber: string;
  politicallyExposed: boolean;
  commerciallyExposed: boolean;
  expanded: boolean;
}

function createPerson(): PersonEntity {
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
    secondaryRole: null,
    tertiaryRole: null,
    ownershipPercentage: "",
    taxIdNumber: "",
    politicallyExposed: false,
    commerciallyExposed: false,
    expanded: true,
  };
}

type PersonField = keyof Omit<PersonEntity, "id" | "expanded">;
type PersonFieldValue =
  | string
  | boolean
  | Date
  | undefined
  | SelectOption
  | null;

interface PersonCardProps {
  person: PersonEntity;
  index: number;
  cardTitle: string;
  canDelete: boolean;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onChange: (id: string, field: PersonField, value: PersonFieldValue) => void;
}

function PersonCard({
  person,
  index,
  cardTitle,
  canDelete,
  onToggle,
  onDelete,
  onChange,
}: PersonCardProps) {
  function sel(field: PersonField) {
    return (
      newValue: SingleValue<SelectOption> | MultiValue<SelectOption>,
      _: ActionMeta<SelectOption>,
    ) => onChange(person.id, field, newValue as SelectOption | null);
  }

  return (
    <div className="border border-th-gray-200 rounded-xl bg-white mb-4 px-4 md:px-6 py-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg md:text-xl font-medium text-th-gray-800">
          {cardTitle}
          {index > 0 && (
            <span className="ml-2 text-base font-normal text-th-gray-500">
              #{index + 1}
            </span>
          )}
        </h2>
        <button
          type="button"
          onClick={() => onToggle(person.id)}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-th-primary-500 text-th-primary-500 hover:border-th-primary-500 hover:bg-th-primary-500 hover:text-white transition-colors"
          aria-label={person.expanded ? "Collapse" : "Expand"}
        >
          {person.expanded ? (
            <ChevronUp className="h-6 w-6" />
          ) : (
            <ChevronDown className="h-6 w-6" />
          )}
        </button>
      </div>

      {person.expanded && (
        <>
          <div className="w-full md:max-w-[964px]">
            {/* Name row: Title + First Name | Middle Name */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5 mt-5">
              <div className="flex items-end gap-3">
                <div className="w-28 shrink-0">
                  <Label>Tittle</Label>
                  <CustomSelect
                    options={titleOptions}
                    value={person.title}
                    onChange={sel("title")}
                    placeholder="Select"
                  />
                </div>
                <div className="flex-1">
                  <Label htmlFor={`${person.id}-first-name`}>First Name</Label>
                  <Input
                    id={`${person.id}-first-name`}
                    type="text"
                    placeholder="Please enter"
                    value={person.firstName}
                    onChange={(e) =>
                      onChange(person.id, "firstName", e.target.value)
                    }
                  />
                </div>
              </div>

              <div>
                <Label htmlFor={`${person.id}-middle-name`}>Middle Name</Label>
                <Input
                  id={`${person.id}-middle-name`}
                  type="text"
                  placeholder="Please enter"
                  value={person.middleName}
                  onChange={(e) =>
                    onChange(person.id, "middleName", e.target.value)
                  }
                />
              </div>

              <div>
                <Label htmlFor={`${person.id}-surname`}>Surname</Label>
                <Input
                  id={`${person.id}-surname`}
                  type="text"
                  placeholder="Please enter"
                  value={person.surname}
                  onChange={(e) =>
                    onChange(person.id, "surname", e.target.value)
                  }
                />
              </div>

              <div>
                <Label htmlFor={`${person.id}-former-name`}>
                  Former name, such as maiden name or name previously used -
                  please state if none
                </Label>
                <Input
                  id={`${person.id}-former-name`}
                  type="text"
                  placeholder="Please enter"
                  value={person.formerName}
                  onChange={(e) =>
                    onChange(person.id, "formerName", e.target.value)
                  }
                />
              </div>
            </div>

            {/* Address */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5 mt-5">
              <div>
                <Label htmlFor={`${person.id}-premises`}>
                  Premisses / Building Name &amp; No
                </Label>
                <Input
                  id={`${person.id}-premises`}
                  type="text"
                  placeholder="Please enter"
                  value={person.premises}
                  onChange={(e) =>
                    onChange(person.id, "premises", e.target.value)
                  }
                />
              </div>

              <div>
                <Label htmlFor={`${person.id}-street`}>Street Name</Label>
                <Input
                  id={`${person.id}-street`}
                  type="text"
                  placeholder="Please enter"
                  value={person.streetName}
                  onChange={(e) =>
                    onChange(person.id, "streetName", e.target.value)
                  }
                />
              </div>

              <div>
                <Label htmlFor={`${person.id}-city`}>City/Town</Label>
                <Input
                  id={`${person.id}-city`}
                  type="text"
                  placeholder="Please enter"
                  value={person.city}
                  onChange={(e) => onChange(person.id, "city", e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor={`${person.id}-county`}>County/District</Label>
                <Input
                  id={`${person.id}-county`}
                  type="text"
                  placeholder="Please enter"
                  value={person.county}
                  onChange={(e) =>
                    onChange(person.id, "county", e.target.value)
                  }
                />
              </div>

              <div>
                <Label>Country</Label>
                <CustomSelectWithIcon
                  value={person.country}
                  onChange={(v) => onChange(person.id, "country", v)}
                  placeholder="Select"
                />
              </div>

              <div>
                <Label htmlFor={`${person.id}-postcode`}>
                  Post Code/Zip Code
                </Label>
                <Input
                  id={`${person.id}-postcode`}
                  type="text"
                  placeholder="Please enter"
                  value={person.postCode}
                  onChange={(e) =>
                    onChange(person.id, "postCode", e.target.value)
                  }
                />
              </div>
            </div>
          </div>

          <hr className="border-th-gray-200 my-6" />
          <div className="w-full md:max-w-[964px]">
            {/* DOB + Nationality + Unique ID */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
              <div>
                <Label>Date of birth</Label>
                <DatePicker
                  value={person.dateOfBirth}
                  onChange={(d) => onChange(person.id, "dateOfBirth", d)}
                  placeholder="Select"
                />
              </div>

              <div>
                <Label>Nationality</Label>
                <CustomSelectWithIcon
                  value={person.nationality}
                  onChange={(v) => onChange(person.id, "nationality", v)}
                  placeholder="Select"
                />
              </div>

              <div>
                <Label htmlFor={`${person.id}-uid`}>
                  Unique Identification Number
                </Label>
                <Input
                  id={`${person.id}-uid`}
                  type="text"
                  placeholder="Please enter"
                  value={person.uniqueIdNumber}
                  onChange={(e) =>
                    onChange(person.id, "uniqueIdNumber", e.target.value)
                  }
                />
              </div>
            </div>
          </div>

          <hr className="border-th-gray-200 my-6" />
          <div className="w-full md:max-w-[964px]">
            {/* Roles + Ownership + Tax ID */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
              <div>
                <Label>Primary Role</Label>
                <CustomSelect
                  options={roleOptions}
                  value={person.primaryRole}
                  onChange={sel("primaryRole")}
                  placeholder="Please enter"
                />
              </div>

              <div>
                <Label>Secondary Role</Label>
                <CustomSelect
                  options={roleOptions}
                  value={person.secondaryRole}
                  onChange={sel("secondaryRole")}
                  placeholder="Please enter"
                />
              </div>

              <div>
                <Label>Tertiary Role</Label>
                <CustomSelect
                  options={roleOptions}
                  value={person.tertiaryRole}
                  onChange={sel("tertiaryRole")}
                  placeholder="Please enter"
                />
              </div>

              <div>
                <Label htmlFor={`${person.id}-ownership`}>
                  Ownership percentage
                </Label>
                <Input
                  id={`${person.id}-ownership`}
                  type="text"
                  placeholder="Please enter"
                  value={person.ownershipPercentage}
                  onChange={(e) =>
                    onChange(person.id, "ownershipPercentage", e.target.value)
                  }
                />
              </div>

              <div>
                <Label htmlFor={`${person.id}-tax-id`}>
                  Tax Identification Number
                </Label>
                <Input
                  id={`${person.id}-tax-id`}
                  type="text"
                  placeholder="Please enter"
                  value={person.taxIdNumber}
                  onChange={(e) =>
                    onChange(person.id, "taxIdNumber", e.target.value)
                  }
                />
              </div>
            </div>
          </div>
          <hr className="border-th-gray-200 my-6" />

          {/* Exposure checkboxes */}
          <div className="flex flex-col gap-3">
            <label className="flex items-center gap-2 cursor-pointer w-fit">
              <Checkbox
                checked={person.politicallyExposed}
                onCheckedChange={(v) =>
                  onChange(person.id, "politicallyExposed", v === true)
                }
              />
              <span className="text-sm text-th-gray-800">
                Politically Exposed Person
              </span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer w-fit">
              <Checkbox
                checked={person.commerciallyExposed}
                onCheckedChange={(v) =>
                  onChange(person.id, "commerciallyExposed", v === true)
                }
              />
              <span className="text-sm text-th-gray-800">
                Commercially Exposed Person
              </span>
            </label>
          </div>

          {canDelete && (
            <div className="flex justify-end mt-8">
              <button
                type="button"
                onClick={() => onDelete(person.id)}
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
  const [persons, setPersons] = useState<PersonEntity[]>([createPerson()]);

  function handleToggle(id: string) {
    setPersons((prev) =>
      prev.map((p) => (p.id === id ? { ...p, expanded: !p.expanded } : p)),
    );
  }

  function handleDelete(id: string) {
    setPersons((prev) => prev.filter((p) => p.id !== id));
  }

  function handleChange(
    id: string,
    field: PersonField,
    value: PersonFieldValue,
  ) {
    setPersons((prev) =>
      prev.map((p) => (p.id === id ? { ...p, [field]: value } : p)),
    );
  }

  return (
    <div className="bg-background py-8">
      <div className="page-container">
        <PageBreadcrumb
          items={[{ label: "Additional Persons with Control" }]}
        />

        <h1 className="text-2xl md:text-[28px] font-normal text-th-gray-950 leading-tight mb-6">
          Additional Persons with Control
        </h1>

        {persons.map((person, index) => (
          <PersonCard
            key={person.id}
            person={person}
            index={index}
            cardTitle="Additional Persons with Control"
            canDelete={persons.length > 1}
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
            onClick={() => setPersons((prev) => [...prev, createPerson()])}
          >
            <CirclePlus className="size-6" strokeWidth={1.5} />
            Add Additional Persons with Control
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
              onClick={() => router.push("/iom-company/tax-status")}
            >
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
