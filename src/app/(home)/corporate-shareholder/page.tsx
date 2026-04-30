"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronUp, ChevronDown, PlusCircle } from "lucide-react";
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

const typeCategoryOptions: SelectOption[] = [
  { value: "listed", label: "Listed Company" },
  { value: "unlisted", label: "Unlisted Company" },
  { value: "trust", label: "Trust" },
  { value: "foundation", label: "Foundation" },
  { value: "partnership", label: "Partnership" },
  { value: "other", label: "Other" },
];

const uboCountOptions: SelectOption[] = Array.from({ length: 10 }, (_, i) => ({
  value: String(i + 1),
  label: String(i + 1),
}));

interface ShareholderEntity {
  id: string;
  companyName: string;
  registrationNumber: string;
  premises: string;
  streetName: string;
  city: string;
  county: string;
  country: string;
  postCode: string;
  placeOfIncorporation: string;
  dateOfIncorporation: Date | undefined;
  typeCategory: SelectOption | null;
  uboCount: SelectOption | null;
  ownershipPercentages: string[];
  expanded: boolean;
}

function createShareholder(): ShareholderEntity {
  return {
    id: crypto.randomUUID(),
    companyName: "",
    registrationNumber: "",
    premises: "",
    streetName: "",
    city: "",
    county: "",
    country: "",
    postCode: "",
    placeOfIncorporation: "",
    dateOfIncorporation: undefined,
    typeCategory: null,
    uboCount: null,
    ownershipPercentages: [],
    expanded: true,
  };
}

interface ShareholderCardProps {
  shareholder: ShareholderEntity;
  index: number;
  canDelete: boolean;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onFieldChange: (
    id: string,
    field: keyof Omit<ShareholderEntity, "id" | "expanded">,
    value: string | Date | undefined | SelectOption | null | string[],
  ) => void;
}

function ShareholderCard({
  shareholder,
  index,
  canDelete,
  onToggle,
  onDelete,
  onFieldChange,
}: ShareholderCardProps) {
  const uboCountNum = parseInt(shareholder.uboCount?.value ?? "0", 10);

  function handleUboCountChange(
    newValue: SingleValue<SelectOption> | MultiValue<SelectOption>,
    _: ActionMeta<SelectOption>,
  ) {
    const val = newValue as SelectOption | null;
    const count = parseInt(val?.value ?? "0", 10);
    onFieldChange(shareholder.id, "uboCount", val);
    onFieldChange(
      shareholder.id,
      "ownershipPercentages",
      Array.from({ length: count }, (_, i) => shareholder.ownershipPercentages[i] ?? ""),
    );
  }

  function handleOwnershipChange(index: number, value: string) {
    const updated = [...shareholder.ownershipPercentages];
    updated[index] = value;
    onFieldChange(shareholder.id, "ownershipPercentages", updated);
  }

  return (
    <div className="border border-th-gray-200 rounded-xl bg-white mb-4 px-4 md:px-6 pt-5 pb-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg md:text-xl font-medium text-th-gray-800">
          Corporate Shareholder (Entity)
          {index > 0 && (
            <span className="ml-2 text-base font-normal text-th-gray-500">
              #{index + 1}
            </span>
          )}
        </h2>
        <button
          type="button"
          onClick={() => onToggle(shareholder.id)}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-th-gray-200 text-th-gray-700 hover:border-th-primary-500 hover:text-th-primary-500 transition-colors"
          aria-label={shareholder.expanded ? "Collapse" : "Expand"}
        >
          {shareholder.expanded ? (
            <ChevronUp className="h-4 w-4" />
          ) : (
            <ChevronDown className="h-4 w-4" />
          )}
        </button>
      </div>

      {shareholder.expanded && (
        <>
          {/* Address fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5 mt-5">
            <div>
              <Label htmlFor={`${shareholder.id}-company-name`}>
                Company name
              </Label>
              <Input
                id={`${shareholder.id}-company-name`}
                type="text"
                placeholder="Please enter"
                value={shareholder.companyName}
                onChange={(e) =>
                  onFieldChange(shareholder.id, "companyName", e.target.value)
                }
              />
            </div>

            <div>
              <Label htmlFor={`${shareholder.id}-reg-number`}>
                Registration number
              </Label>
              <Input
                id={`${shareholder.id}-reg-number`}
                type="text"
                placeholder="Please enter"
                value={shareholder.registrationNumber}
                onChange={(e) =>
                  onFieldChange(
                    shareholder.id,
                    "registrationNumber",
                    e.target.value,
                  )
                }
              />
            </div>

            <div>
              <Label htmlFor={`${shareholder.id}-premises`}>
                Premisses / Building Name &amp; No
              </Label>
              <Input
                id={`${shareholder.id}-premises`}
                type="text"
                placeholder="Please enter"
                value={shareholder.premises}
                onChange={(e) =>
                  onFieldChange(shareholder.id, "premises", e.target.value)
                }
              />
            </div>

            <div>
              <Label htmlFor={`${shareholder.id}-street`}>Street Name</Label>
              <Input
                id={`${shareholder.id}-street`}
                type="text"
                placeholder="Please enter"
                value={shareholder.streetName}
                onChange={(e) =>
                  onFieldChange(shareholder.id, "streetName", e.target.value)
                }
              />
            </div>

            <div>
              <Label htmlFor={`${shareholder.id}-city`}>City/Town</Label>
              <Input
                id={`${shareholder.id}-city`}
                type="text"
                placeholder="Please enter"
                value={shareholder.city}
                onChange={(e) =>
                  onFieldChange(shareholder.id, "city", e.target.value)
                }
              />
            </div>

            <div>
              <Label htmlFor={`${shareholder.id}-county`}>
                County/District
              </Label>
              <Input
                id={`${shareholder.id}-county`}
                type="text"
                placeholder="Please enter"
                value={shareholder.county}
                onChange={(e) =>
                  onFieldChange(shareholder.id, "county", e.target.value)
                }
              />
            </div>

            <div>
              <Label>Country</Label>
              <CustomSelectWithIcon
                value={shareholder.country}
                onChange={(v) =>
                  onFieldChange(shareholder.id, "country", v)
                }
                placeholder="Select"
              />
            </div>

            <div>
              <Label htmlFor={`${shareholder.id}-postcode`}>
                Post Code/Zip Code
              </Label>
              <Input
                id={`${shareholder.id}-postcode`}
                type="text"
                placeholder="Please enter"
                value={shareholder.postCode}
                onChange={(e) =>
                  onFieldChange(shareholder.id, "postCode", e.target.value)
                }
              />
            </div>

            <div>
              <Label>Place of incorporation</Label>
              <CustomSelectWithIcon
                value={shareholder.placeOfIncorporation}
                onChange={(v) =>
                  onFieldChange(shareholder.id, "placeOfIncorporation", v)
                }
                placeholder="Select"
              />
            </div>

            <div>
              <Label>Date of incorporation</Label>
              <DatePicker
                value={shareholder.dateOfIncorporation}
                onChange={(d) =>
                  onFieldChange(shareholder.id, "dateOfIncorporation", d)
                }
                placeholder="Select"
              />
            </div>
          </div>

          <hr className="border-th-gray-200 my-6" />

          {/* UBO section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
            <div>
              <Label>Type/category</Label>
              <CustomSelect
                options={typeCategoryOptions}
                value={shareholder.typeCategory}
                onChange={(newValue, actionMeta) =>
                  handleUboCountChange !== null &&
                  onFieldChange(
                    shareholder.id,
                    "typeCategory",
                    newValue as SelectOption | null,
                  )
                }
                placeholder="Select"
              />
            </div>

            <div>
              <Label>Number of ultimate beneficial owners</Label>
              <CustomSelect
                options={uboCountOptions}
                value={shareholder.uboCount}
                onChange={handleUboCountChange}
                placeholder="Select"
              />
            </div>

            {Array.from({ length: uboCountNum }, (_, i) => (
              <div key={i}>
                <Label htmlFor={`${shareholder.id}-ubo-${i}`}>
                  Ownership percentage ultimate beneficial owner {i + 1}
                </Label>
                <Input
                  id={`${shareholder.id}-ubo-${i}`}
                  type="text"
                  placeholder="Please enter"
                  value={shareholder.ownershipPercentages[i] ?? ""}
                  onChange={(e) => handleOwnershipChange(i, e.target.value)}
                />
              </div>
            ))}
          </div>

          {canDelete && (
            <div className="flex justify-end mt-5">
              <button
                type="button"
                onClick={() => onDelete(shareholder.id)}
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
  const [shareholders, setShareholders] = useState<ShareholderEntity[]>([
    createShareholder(),
  ]);

  function handleToggle(id: string) {
    setShareholders((prev) =>
      prev.map((s) => (s.id === id ? { ...s, expanded: !s.expanded } : s)),
    );
  }

  function handleDelete(id: string) {
    setShareholders((prev) => prev.filter((s) => s.id !== id));
  }

  function handleFieldChange(
    id: string,
    field: keyof Omit<ShareholderEntity, "id" | "expanded">,
    value: string | Date | undefined | SelectOption | null | string[],
  ) {
    setShareholders((prev) =>
      prev.map((s) => (s.id === id ? { ...s, [field]: value } : s)),
    );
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
              <BreadcrumbPage>Corporate Shareholder</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <h1 className="text-2xl md:text-[28px] font-normal text-th-gray-950 leading-tight mb-6">
          Corporate Shareholder
        </h1>

        {shareholders.map((shareholder, index) => (
          <ShareholderCard
            key={shareholder.id}
            shareholder={shareholder}
            index={index}
            canDelete={shareholders.length > 1}
            onToggle={handleToggle}
            onDelete={handleDelete}
            onFieldChange={handleFieldChange}
          />
        ))}

        <div className="mb-4">
          <Button
            variant="primary"
            size="primary"
            className="uppercase tracking-wide gap-2"
            onClick={() =>
              setShareholders((prev) => [...prev, createShareholder()])
            }
          >
            <PlusCircle className="h-5 w-5" />
            Add Corporate Shareholder
          </Button>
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
