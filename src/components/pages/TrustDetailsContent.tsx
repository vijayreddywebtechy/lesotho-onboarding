"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { SingleValue, MultiValue, ActionMeta } from "react-select";

import { PageBreadcrumb } from "@/components/common/PageBreadcrumb";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DatePicker } from "@/components/common/DatePicker";
import CustomSelect, { type SelectOption } from "@/components/common/CustomSelect";
import PageHeading from "@/components/common/PageHeading";

const countOptions: SelectOption[] = Array.from({ length: 11 }, (_, i) => ({
  value: String(i),
  label: String(i),
}));

interface Props {
  title: string;
  nextRoute: string;
}

export default function TrustDetailsContent({ title, nextRoute }: Props) {
  const router = useRouter();

  const [trustName, setTrustName] = useState("");
  const [regulatedBy, setRegulatedBy] = useState("");
  const [domicileOfTrust, setDomicileOfTrust] = useState("");
  const [dateOfEstablishment, setDateOfEstablishment] = useState<Date | undefined>(undefined);
  const [numberOfSettlors, setNumberOfSettlors] = useState<SelectOption | null>(null);
  const [numberOfProtectors, setNumberOfProtectors] = useState<SelectOption | null>(null);
  const [numberOfBeneficiaries, setNumberOfBeneficiaries] = useState<SelectOption | null>(null);

  function handleSelectChange(setter: (v: SelectOption | null) => void) {
    return (
      newValue: SingleValue<SelectOption> | MultiValue<SelectOption>,
      _: ActionMeta<SelectOption>,
    ) => setter(newValue as SelectOption | null);
  }

  return (
    <div className="bg-background py-8">
      <div className="page-container">
        <PageBreadcrumb items={[{ label: title }]} />

        <PageHeading title={title} />

        <div className="border border-th-gray-200 rounded-xl bg-white mb-4 px-4 md:px-6 py-6">
          <div className="w-full md:max-w-[964px]">
            <h2 className="text-lg md:text-xl font-medium text-th-gray-800 mb-5">
              Basic Details
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
              <div>
                <Label htmlFor="trust-name">Trust name</Label>
                <Input
                  id="trust-name"
                  type="text"
                  placeholder="Please enter"
                  value={trustName}
                  onChange={(e) => setTrustName(e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="regulated-by">Regulated by</Label>
                <Input
                  id="regulated-by"
                  type="text"
                  placeholder="Please enter"
                  value={regulatedBy}
                  onChange={(e) => setRegulatedBy(e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="domicile-of-trust">Domicile of trust</Label>
                <Input
                  id="domicile-of-trust"
                  type="text"
                  placeholder="Please enter"
                  value={domicileOfTrust}
                  onChange={(e) => setDomicileOfTrust(e.target.value)}
                />
              </div>

              <div>
                <Label>Date of establishment</Label>
                <DatePicker
                  value={dateOfEstablishment}
                  onChange={setDateOfEstablishment}
                  placeholder="Please enter"
                />
              </div>

              <div>
                <Label>Number of settlors</Label>
                <CustomSelect
                  options={countOptions}
                  value={numberOfSettlors}
                  onChange={handleSelectChange(setNumberOfSettlors)}
                  placeholder="Select"
                />
              </div>

              <div>
                <Label>Number of protectors</Label>
                <CustomSelect
                  options={countOptions}
                  value={numberOfProtectors}
                  onChange={handleSelectChange(setNumberOfProtectors)}
                  placeholder="Select"
                />
              </div>

              <div>
                <Label>Number of known beneficiaries</Label>
                <CustomSelect
                  options={countOptions}
                  value={numberOfBeneficiaries}
                  onChange={handleSelectChange(setNumberOfBeneficiaries)}
                  placeholder="Select"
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
