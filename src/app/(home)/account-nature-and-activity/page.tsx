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
import { Label } from "@/components/ui/label";
import CustomSelect, { type SelectOption } from "@/components/common/CustomSelect";
import { CustomSelectWithIcon } from "@/components/common/CustomSelectWithIcon";
import { CurrencyInput } from "@/components/common/CurrencyInput";

const mainBusinessActivityOptions: SelectOption[] = [
  { value: "agriculture", label: "Agriculture" },
  { value: "construction", label: "Construction" },
  { value: "education", label: "Education" },
  { value: "financial_services", label: "Financial Services" },
  { value: "healthcare", label: "Healthcare" },
  { value: "hospitality", label: "Hospitality & Tourism" },
  { value: "import_export", label: "Import / Export" },
  { value: "manufacturing", label: "Manufacturing" },
  { value: "mining", label: "Mining" },
  { value: "real_estate", label: "Real Estate" },
  { value: "retail", label: "Retail" },
  { value: "technology", label: "Technology" },
  { value: "transport", label: "Transport & Logistics" },
  { value: "other", label: "Other" },
];

const depositMethodOptions: SelectOption[] = [
  { value: "bank_transfer", label: "Bank Transfer" },
  { value: "cash", label: "Cash" },
  { value: "cheque", label: "Cheque" },
  { value: "internal_transfer", label: "Internal Transfer" },
  { value: "other", label: "Other" },
];

const monthlyVolumeOptions: SelectOption[] = [
  { value: "lt_10", label: "< 10 transactions" },
  { value: "10_50", label: "10 – 50 transactions" },
  { value: "51_100", label: "51 – 100 transactions" },
  { value: "101_500", label: "101 – 500 transactions" },
  { value: "gt_500", label: "> 500 transactions" },
];

const paymentTypeOptions: SelectOption[] = [
  { value: "salary", label: "Salary / Wages" },
  { value: "trade", label: "Trade Payments" },
  { value: "investments", label: "Investments" },
  { value: "loans", label: "Loans / Repayments" },
  { value: "dividends", label: "Dividends" },
  { value: "rental", label: "Rental Income" },
  { value: "consulting", label: "Consulting Fees" },
  { value: "other", label: "Other" },
];

export default function Page() {
  const router = useRouter();

  // Account Nature
  const [mainBusinessActivity, setMainBusinessActivity] = useState<SelectOption | null>(null);
  const [countryMainBusinessActivity, setCountryMainBusinessActivity] = useState("");

  // Account Activity
  const [countryTransactional, setCountryTransactional] = useState("");
  const [countryHigherRisk, setCountryHigherRisk] = useState("");

  const [depositCurrency, setDepositCurrency] = useState("USD");
  const [depositValue, setDepositValue] = useState("");
  const [depositMethod, setDepositMethod] = useState<SelectOption | null>(null);

  const [turnoverCurrency, setTurnoverCurrency] = useState("USD");
  const [turnoverValue, setTurnoverValue] = useState("");
  const [monthlyVolume, setMonthlyVolume] = useState<SelectOption | null>(null);

  const [monthlyValueCurrency, setMonthlyValueCurrency] = useState("USD");
  const [monthlyValue, setMonthlyValue] = useState("");
  const [paymentType, setPaymentType] = useState<SelectOption | null>(null);

  function handleSelectChange(setter: (v: SelectOption | null) => void) {
    return (
      newValue: SingleValue<SelectOption> | MultiValue<SelectOption>,
      _: ActionMeta<SelectOption>
    ) => setter(newValue as SelectOption | null);
  }

  return (
    <div className="bg-background py-8">
      <div className="page-container">
        {/* Breadcrumb */}
        <Breadcrumb className="mb-4">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Account Nature and Activity</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        {/* Page Title */}
        <h1 className="text-2xl md:text-[28px] font-normal text-th-gray-950 leading-tight mb-6">
          Account Nature and Activity
        </h1>

        {/* Account Nature */}
        <div className="border border-th-gray-200 rounded-xl bg-white mb-4 px-4 md:px-6 pt-5 pb-6">
          <h2 className="text-lg md:text-xl font-medium text-th-gray-800 mb-5">
            Account Nature
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
            <div>
              <Label>Main Business Activity</Label>
              <CustomSelect
                options={mainBusinessActivityOptions}
                value={mainBusinessActivity}
                onChange={handleSelectChange(setMainBusinessActivity)}
                placeholder="Please enter"
              />
            </div>

            <div>
              <Label>Country Main Business Activity</Label>
              <CustomSelectWithIcon
                value={countryMainBusinessActivity}
                onChange={setCountryMainBusinessActivity}
                placeholder="Select"
              />
            </div>
          </div>
        </div>

        {/* Account Activity */}
        <div className="border border-th-gray-200 rounded-xl bg-white mb-4 px-4 md:px-6 pt-5 pb-6">
          <h2 className="text-lg md:text-xl font-medium text-th-gray-800 mb-5">
            Account Activity
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
            {/* Row 1 */}
            <div>
              <Label>Country of Main Transactional Activity (≥ 25%)</Label>
              <CustomSelectWithIcon
                value={countryTransactional}
                onChange={setCountryTransactional}
                placeholder="Select"
              />
            </div>

            <div>
              <Label>Country of Main Transactional Activity (Higher Risk ≥ 10%)</Label>
              <CustomSelectWithIcon
                value={countryHigherRisk}
                onChange={setCountryHigherRisk}
                placeholder="Select"
              />
            </div>

            {/* Row 2 */}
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
              <Label>Initial Deposit Method</Label>
              <CustomSelect
                options={depositMethodOptions}
                value={depositMethod}
                onChange={handleSelectChange(setDepositMethod)}
                placeholder="Select"
              />
            </div>

            {/* Row 3 */}
            <div>
              <Label>Anticipated / Actual ANNUAL Turnover</Label>
              <CurrencyInput
                currency={turnoverCurrency}
                onCurrencyChange={setTurnoverCurrency}
                value={turnoverValue}
                onValueChange={setTurnoverValue}
              />
            </div>

            <div>
              <Label>Anticipated / Actual Monthly Volume</Label>
              <CustomSelect
                options={monthlyVolumeOptions}
                value={monthlyVolume}
                onChange={handleSelectChange(setMonthlyVolume)}
                placeholder="Select"
              />
            </div>

            {/* Row 4 */}
            <div>
              <Label>Anticipated / Actual Monthly Value</Label>
              <CurrencyInput
                currency={monthlyValueCurrency}
                onCurrencyChange={setMonthlyValueCurrency}
                value={monthlyValue}
                onValueChange={setMonthlyValue}
              />
            </div>

            <div>
              <Label>Top Five Nature of Payment Type</Label>
              <CustomSelect
                options={paymentTypeOptions}
                value={paymentType}
                onChange={handleSelectChange(setPaymentType)}
                placeholder="Select"
              />
            </div>
          </div>
        </div>

        {/* Action Bar */}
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
