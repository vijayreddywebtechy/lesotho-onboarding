"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronUp, ChevronDown, PlusCircle } from "lucide-react";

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
import { CustomSelectWithIcon } from "@/components/common/CustomSelectWithIcon";
import { DatePicker } from "@/components/common/DatePicker";

interface DirectorEntity {
  id: string;
  companyName: string;
  registrationNumber: string;
  premises: string;
  streetName: string;
  city: string;
  county: string;
  country: string;
  postCode: string;
  dateOfIncorporation: Date | undefined;
  placeOfIncorporation: string;
  expanded: boolean;
}

function createDirector(): DirectorEntity {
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
    dateOfIncorporation: undefined,
    placeOfIncorporation: "",
    expanded: true,
  };
}

interface DirectorCardProps {
  director: DirectorEntity;
  index: number;
  canDelete: boolean;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onFieldChange: (
    id: string,
    field: keyof Omit<DirectorEntity, "id" | "expanded">,
    value: string | Date | undefined,
  ) => void;
}

function DirectorCard({
  director,
  index,
  canDelete,
  onToggle,
  onDelete,
  onFieldChange,
}: DirectorCardProps) {
  return (
    <div className="border border-th-gray-200 rounded-xl bg-white mb-4 px-4 md:px-6 pt-5 pb-6">
      {/* Card header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg md:text-xl font-medium text-th-gray-800">
          Corporate Director (Entity)
          {index > 0 && (
            <span className="ml-2 text-base font-normal text-th-gray-500">
              #{index + 1}
            </span>
          )}
        </h2>
        <button
          type="button"
          onClick={() => onToggle(director.id)}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-th-gray-200 text-th-gray-700 hover:border-th-primary-500 hover:text-th-primary-500 transition-colors"
          aria-label={director.expanded ? "Collapse" : "Expand"}
        >
          {director.expanded ? (
            <ChevronUp className="h-4 w-4" />
          ) : (
            <ChevronDown className="h-4 w-4" />
          )}
        </button>
      </div>

      {/* Card body */}
      {director.expanded && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5 mt-5">
            <div>
              <Label htmlFor={`${director.id}-company-name`}>
                Company name
              </Label>
              <Input
                id={`${director.id}-company-name`}
                type="text"
                placeholder="Please enter"
                value={director.companyName}
                onChange={(e) =>
                  onFieldChange(director.id, "companyName", e.target.value)
                }
              />
            </div>

            <div>
              <Label htmlFor={`${director.id}-reg-number`}>
                Registration number
              </Label>
              <Input
                id={`${director.id}-reg-number`}
                type="text"
                placeholder="Please enter"
                value={director.registrationNumber}
                onChange={(e) =>
                  onFieldChange(
                    director.id,
                    "registrationNumber",
                    e.target.value,
                  )
                }
              />
            </div>

            <div>
              <Label htmlFor={`${director.id}-premises`}>
                Premisses / Building Name &amp; No
              </Label>
              <Input
                id={`${director.id}-premises`}
                type="text"
                placeholder="Please enter"
                value={director.premises}
                onChange={(e) =>
                  onFieldChange(director.id, "premises", e.target.value)
                }
              />
            </div>

            <div>
              <Label htmlFor={`${director.id}-street`}>Street Name</Label>
              <Input
                id={`${director.id}-street`}
                type="text"
                placeholder="Please enter"
                value={director.streetName}
                onChange={(e) =>
                  onFieldChange(director.id, "streetName", e.target.value)
                }
              />
            </div>

            <div>
              <Label htmlFor={`${director.id}-city`}>City/Town</Label>
              <Input
                id={`${director.id}-city`}
                type="text"
                placeholder="Please enter"
                value={director.city}
                onChange={(e) =>
                  onFieldChange(director.id, "city", e.target.value)
                }
              />
            </div>

            <div>
              <Label htmlFor={`${director.id}-county`}>County/District</Label>
              <Input
                id={`${director.id}-county`}
                type="text"
                placeholder="Please enter"
                value={director.county}
                onChange={(e) =>
                  onFieldChange(director.id, "county", e.target.value)
                }
              />
            </div>

            <div>
              <Label>Country</Label>
              <CustomSelectWithIcon
                value={director.country}
                onChange={(v) => onFieldChange(director.id, "country", v)}
                placeholder="Select"
              />
            </div>

            <div>
              <Label htmlFor={`${director.id}-postcode`}>
                Post Code/Zip Code
              </Label>
              <Input
                id={`${director.id}-postcode`}
                type="text"
                placeholder="Please enter"
                value={director.postCode}
                onChange={(e) =>
                  onFieldChange(director.id, "postCode", e.target.value)
                }
              />
            </div>

            <div>
              <Label>Date of incorporation</Label>
              <DatePicker
                value={director.dateOfIncorporation}
                onChange={(d) =>
                  onFieldChange(director.id, "dateOfIncorporation", d)
                }
                placeholder="Select"
              />
            </div>

            <div>
              <Label>Place of incorporation</Label>
              <CustomSelectWithIcon
                value={director.placeOfIncorporation}
                onChange={(v) =>
                  onFieldChange(director.id, "placeOfIncorporation", v)
                }
                placeholder="Select"
              />
            </div>
          </div>

          {canDelete && (
            <div className="flex justify-end mt-5">
              <button
                type="button"
                onClick={() => onDelete(director.id)}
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
  const [directors, setDirectors] = useState<DirectorEntity[]>([
    createDirector(),
  ]);

  function handleToggle(id: string) {
    setDirectors((prev) =>
      prev.map((d) => (d.id === id ? { ...d, expanded: !d.expanded } : d)),
    );
  }

  function handleDelete(id: string) {
    setDirectors((prev) => prev.filter((d) => d.id !== id));
  }

  function handleFieldChange(
    id: string,
    field: keyof Omit<DirectorEntity, "id" | "expanded">,
    value: string | Date | undefined,
  ) {
    setDirectors((prev) =>
      prev.map((d) => (d.id === id ? { ...d, [field]: value } : d)),
    );
  }

  function handleAddDirector() {
    setDirectors((prev) => [...prev, createDirector()]);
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
              <BreadcrumbPage>Corporate Director</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <h1 className="text-2xl md:text-[28px] font-normal text-th-gray-950 leading-tight mb-6">
          Corporate Director
        </h1>

        {directors.map((director, index) => (
          <DirectorCard
            key={director.id}
            director={director}
            index={index}
            canDelete={directors.length > 1}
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
            onClick={handleAddDirector}
          >
            <PlusCircle className="h-5 w-5" />
            Add Corporate Director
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
