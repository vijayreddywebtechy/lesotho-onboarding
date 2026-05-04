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
import { CurrencyInput } from "@/components/common/CurrencyInput";

const turnoverBandOptions: SelectOption[] = [
  { value: "lt_10k", label: "< 10,000" },
  { value: "10k_50k", label: "10,000 – 50,000" },
  { value: "50k_100k", label: "50,000 – 100,000" },
  { value: "100k_500k", label: "100,000 – 500,000" },
  { value: "500k_1m", label: "500,000 – 1,000,000" },
  { value: "gt_1m", label: "> 1,000,000" },
];

const paymentsPerMonthOptions: SelectOption[] = [
  { value: "lt_10", label: "< 10 payments" },
  { value: "10_50", label: "10 – 50 payments" },
  { value: "51_100", label: "51 – 100 payments" },
  { value: "101_500", label: "101 – 500 payments" },
  { value: "gt_500", label: "> 500 payments" },
];

const averageBalanceBandOptions: SelectOption[] = [
  { value: "lt_10k", label: "< 10,000" },
  { value: "10k_50k", label: "10,000 – 50,000" },
  { value: "50k_250k", label: "50,000 – 250,000" },
  { value: "250k_1m", label: "250,000 – 1,000,000" },
  { value: "gt_1m", label: "> 1,000,000" },
];

export default function Page() {
  const router = useRouter();

  const [primaryPurpose, setPrimaryPurpose] = useState("");
  const [countrySourceOfFunds, setCountrySourceOfFunds] = useState("");
  const [countryPayments, setCountryPayments] = useState("");

  const [depositCurrency, setDepositCurrency] = useState("USD");
  const [depositValue, setDepositValue] = useState("");
  const [sourceOfInitialDeposit, setSourceOfInitialDeposit] = useState("");

  const [subsequentCurrency, setSubsequentCurrency] = useState("USD");
  const [subsequentValue, setSubsequentValue] = useState("");

  const [turnoverCurrency, setTurnoverCurrency] = useState("USD");
  const [turnoverValue, setTurnoverValue] = useState("");

  const [annualDebitTurnover, setAnnualDebitTurnover] = useState<SelectOption | null>(null);
  const [paymentsPerMonth, setPaymentsPerMonth] = useState<SelectOption | null>(null);
  const [averageBalance, setAverageBalance] = useState<SelectOption | null>(null);

  function handleSelectChange(setter: (v: SelectOption | null) => void) {
    return (
      newValue: SingleValue<SelectOption> | MultiValue<SelectOption>,
      _: ActionMeta<SelectOption>,
    ) => setter(newValue as SelectOption | null);
  }

  return (
    <div className="bg-background py-8">
      <div className="page-container">
        <PageBreadcrumb items={[{ label: "Account Activity" }]} />

        <PageHeading title="Account Nature and Activity" />

        <div className="border border-th-gray-200 rounded-xl bg-white mb-4 px-4 md:px-6 py-6">
          <div className="w-full md:max-w-[964px]">
            <h2 className="text-lg md:text-xl font-medium text-th-gray-800 mb-5">
              Account Activity
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
              {/* Primary purpose – full width */}
              <div className="md:col-span-2">
                <Label htmlFor="primary-purpose">Primary purpose of the account</Label>
                <textarea
                  id="primary-purpose"
                  rows={4}
                  placeholder="Please enter"
                  value={primaryPurpose}
                  onChange={(e) => setPrimaryPurpose(e.target.value)}
                  className="flex w-full rounded-lg border border-th-gray-600 hover:border-th-primary-500 focus:border-th-primary-500 focus:outline-none bg-white px-3 py-2 text-sm text-th-gray-800 placeholder:text-th-gray-600 placeholder:text-sm md:placeholder:text-base md:text-base resize-none"
                />
              </div>

              <div>
                <Label>
                  Countries of habitual source of funds / where will import into the account
                </Label>
                <CustomSelectWithIcon
                  value={countrySourceOfFunds}
                  onChange={setCountrySourceOfFunds}
                  placeholder="Select"
                />
              </div>

              <div>
                <Label>Countries habitual payments will be made from account</Label>
                <CustomSelectWithIcon
                  value={countryPayments}
                  onChange={setCountryPayments}
                  placeholder="Select"
                />
              </div>

              <div>
                <Label>Initial Deposit Value</Label>
                <CurrencyInput
                  currency={depositCurrency}
                  onCurrencyChange={setDepositCurrency}
                  value={depositValue}
                  onValueChange={setDepositValue}
                />
              </div>

              <div>
                <Label htmlFor="source-initial-deposit">Source of initial deposit</Label>
                <Input
                  id="source-initial-deposit"
                  type="text"
                  placeholder="Please enter"
                  value={sourceOfInitialDeposit}
                  onChange={(e) => setSourceOfInitialDeposit(e.target.value)}
                />
              </div>

              <div>
                <Label>Subsequent deposits – frequency band</Label>
                <CurrencyInput
                  currency={subsequentCurrency}
                  onCurrencyChange={setSubsequentCurrency}
                  value={subsequentValue}
                  onValueChange={setSubsequentValue}
                />
              </div>

              <div>
                <Label>Anticipated / Actual annual Turnover (band)</Label>
                <CurrencyInput
                  currency={turnoverCurrency}
                  onCurrencyChange={setTurnoverCurrency}
                  value={turnoverValue}
                  onValueChange={setTurnoverValue}
                />
              </div>

              <div>
                <Label>Anticipated / Actual annual debit turnover (band)</Label>
                <CustomSelect
                  options={turnoverBandOptions}
                  value={annualDebitTurnover}
                  onChange={handleSelectChange(setAnnualDebitTurnover)}
                  placeholder="Select"
                />
              </div>

              <div>
                <Label>Payments – number per month (band)</Label>
                <CustomSelect
                  options={paymentsPerMonthOptions}
                  value={paymentsPerMonth}
                  onChange={handleSelectChange(setPaymentsPerMonth)}
                  placeholder="Select"
                />
              </div>

              <div>
                <Label>Average balance (band)</Label>
                <CustomSelect
                  options={averageBalanceBandOptions}
                  value={averageBalance}
                  onChange={handleSelectChange(setAverageBalance)}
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
              onClick={() => router.push("/iom-trust/contact-information")}
            >
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
