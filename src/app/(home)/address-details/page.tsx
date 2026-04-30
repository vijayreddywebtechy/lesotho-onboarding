"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CustomSelectWithIcon } from "@/components/common/CustomSelectWithIcon";

interface AddressFields {
  premises: string;
  streetName: string;
  city: string;
  county: string;
  country: string;
  postCode: string;
}

const emptyAddress = (): AddressFields => ({
  premises: "",
  streetName: "",
  city: "",
  county: "",
  country: "",
  postCode: "",
});

interface AddressSectionProps {
  title: string;
  id: string;
  values: AddressFields;
  onChange: (field: keyof AddressFields, value: string) => void;
  disabled?: boolean;
  children?: React.ReactNode;
}

function AddressSection({
  title,
  id,
  values,
  onChange,
  disabled,
  children,
}: AddressSectionProps) {
  return (
    <div className="border border-th-gray-200 rounded-xl bg-white mb-4 px-4 md:px-6 pt-5 pb-6">
      <h2 className="text-lg md:text-xl font-medium text-th-gray-800 mb-5">
        {title}
      </h2>

      {children}

      <div
        className={`grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5 ${disabled ? "opacity-50 pointer-events-none" : ""}`}
      >
        <div>
          <Label htmlFor={`${id}-premises`}>
            Premisses / Building Name &amp; No
          </Label>
          <Input
            id={`${id}-premises`}
            type="text"
            placeholder="Please enter"
            value={values.premises}
            onChange={(e) => onChange("premises", e.target.value)}
          />
        </div>

        <div>
          <Label htmlFor={`${id}-street`}>Street Name</Label>
          <Input
            id={`${id}-street`}
            type="text"
            placeholder="Please enter"
            value={values.streetName}
            onChange={(e) => onChange("streetName", e.target.value)}
          />
        </div>

        <div>
          <Label htmlFor={`${id}-city`}>City/Town</Label>
          <Input
            id={`${id}-city`}
            type="text"
            placeholder="Please enter"
            value={values.city}
            onChange={(e) => onChange("city", e.target.value)}
          />
        </div>

        <div>
          <Label htmlFor={`${id}-county`}>County/District</Label>
          <Input
            id={`${id}-county`}
            type="text"
            placeholder="Please enter"
            value={values.county}
            onChange={(e) => onChange("county", e.target.value)}
          />
        </div>

        <div>
          <Label>Country</Label>
          <CustomSelectWithIcon
            value={values.country}
            onChange={(v) => onChange("country", v)}
            placeholder="Select"
          />
        </div>

        <div>
          <Label htmlFor={`${id}-postcode`}>Post Code/Zip Code</Label>
          <Input
            id={`${id}-postcode`}
            type="text"
            placeholder="Please enter"
            value={values.postCode}
            onChange={(e) => onChange("postCode", e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}

export default function Page() {
  const router = useRouter();

  const [registered, setRegistered] = useState<AddressFields>(emptyAddress());
  const [trading, setTrading] = useState<AddressFields>(emptyAddress());
  const [mailing, setMailing] = useState<AddressFields>(emptyAddress());

  const [sameAsRegistered, setSameAsRegistered] = useState(true);
  const [sameAsTrading, setSameAsTrading] = useState(false);

  function updateRegistered(field: keyof AddressFields, value: string) {
    setRegistered((prev) => ({ ...prev, [field]: value }));
  }

  function updateTrading(field: keyof AddressFields, value: string) {
    setTrading((prev) => ({ ...prev, [field]: value }));
  }

  function updateMailing(field: keyof AddressFields, value: string) {
    setMailing((prev) => ({ ...prev, [field]: value }));
  }

  function handleSameAsRegistered(checked: boolean) {
    setSameAsRegistered(checked);
    if (checked) setSameAsTrading(false);
  }

  function handleSameAsTrading(checked: boolean) {
    setSameAsTrading(checked);
    if (checked) setSameAsRegistered(false);
  }

  const mailingValues = sameAsRegistered
    ? registered
    : sameAsTrading
      ? trading
      : mailing;
  const mailingDisabled = sameAsRegistered || sameAsTrading;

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
              <BreadcrumbPage>Address Details</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <h1 className="text-2xl md:text-[28px] font-normal text-th-gray-950 leading-tight mb-6">
          Address Details
        </h1>

        <AddressSection
          title="Registered Address Details"
          id="registered"
          values={registered}
          onChange={updateRegistered}
        />

        <AddressSection
          title="Trading Address Details"
          id="trading"
          values={trading}
          onChange={updateTrading}
        />

        <div className="border border-th-gray-200 rounded-xl bg-white mb-4 px-4 md:px-6 pt-5 pb-6">
          <h2 className="text-lg md:text-xl font-medium text-th-gray-800 mb-4">
            Mailing Address Details
          </h2>

          <div className="flex flex-col gap-3 mb-5">
            <label className="flex items-center gap-2 cursor-pointer w-fit">
              <Checkbox
                checked={sameAsRegistered}
                onCheckedChange={(v) => handleSameAsRegistered(v === true)}
              />
              <span className="text-sm text-th-gray-800">
                Same as Registered Address
              </span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer w-fit">
              <Checkbox
                checked={sameAsTrading}
                onCheckedChange={(v) => handleSameAsTrading(v === true)}
              />
              <span className="text-sm text-th-gray-800">
                Same as Trading Address
              </span>
            </label>
          </div>

          <div
            className={`grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5 ${mailingDisabled ? "opacity-50 pointer-events-none" : ""}`}
          >
            <div>
              <Label htmlFor="mailing-premises">
                Premisses / Building Name &amp; No
              </Label>
              <Input
                id="mailing-premises"
                type="text"
                placeholder="Please enter"
                value={mailingValues.premises}
                onChange={(e) => updateMailing("premises", e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="mailing-street">Street Name</Label>
              <Input
                id="mailing-street"
                type="text"
                placeholder="Please enter"
                value={mailingValues.streetName}
                onChange={(e) => updateMailing("streetName", e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="mailing-city">City/Town</Label>
              <Input
                id="mailing-city"
                type="text"
                placeholder="Please enter"
                value={mailingValues.city}
                onChange={(e) => updateMailing("city", e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="mailing-county">County/District</Label>
              <Input
                id="mailing-county"
                type="text"
                placeholder="Please enter"
                value={mailingValues.county}
                onChange={(e) => updateMailing("county", e.target.value)}
              />
            </div>

            <div>
              <Label>Country</Label>
              <CustomSelectWithIcon
                value={mailingValues.country}
                onChange={(v) => updateMailing("country", v)}
                placeholder="Select"
              />
            </div>

            <div>
              <Label htmlFor="mailing-postcode">Post Code/Zip Code</Label>
              <Input
                id="mailing-postcode"
                type="text"
                placeholder="Please enter"
                value={mailingValues.postCode}
                onChange={(e) => updateMailing("postCode", e.target.value)}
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
