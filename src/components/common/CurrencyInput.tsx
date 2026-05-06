"use client";

import { useId } from "react";
import dynamic from "next/dynamic";
import type {
  SingleValue,
  StylesConfig,
  Props as SelectProps,
  DropdownIndicatorProps,
} from "react-select";
import { components as rsComponents } from "react-select";
import icnSelectArrowP from "@/assets/icons/icn_arrow_solid_down.svg";
import { Input } from "@/components/ui/input";
import Image from "next/image";

interface CurrencyOption {
  value: string;
  label: string;
}

const CURRENCIES: CurrencyOption[] = [
  "USD",
  "ZAR",
  "EUR",
  "GBP",
  "NGN",
  "KES",
  "GHS",
  "MZN",
  "BWP",
  "NAD",
  "MUR",
  "SZL",
  "LSL",
  "UGX",
  "TZS",
  "CNY",
  "INR",
  "AUD",
  "BRL",
].map((c) => ({ value: c, label: c }));

const ReactSelect = dynamic(() => import("react-select"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center pl-3 pr-2 text-sm font-medium text-th-primary-500 md:text-base">
      USD
    </div>
  ),
}) as <O, M extends boolean = false>(
  props: SelectProps<O, M>,
) => React.JSX.Element;

const DropdownIndicator = (
  props: DropdownIndicatorProps<CurrencyOption, false>,
) => (
  <rsComponents.DropdownIndicator {...props}>
    <Image
      src={icnSelectArrowP}
      alt=""
      width={24}
      height={24}
      style={{ borderRadius: "50%" }}
    />
  </rsComponents.DropdownIndicator>
);

const currencyStyles: StylesConfig<CurrencyOption, false> = {
  control: (base) => ({
    ...base,
    height: "46px",
    minHeight: "46px",
    minWidth: "82px",
    border: "none",
    borderRadius: 0,
    boxShadow: "none",
    backgroundColor: "transparent",
    cursor: "pointer",
    "&:hover": {},
  }),
  valueContainer: (base) => ({
    ...base,
    padding: "0 0 0 12px",
  }),
  singleValue: (base) => ({
    ...base,
    color: "#0051FF",
    fontSize: "16px",
    fontWeight: "500",
    "@media (max-width: 768px)": { fontSize: "14px" },
  }),
  input: (base) => ({
    ...base,
    color: "#0051FF",
    fontSize: "16px",
    fontWeight: "500",
    minWidth: "30px",
    "@media (max-width: 768px)": { fontSize: "14px" },
  }),
  placeholder: (base) => ({
    ...base,
    color: "#0051FF",
    fontSize: "16px",
    fontWeight: "500",
  }),
  indicatorSeparator: () => ({ display: "none" }),
  dropdownIndicator: (base) => ({
    ...base,
    padding: "0 8px 0 2px",
    color: "#0051FF",
  }),
  menu: (base) => ({
    ...base,
    zIndex: 50,
    borderRadius: "8px",
    border: "1px solid #e5e7eb",
    overflow: "hidden",
    boxShadow: "0 4px 16px rgba(0,0,0,0.12)",
    minWidth: "100px",
  }),
  menuList: (base) => ({
    ...base,
    padding: 0,
    maxHeight: "200px",
  }),
  option: (base, state) => ({
    ...base,
    color: state.isSelected ? "#0051FF" : "#1A314D",
    fontSize: "14px",
    fontWeight: state.isSelected ? "600" : "400",
    backgroundColor: state.isSelected
      ? "#EEF3FF"
      : state.isFocused
        ? "#f3f4f6"
        : "#ffffff",
    cursor: "pointer",
    padding: "9px 12px",
  }),
};

interface CurrencyInputProps {
  currency: string;
  onCurrencyChange: (currency: string) => void;
  value: string;
  onValueChange: (value: string) => void;
  className?: string;
}

export function CurrencyInput({
  currency,
  onCurrencyChange,
  value,
  onValueChange,
  className = "",
}: CurrencyInputProps) {
  const selectId = useId();
  const selected =
    CURRENCIES.find((c) => c.value === currency) ?? CURRENCIES[0];

  return (
    <div
      className={`flex h-12 w-full rounded-lg border border-th-gray-600 bg-white overflow-hidden transition-colors hover:border-th-primary-500 focus-within:border-th-primary-500 ${className}`}
    >
      {/* Currency react-select */}
      <div className="shrink-0">
        <ReactSelect<CurrencyOption, false>
          instanceId={selectId}
          options={CURRENCIES}
          value={selected}
          onChange={(opt: SingleValue<CurrencyOption>) =>
            onCurrencyChange(opt?.value ?? "USD")
          }
          styles={currencyStyles}
          isSearchable={false}
          components={{
            DropdownIndicator,
            IndicatorSeparator: () => null,
          }}
          menuPosition="fixed"
        />
      </div>

      {/* Amount input */}
      <Input
        type="number"
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
        placeholder="0.00"
        min="0"
        step="0.01"
        className="flex-1 min-w-0 border-none rounded-none text-right focus:ring-0 shadow-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
      />
    </div>
  );
}
