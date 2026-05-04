"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { PageBreadcrumb } from "@/components/common/PageBreadcrumb";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CustomSelectWithIcon } from "@/components/common/CustomSelectWithIcon";
import PageHeading from "@/components/common/PageHeading";

export default function Page() {
  const router = useRouter();

  const [auditorName, setAuditorName] = useState("");
  const [premises, setPremises] = useState("");
  const [streetName, setStreetName] = useState("");
  const [city, setCity] = useState("");
  const [county, setCounty] = useState("");
  const [country, setCountry] = useState("");
  const [postCode, setPostCode] = useState("");

  return (
    <div className="bg-background py-8">
      <div className="page-container">
        <PageBreadcrumb items={[{ label: "Auditor details" }]} />

        <PageHeading title="Auditor details" />

        <div className="border border-th-gray-200 rounded-xl bg-white mb-4 px-4 md:px-6 py-6">
          <h2 className="text-lg md:text-xl font-medium text-th-gray-800 mb-5">
            Auditor details
          </h2>
          <div className="w-full md:max-w-[964px]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
              <div>
                <Label htmlFor="auditor-name">Auditor Name</Label>
                <Input
                  id="auditor-name"
                  type="text"
                  placeholder="Please enter"
                  value={auditorName}
                  onChange={(e) => setAuditorName(e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="premises">Premisses / Building Name &amp; No</Label>
                <Input
                  id="premises"
                  type="text"
                  placeholder="Please enter"
                  value={premises}
                  onChange={(e) => setPremises(e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="street-name">Street Name</Label>
                <Input
                  id="street-name"
                  type="text"
                  placeholder="Please enter"
                  value={streetName}
                  onChange={(e) => setStreetName(e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="city">City/Town</Label>
                <Input
                  id="city"
                  type="text"
                  placeholder="Please enter"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="county">County/District</Label>
                <Input
                  id="county"
                  type="text"
                  placeholder="Please enter"
                  value={county}
                  onChange={(e) => setCounty(e.target.value)}
                />
              </div>

              <div>
                <Label>Country</Label>
                <CustomSelectWithIcon
                  value={country}
                  onChange={setCountry}
                  placeholder="Select"
                />
              </div>

              <div>
                <Label htmlFor="post-code">Post Code/Zip Code</Label>
                <Input
                  id="post-code"
                  type="text"
                  placeholder="Please enter"
                  value={postCode}
                  onChange={(e) => setPostCode(e.target.value)}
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
              onClick={() => router.push("/iom-trust/account-requirements")}
            >
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
