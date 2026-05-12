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

interface DialOption {
  value: string;
  label: string;
}

const DIAL_CODES: DialOption[] = [
  { value: "+27", label: "+27" },
  { value: "+213", label: "+213" },
  { value: "+1", label: "+1" },
  { value: "+44", label: "+44" },
  { value: "+49", label: "+49" },
  { value: "+33", label: "+33" },
  { value: "+234", label: "+234" },
  { value: "+254", label: "+254" },
  { value: "+233", label: "+233" },
  { value: "+258", label: "+258" },
  { value: "+267", label: "+267" },
  { value: "+264", label: "+264" },
  { value: "+230", label: "+230" },
  { value: "+268", label: "+268" },
  { value: "+266", label: "+266" },
  { value: "+256", label: "+256" },
  { value: "+255", label: "+255" },
  { value: "+86", label: "+86" },
  { value: "+91", label: "+91" },
  { value: "+61", label: "+61" },
  { value: "+55", label: "+55" },
];

const ReactSelect = dynamic(() => import("react-select"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center pl-3 pr-2 text-sm font-medium text-th-primary-500 md:text-base">
      +44
    </div>
  ),
}) as <O, M extends boolean = false>(
  props: SelectProps<O, M>,
) => React.JSX.Element;

const DropdownIndicator = (
  props: DropdownIndicatorProps<DialOption, false>,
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

const dialStyles: StylesConfig<DialOption, false> = {
  control: (base) => ({
    ...base,
    height: "46px",
    minHeight: "46px",
    minWidth: "92px",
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
    minWidth: "110px",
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

interface PhoneInputProps {
  dialCode: string;
  onDialCodeChange: (dialCode: string) => void;
  value: string;
  onValueChange: (value: string) => void;
  className?: string;
}

export function PhoneInput({
  dialCode,
  onDialCodeChange,
  value,
  onValueChange,
  className = "",
}: PhoneInputProps) {
  const selectId = useId();
  const selected =
    DIAL_CODES.find((d) => d.value === dialCode) ??
    DIAL_CODES.find((d) => d.value === "+44") ??
    DIAL_CODES[0];

  return (
    <div
      className={`flex h-12 w-full rounded-lg border border-th-gray-600 bg-white overflow-hidden transition-colors hover:border-th-primary-500 focus-within:border-th-primary-500 ${className}`}
    >
      <div className="shrink-0">
        <ReactSelect<DialOption, false>
          instanceId={selectId}
          options={DIAL_CODES}
          value={selected}
          onChange={(opt: SingleValue<DialOption>) =>
            onDialCodeChange(opt?.value ?? "+44")
          }
          styles={dialStyles}
          isSearchable={false}
          components={{
            DropdownIndicator,
            IndicatorSeparator: () => null,
          }}
          menuPosition="fixed"
        />
      </div>

      <Input
        type="tel"
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
        placeholder="Phone number"
        className="flex-1 min-w-0 border-none rounded-none focus:ring-0 shadow-none"
      />
    </div>
  );
}
