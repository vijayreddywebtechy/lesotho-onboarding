"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronUp, ChevronDown, Info, CirclePlus } from "lucide-react";
import type { SingleValue, MultiValue, ActionMeta } from "react-select";

import { PageBreadcrumb } from "@/components/common/PageBreadcrumb";
import { Button } from "@/components/ui/button";
import PageHeading from "@/components/common/PageHeading";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import CustomSelect, { type SelectOption } from "@/components/common/CustomSelect";
import { CurrencyInput } from "@/components/common/CurrencyInput";

const primaryProductOptions: SelectOption[] = [
  { value: "current", label: "Current Account" },
  { value: "savings", label: "Savings Account" },
  { value: "fixed_deposit", label: "Fixed Deposit" },
  { value: "call", label: "Call Account" },
  { value: "notice", label: "Notice Account" },
];

const purposeOfAccountOptions: SelectOption[] = [
  { value: "general", label: "General Banking" },
  { value: "investment", label: "Investment" },
  { value: "trading", label: "Trading" },
  { value: "payroll", label: "Payroll" },
  { value: "savings", label: "Savings" },
  { value: "other", label: "Other" },
];

const expectedTransactionTypeOptions: SelectOption[] = [
  { value: "domestic_transfers", label: "Domestic Transfers" },
  { value: "international_transfers", label: "International Transfers" },
  { value: "cash_deposits", label: "Cash Deposits" },
  { value: "cash_withdrawals", label: "Cash Withdrawals" },
  { value: "cheque_payments", label: "Cheque Payments" },
  { value: "card_payments", label: "Card Payments" },
];

const accountNumberOptions: SelectOption[] = Array.from(
  { length: 10 },
  (_, i) => ({ value: String(i + 1), label: String(i + 1) }),
);

interface CurrencyConfig {
  code: string;
  hasDesignation: boolean;
}

const CURRENCY_CONFIG: CurrencyConfig[] = [
  { code: "GBP", hasDesignation: true },
  { code: "USD", hasDesignation: true },
  { code: "EUR", hasDesignation: true },
  { code: "AUD", hasDesignation: false },
  { code: "ZAR", hasDesignation: false },
  { code: "CAD", hasDesignation: false },
];

interface CurrencyState {
  enabled: boolean;
  number: SelectOption | null;
  designation: string;
}

type CurrencyMap = Record<string, CurrencyState>;

function createDefaultCurrencies(): CurrencyMap {
  const map: CurrencyMap = {};
  CURRENCY_CONFIG.forEach(({ code }) => {
    map[code] = {
      enabled: ["GBP", "USD", "ZAR", "CAD"].includes(code),
      number: null,
      designation: "",
    };
  });
  return map;
}

interface ProductEntity {
  id: string;
  primary: SelectOption | null;
  purposeOfAccount: SelectOption | null;
  turnoverCurrency: string;
  turnoverValue: string;
  expectedTransactionTypes: SelectOption | null;
  currencies: CurrencyMap;
  expanded: boolean;
}

function createProduct(): ProductEntity {
  return {
    id: crypto.randomUUID(),
    primary: null,
    purposeOfAccount: null,
    turnoverCurrency: "USD",
    turnoverValue: "",
    expectedTransactionTypes: null,
    currencies: createDefaultCurrencies(),
    expanded: true,
  };
}

interface CurrencyRowProps {
  code: string;
  hasDesignation: boolean;
  state: CurrencyState;
  onToggle: (enabled: boolean) => void;
  onNumberChange: (val: SelectOption | null) => void;
  onDesignationChange: (val: string) => void;
}

function CurrencyRow({
  code,
  hasDesignation,
  state,
  onToggle,
  onNumberChange,
  onDesignationChange,
}: CurrencyRowProps) {
  return (
    <div className="flex gap-x-6 py-4 border-b border-th-gray-200 last:border-b-0">
      <label className="flex items-center gap-2 cursor-pointer w-28 md:w-36 shrink-0 pt-1">
        <Checkbox
          checked={state.enabled}
          onCheckedChange={(v) => onToggle(v === true)}
        />
        <span className="text-sm md:text-base font-normal text-th-gray-800 select-none">
          {code}
        </span>
      </label>

      <div className="w-full md:max-w-lg md:mx-auto">
        <div
          className={`flex-1 flex flex-col gap-4 ${!state.enabled ? "opacity-50 pointer-events-none" : ""}`}
        >
          <div>
            <Label className="mb-1">Number</Label>
            <CustomSelect
              options={accountNumberOptions}
              value={state.number}
              onChange={(v, _) => onNumberChange(v as SelectOption | null)}
              placeholder="Select"
            />
          </div>

          {hasDesignation && (
            <div>
              <Label className="mb-1">Account designation details:</Label>
              <textarea
                rows={3}
                placeholder="Please enter"
                value={state.designation}
                onChange={(e) => onDesignationChange(e.target.value)}
                className="flex w-full rounded-lg border border-th-gray-600 hover:border-th-primary-500 focus:border-th-primary-500 focus:outline-none bg-white px-3 py-2 text-sm text-th-gray-800 placeholder:text-th-gray-600 placeholder:text-sm md:placeholder:text-base md:text-base resize-none"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface ProductCardProps {
  product: ProductEntity;
  index: number;
  canDelete: boolean;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onFieldChange: (
    id: string,
    field: keyof Omit<ProductEntity, "id" | "expanded" | "currencies">,
    val: SingleValue<SelectOption> | MultiValue<SelectOption> | string,
    _?: ActionMeta<SelectOption>,
  ) => void;
  onCurrencyToggle: (id: string, code: string, enabled: boolean) => void;
  onCurrencyNumber: (id: string, code: string, val: SelectOption | null) => void;
  onCurrencyDesignation: (id: string, code: string, val: string) => void;
}

function ProductCard({
  product,
  index,
  canDelete,
  onToggle,
  onDelete,
  onFieldChange,
  onCurrencyToggle,
  onCurrencyNumber,
  onCurrencyDesignation,
}: ProductCardProps) {
  function sel(field: keyof Omit<ProductEntity, "id" | "expanded" | "currencies">) {
    return (
      newValue: SingleValue<SelectOption> | MultiValue<SelectOption>,
      _: ActionMeta<SelectOption>,
    ) => onFieldChange(product.id, field, newValue, _);
  }

  return (
    <div className="border border-th-gray-200 rounded-2xl bg-white mb-4 px-4 md:px-6 py-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg md:text-xl font-medium text-th-gray-800">
          Product
          {index > 0 && (
            <span className="ml-2 text-base font-normal text-th-gray-500">
              #{index + 1}
            </span>
          )}
        </h2>
        <button
          type="button"
          onClick={() => onToggle(product.id)}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-th-primary-500 text-th-primary-500 hover:border-th-primary-500 hover:bg-th-primary-500 hover:text-white transition-colors"
          aria-label={product.expanded ? "Collapse" : "Expand"}
        >
          {product.expanded ? (
            <ChevronUp className="h-6 w-6" />
          ) : (
            <ChevronDown className="h-6 w-6" />
          )}
        </button>
      </div>

      {product.expanded && (
        <>
          {/* Product fields */}
          <div className="w-full md:max-w-[964px]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5 mt-5">
              <div>
                <Label>Primary</Label>
                <CustomSelect
                  options={primaryProductOptions}
                  value={product.primary}
                  onChange={sel("primary")}
                  placeholder="Please enter"
                />
              </div>

              <div>
                <Label>Purpose of Account</Label>
                <CustomSelect
                  options={purposeOfAccountOptions}
                  value={product.purposeOfAccount}
                  onChange={sel("purposeOfAccount")}
                  placeholder="Please enter"
                />
              </div>

              <div>
                <Label>Anticipated Account Turnover</Label>
                <CurrencyInput
                  currency={product.turnoverCurrency}
                  onCurrencyChange={(v) =>
                    onFieldChange(product.id, "turnoverCurrency", v)
                  }
                  value={product.turnoverValue}
                  onValueChange={(v) =>
                    onFieldChange(product.id, "turnoverValue", v)
                  }
                />
              </div>

              <div>
                <Label>Expected Transaction Types</Label>
                <CustomSelect
                  options={expectedTransactionTypeOptions}
                  value={product.expectedTransactionTypes}
                  onChange={sel("expectedTransactionTypes")}
                  placeholder="Please enter"
                />
              </div>
            </div>
          </div>

          <hr className="border-th-gray-200 my-5" />

          <h3 className="text-base font-medium text-th-gray-800 mb-3">
            Currencies Required
          </h3>

          <div className="flex flex-col">
            {CURRENCY_CONFIG.map(({ code, hasDesignation }) => (
              <CurrencyRow
                key={code}
                code={code}
                hasDesignation={hasDesignation}
                state={product.currencies[code]}
                onToggle={(enabled) =>
                  onCurrencyToggle(product.id, code, enabled)
                }
                onNumberChange={(val) =>
                  onCurrencyNumber(product.id, code, val)
                }
                onDesignationChange={(val) =>
                  onCurrencyDesignation(product.id, code, val)
                }
              />
            ))}
          </div>

          <div className="flex items-start gap-3 rounded-lg p-4 bg-th-gray-100 border-l-2 border-th-gray-700 mt-8">
            <Info className="h-6 w-6 shrink-0 mt-0.5 text-th-gray-700" />
            <div>
              <p className="text-sm font-medium text-th-gray-800 mb-1">Note</p>
              <p className="text-sm text-th-gray-800">
                If accounts are required in the other currencies please contact us.
                <br />
                Additional accounts may be opened at a later date on request by the
                Company, usually without the need for additional documentation
              </p>
            </div>
          </div>

          {canDelete && (
            <div className="flex justify-end mt-8">
              <button
                type="button"
                onClick={() => onDelete(product.id)}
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
  const [products, setProducts] = useState<ProductEntity[]>([createProduct()]);

  function handleToggle(id: string) {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, expanded: !p.expanded } : p)),
    );
  }

  function handleDelete(id: string) {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }

  function handleFieldChange(
    id: string,
    field: keyof Omit<ProductEntity, "id" | "expanded" | "currencies">,
    val: SingleValue<SelectOption> | MultiValue<SelectOption> | string,
  ) {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, [field]: val } : p)),
    );
  }

  function handleCurrencyToggle(id: string, code: string, enabled: boolean) {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              currencies: {
                ...p.currencies,
                [code]: { ...p.currencies[code], enabled },
              },
            }
          : p,
      ),
    );
  }

  function handleCurrencyNumber(id: string, code: string, val: SelectOption | null) {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              currencies: {
                ...p.currencies,
                [code]: { ...p.currencies[code], number: val },
              },
            }
          : p,
      ),
    );
  }

  function handleCurrencyDesignation(id: string, code: string, val: string) {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              currencies: {
                ...p.currencies,
                [code]: { ...p.currencies[code], designation: val },
              },
            }
          : p,
      ),
    );
  }

  return (
    <div className="bg-background py-8">
      <div className="page-container">
        <PageBreadcrumb items={[{ label: "Account Requirements" }]} />

        <PageHeading title="Account Requirements" />

        {products.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            index={index}
            canDelete={products.length > 1}
            onToggle={handleToggle}
            onDelete={handleDelete}
            onFieldChange={handleFieldChange}
            onCurrencyToggle={handleCurrencyToggle}
            onCurrencyNumber={handleCurrencyNumber}
            onCurrencyDesignation={handleCurrencyDesignation}
          />
        ))}

        <div className="mb-10">
          <Button
            variant="primary"
            size="primary"
            className="uppercase tracking-wide gap-2"
            onClick={() => setProducts((prev) => [...prev, createProduct()])}
          >
            <CirclePlus className="size-6" strokeWidth={1.5} />
            Add a Product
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
              onClick={() => router.push("/iom-trust/account-nature-and-activity")}
            >
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
