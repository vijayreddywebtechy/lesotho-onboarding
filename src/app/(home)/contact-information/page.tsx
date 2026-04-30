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
import { PhoneInput } from "@/components/common/PhoneInput";

const communicationChannelOptions: SelectOption[] = [
  { value: "email", label: "Email" },
  { value: "phone", label: "Phone" },
  { value: "post", label: "Post" },
  { value: "sms", label: "SMS" },
];

const marketingPreferencesOptions: SelectOption[] = [
  { value: "yes_all", label: "Yes – All Channels" },
  { value: "yes_email", label: "Yes – Email Only" },
  { value: "yes_phone", label: "Yes – Phone Only" },
  { value: "no", label: "No" },
];

export default function Page() {
  const router = useRouter();

  const [contactName, setContactName] = useState("");
  const [role, setRole] = useState("");
  const [email, setEmail] = useState("");
  const [dialCode, setDialCode] = useState("+44");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [communicationChannel, setCommunicationChannel] =
    useState<SelectOption | null>(null);
  const [marketingPreferences, setMarketingPreferences] =
    useState<SelectOption | null>(null);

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
              <BreadcrumbPage>Contact information</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <h1 className="text-2xl md:text-[28px] font-normal text-th-gray-950 leading-tight mb-6">
          Contact information
        </h1>

        <div className="border border-th-gray-200 rounded-xl bg-white mb-4 px-4 md:px-6 pt-5 pb-6">
          <h2 className="text-lg md:text-xl font-medium text-th-gray-800 mb-5">
            Primary Contact Details
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
            <div>
              <Label htmlFor="contact-name">Contact Name</Label>
              <Input
                id="contact-name"
                type="text"
                placeholder="Please enter"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="role">Role</Label>
              <Input
                id="role"
                type="text"
                placeholder="Please enter"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Please enter"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <Label>Phone No</Label>
              <PhoneInput
                dialCode={dialCode}
                onDialCodeChange={setDialCode}
                value={phoneNumber}
                onValueChange={setPhoneNumber}
              />
            </div>

            <div>
              <Label>Communication Channel</Label>
              <CustomSelect
                options={communicationChannelOptions}
                value={communicationChannel}
                onChange={handleSelectChange(setCommunicationChannel)}
                placeholder="Select"
              />
            </div>

            <div>
              <Label>Marketing Preferences</Label>
              <CustomSelect
                options={marketingPreferencesOptions}
                value={marketingPreferences}
                onChange={handleSelectChange(setMarketingPreferences)}
                placeholder="Select"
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
