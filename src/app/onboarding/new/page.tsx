"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SubmissionSuccess } from "@/components/common/SubmissionSuccess";
import type { SingleValue, MultiValue, ActionMeta } from "react-select";

import { PageBreadcrumb } from "@/components/common/PageBreadcrumb";
import PageHeading from "@/components/common/PageHeading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import CustomSelect, {
  type SelectOption,
} from "@/components/common/CustomSelect";
import {
  CustomSelectWithIcon,
  countries,
} from "@/components/common/CustomSelectWithIcon";
import { PhoneInput } from "@/components/common/PhoneInput";
import { MainLayout } from "@/components/layout/main-layout";
import { isicCodeOptions } from "@/components/common/ISICCodeSelect";
import { buildNewCustomerRequestXml } from "@/lib/onboarding/newCustomerXml";
import { phoneCountryFromDialCode } from "@/lib/onboarding/phoneCountry";

// ── Options ────────────────────────────────────────────────────────────────────

const clientTypeOptions: SelectOption[] = [
  { value: "bank", label: "Bank" },
  { value: "broker_dealer", label: "Broker Dealer" },
  { value: "fund", label: "Fund" },
  { value: "insurance_company", label: "Insurance Company" },
  { value: "investment_advisor", label: "Investment Advisor" },
  { value: "non_financial_business", label: "Non-Financial Business" },
  { value: "non_profit_organisation", label: "Non-Profit Organisation" },
  { value: "public_sector_body", label: "Public Sector Body" },
  { value: "trust", label: "Trust" },
];

const businessClassificationOptions: SelectOption[] = [
  { value: "branch", label: "Branch" },
  { value: "central_bank", label: "Central Bank" },
  { value: "charity", label: "Charity" },
  { value: "corporation", label: "Corporation" },
  { value: "foundation", label: "Foundation" },
  { value: "fund", label: "Fund" },
  { value: "government", label: "Government" },
  { value: "informal_body", label: "Informal Body" },
  { value: "joint_venture", label: "Joint Venture" },
  { value: "local_authority", label: "Local Authority" },
  { value: "non_profit_organisation", label: "Non-Profit Organisation" },
  { value: "parastatal", label: "Parastatal" },
  { value: "partnership", label: "Partnership" },
  { value: "professional_partnership", label: "Professional Partnership" },
  { value: "public_authority", label: "Public Authority" },
  { value: "public_sector_body", label: "Public Sector Body" },
  {
    value: "section_21_non_profit_company",
    label: "Section 21 / Non Profit Company",
  },
  { value: "sole_proprietor", label: "Sole Proprietor" },
  { value: "sovereign_wealth_fund", label: "Sovereign Wealth Fund" },
  { value: "state_owned_company", label: "State Owned Company" },
  {
    value: "supranational_organisation",
    label: "Supranational Organisation",
  },
  { value: "trust", label: "Trust" },
];

const kycLocationOptions: SelectOption[] = [
  { value: "none_asia", label: "NONE - Asia (for Asia User Only)" },
  { value: "sbao", label: "SBAO - Standard Bank de Angola SA" },
  { value: "sbbw", label: "SBBW - Stanbic Bank Botswana Ltd" },
  { value: "sbcd", label: "SBCD - Stanbic Bank Congo SARL" },
  { value: "sbci", label: "SBCI - Standard Bank Cote D'Ivoire SA" },
  { value: "sbgh", label: "SBGH - Stanbic Bank Ghana Ltd" },
  { value: "sbke", label: "SBKE - CFC Stanbic Bank Ltd Kenya" },
  { value: "sbls", label: "SBLS - Standard Lesotho Bank Ltd" },
  { value: "sbmu", label: "SBMU - Standard Bank (Mauritius) Ltd" },
  { value: "sbmw", label: "SBMW - Standard Bank Ltd Malawi" },
  { value: "sbmz", label: "SBMZ - Standard Bank SARL Mozambique" },
  { value: "sbna", label: "SBNA - Standard Bank Namibia Ltd" },
  { value: "sbn", label: "SBN - Stanbic IBTC Bank Plc" },
  { value: "sbsa", label: "SBSA - Standard Bank of South Africa Ltd" },
  { value: "sbss", label: "SBSS - Stanbic Bank South Sudan" },
  { value: "sbsz", label: "SBSZ - Standard Bank Swaziland Ltd" },
  {
    value: "sbt",
    label: "SBT - Standard Bank of South Africa Ltd, Taipei Bra",
  },
  { value: "sbtz", label: "SBTZ - Stanbic Bank Tanzania Ltd" },
  { value: "sbug", label: "SBUG - Stanbic Bank Uganda Ltd" },
  { value: "sbzm", label: "SBZM - Stanbic Bank Zambia Ltd" },
  { value: "sbzw", label: "SBZW - Stanbic Bank Zimbabwe Ltd" },
];

const businessSubClassificationOptions: SelectOption[] = [
  { value: "body_corporation", label: "Body Corporation" },
  { value: "close_corporation", label: "Close Corporation" },
  { value: "corporation", label: "Corporation" },
  { value: "general_partnership", label: "General Partnership" },
  { value: "informal_body", label: "Informal Body" },
  { value: "inter_vivos_trust", label: "Inter Vivos Trust" },
  {
    value: "limited_liability_partnership",
    label: "Limited Liability Partnership",
  },
  { value: "limited_partnership", label: "Limited Partnership" },
  { value: "share_purchase_trust", label: "Share Purchase Trust" },
  { value: "trust", label: "Trust" },
];

const clientSectorOptions: SelectOption[] = [
  { value: "consumer", label: "Consumer" },
  { value: "diversified_industries", label: "Diversified Industries" },
  { value: "energy", label: "Energy" },
  { value: "financial_institutions", label: "Financial Institutions" },
  { value: "general_infrastructure", label: "General Infrastructure" },
  { value: "internal_grouped", label: "Internal / Grouped" },
  { value: "mining_and_metals", label: "Mining and Metals" },
  { value: "real_estate", label: "Real Estate" },
  { value: "sovereign_public_sector", label: "Sovereign / Public Sector" },
  { value: "telecoms_and_media", label: "Telecoms and Media" },
];

const clientSubsectorOptions: SelectOption[] = [
  { value: "agriculture", label: "Agriculture" },
  { value: "agriculture_commodity_traders", label: "Agriculture Commodity Traders" },
  { value: "airlines", label: "Airlines" },
  { value: "alternative_investment_vehicles", label: "Alternative Investment Vehicles" },
  { value: "asset_managers", label: "Asset Managers" },
  { value: "automobiles", label: "Automobiles" },
  { value: "banks", label: "Banks" },
  { value: "base_metals", label: "Base Metals" },
  { value: "brokers_and_exchanges", label: "Brokers and Exchanges" },
  { value: "bulk_commodities", label: "Bulk Commodities" },
  { value: "cement", label: "Cement" },
  { value: "central_banks", label: "Central Banks" },
  { value: "coal", label: "Coal" },
  { value: "construction", label: "Construction" },
  { value: "construction_services", label: "Construction Services" },
  { value: "consumer_services", label: "Consumer Services" },
  { value: "development_financial_institutions", label: "Development Financial Institutions" },
  { value: "diamonds", label: "Diamonds" },
  { value: "diversified_mining", label: "Diversified Mining" },
  { value: "energy_integrated", label: "Energy Integrated" },
  { value: "equipment_manufacturers", label: "Equipment Manufacturers" },
  { value: "food_and_beverage", label: "Food and Beverage" },
  { value: "forestry", label: "Forestry" },
  { value: "gas", label: "Gas" },
  { value: "gold", label: "Gold" },
  { value: "healthcare", label: "Healthcare" },
  { value: "hospitality", label: "Hospitality" },
  { value: "hydrocarbon_infra", label: "Hydrocarbon Infra" },
  { value: "industrials", label: "Industrials" },
  { value: "information_technology", label: "Information Technology" },
  { value: "insurance", label: "Insurance" },
  { value: "internal_grouped", label: "Internal / Grouped" },
  { value: "international_organisations", label: "International Organisations" },
  { value: "jewellers", label: "Jewellers" },
  { value: "local_provincial_government", label: "Local / Provincial Government" },
  { value: "logistics_and_warehousing", label: "Logistics and Warehousing" },
  { value: "media", label: "Media" },
  { value: "metal_commodity_traders", label: "Metal Commodity Traders" },
  { value: "mineral_sands", label: "Mineral Sands" },
  { value: "mining_consultants", label: "Mining Consultants" },
  { value: "mining_contractors", label: "Mining Contractors" },
  { value: "ministry_of_finance", label: "Ministry Of Finance" },
  { value: "national_departments", label: "National Departments" },
  { value: "niche_finance_companies", label: "Niche Finance Companies" },
  { value: "oil_retail", label: "Oil - Retail" },
  { value: "oil_services", label: "Oil - Services" },
  { value: "oil_traders", label: "Oil - Traders" },
  { value: "other_consumer_products", label: "Other Consumer Products" },
  { value: "other_mining", label: "Other Mining" },
  { value: "pension_and_regulated_funds", label: "Pension and Regulated Funds" },
  { value: "pgms", label: "PGMs" },
  { value: "power_centralised", label: "Power - Centralised" },
  { value: "power_decentralised", label: "Power - Decentralised" },
  { value: "power_ipps", label: "Power - IPPs" },
  { value: "private_education", label: "Private Education" },
  { value: "professional_firms", label: "Professional Firms" },
  { value: "real_estate_corporates", label: "Real Estate Corporates" },
  { value: "real_estate_industrial", label: "Real Estate Industrial" },
  { value: "real_estate_offices", label: "Real Estate Offices" },
  { value: "real_estate_other", label: "Real Estate Other" },
  { value: "real_estate_residential", label: "Real Estate Residential" },
  { value: "real_estate_retail", label: "Real Estate Retail" },
  { value: "retail", label: "Retail" },
  { value: "steel_complex", label: "Steel Complex" },
  { value: "sugar", label: "Sugar" },
  { value: "telecoms_infrastructure", label: "Telecoms - Infrastructure" },
  { value: "telecoms_services", label: "Telecoms - Services" },
  { value: "transport", label: "Transport" },
  { value: "upstream_oil", label: "Upstream Oil" },
  { value: "utilities", label: "Utilities" },
];

const sourceOfWealthOptions: SelectOption[] = [
  { value: "accumulated_savings", label: "Accumulated Savings & Investments" },
  { value: "capital_injection", label: "Capital injection" },
  {
    value: "capital_investment_parent",
    label: "Capital investment from parent company",
  },
  {
    value: "development_financial_institution",
    label: "Development Financial Institution",
  },
  {
    value: "commercial_financial_institution",
    label: "Funding obtained from a Commercial Financial Institution",
  },
  { value: "gifts", label: "Gifts" },
  { value: "government_backed", label: "Government backed" },
  { value: "inheritance", label: "Inheritance" },
  {
    value: "retained_income_trading",
    label: "Retained income from trading subsidiaries",
  },
  { value: "sale_of_assets", label: "Sale of assets" },
  { value: "shareholders_loans", label: "Shareholders loans" },
];

const sourceOfFundsTypeOptions: SelectOption[] = [
  { value: "bee_transaction", label: "BEE Transaction" },
  { value: "card_cash_backs", label: "Card Cash Backs" },
  { value: "card_refunds_reversals", label: "Card Refunds / Reversals" },
  { value: "card_sales", label: "Card Sales" },
  { value: "gift", label: "Gift" },
  { value: "grant_recipient", label: "Grant Recipient" },
  { value: "inheritance", label: "Inheritance" },
  { value: "insurance_payout", label: "Insurance Payout" },
  { value: "investment_payout", label: "Investment Payout" },
  { value: "irregular_income", label: "Irregular Income" },
  { value: "legal_settlement", label: "Legal Settlement" },
  { value: "liquidation_of_assets", label: "Liquidation of Assets" },
  { value: "lump_sum_payout", label: "Lump Sum Payout" },
  { value: "pension_payout", label: "Pension Payout" },
  { value: "profit_from_business", label: "Profit from Business Activity" },
  { value: "regular_income", label: "Regular Income" },
  { value: "salary_wage_income", label: "Salary / Wage Income" },
  { value: "shareholder_loans", label: "Shareholder Loans" },
  { value: "winnings", label: "Winnings" },
];

const highRiskBusinessOptions: SelectOption[] = [
  { value: "no", label: "No" },
  { value: "antique_dealer", label: "Antique Dealer" },
  { value: "arms_manufacturer_dealer", label: "Arms Manufacturer/Dealer/intermediary" },
  { value: "art_dealer", label: "Art Dealer" },
  { value: "auction_house", label: "Auction House" },
  { value: "bureau_de_change", label: "Bureau de Change" },
  { value: "cash_intensive_business", label: "Cash (or equiv) Intensive Business" },
  { value: "casino", label: "Casino" },
  { value: "cheque_cashing", label: "Cheque Cashing / Payday Advance Services" },
  { value: "exchange_traded_carbon_credit", label: "Exchange Traded Carbon Credit" },
  { value: "gem_jewel_dealer", label: "Gem/Jewel Dealer" },
  { value: "money_service_businesses", label: "Money Service Businesses" },
  { value: "online_gaming", label: "Online Gaming and Spreadbetting" },
  { value: "other_high_value_goods", label: "Other High Value / Precious Goods Dealer" },
  { value: "pawnbroking", label: "Pawnbroking" },
  { value: "precious_metal_dealer", label: "Precious Metal Dealer" },
  { value: "churches_religious_bodies", label: "Churches and other Religious Bodies" },
  { value: "nuclear_industry", label: "Nuclear Industry" },
  { value: "other_gambling", label: "Other Gambling Related Activities" },
  { value: "precious_metals_miner", label: "Precious Metals Miner / Mining" },
];

const natureOfRelationshipOptions: SelectOption[] = [
  { value: "new", label: "New" },
  { value: "growing", label: "Growing" },
  { value: "established", label: "Established" },
  { value: "at_risk", label: "At Risk" },
  { value: "trusted_advisor", label: "Trusted Advisor" },
];

const designationOptions: SelectOption[] = [
  { value: "director", label: "Director" },
  { value: "ceo", label: "CEO" },
  { value: "cfo", label: "CFO" },
  { value: "manager", label: "Manager" },
  { value: "authorized_signatory", label: "Authorized Signatory" },
  { value: "shareholder", label: "Shareholder" },
  { value: "trustee", label: "Trustee" },
  { value: "beneficiary", label: "Beneficiary" },
  { value: "other", label: "Other" },
];

// ── Sample Data ───────────────────────────────────────────────────────────────

const SAMPLE_DATA = {
  clientFirstName: "Testing",
  clientMiddleName: "Home",
  clientLastName: "Mark",
  clientType: { value: "non_financial_business", label: "Non-Financial Business" } as SelectOption,
  businessClassification: { value: "corporation", label: "Corporation" } as SelectOption,
  kycLocation: { value: "sbls", label: "SBLS - Standard Lesotho Bank Ltd" } as SelectOption,
  businessSubClassification: { value: "corporation", label: "Corporation" } as SelectOption,
  isicCode: { value: "01111", label: "01111 - Growing of cereals" } as SelectOption,
  clientSector: { value: "consumer", label: "Consumer" } as SelectOption,
  clientSubsector: { value: "agriculture", label: "Agriculture" } as SelectOption,
  sourceOfWealth: { value: "retained_income_trading", label: "Retained income from trading subsidiaries" } as SelectOption,
  sourceOfFunds: "Revenue generated from agricultural operations including cereal crop sales.",
  sourceOfFundsType: { value: "profit_from_business", label: "Profit from Business Activity" } as SelectOption,
  streetAddress1: "92 Delvers Street",
  streetAddress2: "",
  streetAddress3: "",
  streetAddress4: "",
  country: "ZA",
  city: "Johannesburg",
  region: "Gauteng",
  suburb: "Johannesburg Central",
  postalCode: "2000",
  activelyTrades: "yes",
  contactFirstName: "Ikyatha",
  contactLastName: "Test",
  contactInitials: "IT",
  designation: { value: "ceo", label: "CEO" } as SelectOption,
  contactEmail: "ikyatha.n@gmail.com",
  dialCode: "+213",
  contactPhone: "0694114822",
  highRiskBusiness: { value: "no", label: "No" } as SelectOption,
  natureOfRelationship: { value: "new", label: "New" } as SelectOption,
  anticipatedActivity: "Regular agricultural commodity transactions with moderate volume.",
} as const;

// ── Page ───────────────────────────────────────────────────────────────────────

export default function NewOnboardingPage() {
  const router = useRouter();

  // Client Details
  const [clientFirstName, setClientFirstName] = useState("");
  const [clientMiddleName, setClientMiddleName] = useState("");
  const [clientLastName, setClientLastName] = useState("");
  const [clientType, setClientType] = useState<SelectOption | null>(null);
  const [businessClassification, setBusinessClassification] =
    useState<SelectOption | null>(null);
	    const [kycLocation, setKycLocation] = useState<SelectOption | null>({
    value: "sbls",
    label: "SBLS - Standard Lesotho Bank Ltd",
  });
  const [businessSubClassification, setBusinessSubClassification] =
    useState<SelectOption | null>(null);
  const [isicCode, setIsicCode] = useState<SelectOption | null>(null);

  // Registration Info (read-only)
  const registrationNumber = "REG-20240001";
  const clientCoordinatorDivision = "Corporate & Investment Banking";
  const businessBankingDefault = "Business Banking";

  // Business Sector
  const [clientSector, setClientSector] = useState<SelectOption | null>(null);
  const [clientSubsector, setClientSubsector] = useState<SelectOption | null>(
    null,
  );

  // Source of Wealth & Funds
  const [sourceOfWealth, setSourceOfWealth] = useState<SelectOption | null>(
    null,
  );
  const [sourceOfFunds, setSourceOfFunds] = useState("");
  const [sourceOfFundsType, setSourceOfFundsType] =
    useState<SelectOption | null>(null);

  // Address
  const [streetAddress1, setStreetAddress1] = useState("");
  const [streetAddress2, setStreetAddress2] = useState("");
  const [streetAddress3, setStreetAddress3] = useState("");
  const [streetAddress4, setStreetAddress4] = useState("");
  const [country, setCountry] = useState("ZA");
  const [city, setCity] = useState("");
  const [region, setRegion] = useState("");
  const [suburb, setSuburb] = useState("");
  const [postalCode, setPostalCode] = useState("");

  // Entity Activity
  const [activelyTrades, setActivelyTrades] = useState("yes");

  // Contact Information
  const [contactFirstName, setContactFirstName] = useState("");
  const [contactLastName, setContactLastName] = useState("");
  const [contactInitials, setContactInitials] = useState("");
  const [designation, setDesignation] = useState<SelectOption | null>(null);
  const [contactEmail, setContactEmail] = useState("");
  const [dialCode, setDialCode] = useState("+266");
  const [contactPhone, setContactPhone] = useState("");

  // Risk & Relationship
  const [highRiskBusiness, setHighRiskBusiness] =
    useState<SelectOption | null>(null);
  const [natureOfRelationship, setNatureOfRelationship] =
    useState<SelectOption | null>(null);
  const [anticipatedActivity, setAnticipatedActivity] = useState("");

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [successReference, setSuccessReference] = useState<string | null>(
    null,
  );

  function sel(setter: (v: SelectOption | null) => void) {
    return (
      newValue: SingleValue<SelectOption> | MultiValue<SelectOption>,
      _: ActionMeta<SelectOption>,
    ) => setter(newValue as SelectOption | null);
  }

  function loadSampleData() {
    setClientFirstName(SAMPLE_DATA.clientFirstName);
    setClientMiddleName(SAMPLE_DATA.clientMiddleName);
    setClientLastName(SAMPLE_DATA.clientLastName);
    setClientType(SAMPLE_DATA.clientType);
    setBusinessClassification(SAMPLE_DATA.businessClassification);
    setKycLocation(SAMPLE_DATA.kycLocation);
    setBusinessSubClassification(SAMPLE_DATA.businessSubClassification);
    setIsicCode(SAMPLE_DATA.isicCode);
    setClientSector(SAMPLE_DATA.clientSector);
    setClientSubsector(SAMPLE_DATA.clientSubsector);
    setSourceOfWealth(SAMPLE_DATA.sourceOfWealth);
    setSourceOfFunds(SAMPLE_DATA.sourceOfFunds);
    setSourceOfFundsType(SAMPLE_DATA.sourceOfFundsType);
    setStreetAddress1(SAMPLE_DATA.streetAddress1);
    setStreetAddress2(SAMPLE_DATA.streetAddress2);
    setStreetAddress3(SAMPLE_DATA.streetAddress3);
    setStreetAddress4(SAMPLE_DATA.streetAddress4);
    setCountry(SAMPLE_DATA.country);
    setCity(SAMPLE_DATA.city);
    setRegion(SAMPLE_DATA.region);
    setSuburb(SAMPLE_DATA.suburb);
    setPostalCode(SAMPLE_DATA.postalCode);
    setActivelyTrades(SAMPLE_DATA.activelyTrades);
    setContactFirstName(SAMPLE_DATA.contactFirstName);
    setContactLastName(SAMPLE_DATA.contactLastName);
    setContactInitials(SAMPLE_DATA.contactInitials);
    setDesignation(SAMPLE_DATA.designation);
    setContactEmail(SAMPLE_DATA.contactEmail);
    setDialCode(SAMPLE_DATA.dialCode);
    setContactPhone(SAMPLE_DATA.contactPhone);
    setHighRiskBusiness(SAMPLE_DATA.highRiskBusiness);
    setNatureOfRelationship(SAMPLE_DATA.natureOfRelationship);
    setAnticipatedActivity(SAMPLE_DATA.anticipatedActivity);
  }

  const countryLabel =
    countries.find((c) => c.value === country)?.label ?? country;

  const legalEntityName = [clientFirstName, clientMiddleName, clientLastName]
    .map((s) => s.trim())
    .filter(Boolean)
    .join(" ");

  const expectedProductsLabel = [clientSector?.label, clientSubsector?.label]
    .filter(Boolean)
    .join(" — ");

  async function handleSubmit() {
    setSubmitError(null);
    setIsSubmitting(true);
    try {
      const xml = buildNewCustomerRequestXml({
        salesforceId:
          process.env.NEXT_PUBLIC_ONBOARDING_SALESFORCE_ID?.trim() ||
          "0019O00001ZLYIBQA5",
        clientTypeOnBoard: clientType?.label ?? "",
        businessClassification: businessClassification?.label ?? "",
        entitySubclassification: businessSubClassification?.label ?? "",
        kycTeamLocation: kycLocation?.label ?? "",
        name: legalEntityName,
        firstName: clientFirstName,
        middleName: clientMiddleName,
        lastName: clientLastName,
        bsr: "",
        clientCoordinatorName: "",
        clientCoordinatorDivision: businessBankingDefault,
        primaryRelationshipHolder: clientCoordinatorDivision,
        registrationNumber,
        highRiskBusiness: highRiskBusiness?.label ?? "",
        isicCode: isicCode?.label ?? "",
        expectedProducts: expectedProductsLabel,
        sourceOfWealth: sourceOfWealth?.label ?? "",
        sourceOfFunds,
        sourceOfFundsAmt: "",
        sourceOfFundsType: sourceOfFundsType?.label ?? "",
        relationshipNature: natureOfRelationship?.label ?? "",
        anticipatedActivity,
        streetAddr1: streetAddress1,
        streetAddr2: streetAddress2,
        streetAddr3: streetAddress3,
        streetAddr4: streetAddress4,
        country: countryLabel,
        city,
        region,
        suburb,
        postalCode,
        entityActivelyTrades: activelyTrades === "yes" ? "Yes" : "No",
        bankRepMeetClient: "",
        phaseProfessionalClient: "",
        internalContacts: [],
        custContacts: [
          {
            firstName: contactFirstName,
            lastName: contactLastName,
            initials: contactInitials,
            designation: designation?.label ?? "",
            email: contactEmail,
            phoneCountry: phoneCountryFromDialCode(dialCode),
            phoneNum: [dialCode, contactPhone].filter(Boolean).join(" ").trim(),
          },
        ],
        products: [
          { productGroup: "To be added later", productBusinessUnit: "Compliance" },
        ],
      });

      const res = await fetch("/api/onboarding/new-customer", {
        method: "POST",
        headers: {
          "Content-Type": "application/xml",
          Accept: "application/json",
        },
        body: xml,
      });

      let data: {
        ok?: boolean;
        referenceNumber?: string;
        error?: string;
        details?: string;
      };
      try {
        data = (await res.json()) as typeof data;
      } catch {
        setSubmitError("Invalid response from server.");
        return;
      }

      if (!res.ok) {
        const detail =
          typeof data.details === "string" && data.details
            ? ` ${data.details}`
            : "";
        setSubmitError(
          (data.error ?? "Request failed") + detail,
        );
        return;
      }

      setSuccessReference(
        data.referenceNumber?.trim() || registrationNumber,
      );
      setSubmitted(true);
    } catch (e) {
      setSubmitError(
        e instanceof Error ? e.message : "Network error. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <MainLayout>
      <div className="bg-background py-8">
        <div className="page-container">
          <PageBreadcrumb items={[{ label: "Onboarding" }]} />

          {submitted ? (
            <SubmissionSuccess
              title="Successfully onboarded"
              referenceLabel="Your reference is"
              referenceNumber={successReference ?? registrationNumber}
              onDone={() => router.push("/dashboard")}
            />
          ) : (
            <>
              <PageHeading title="New Onboarding" />
              <div className="flex justify-end mb-2">
                <Button
                  variant="outline-primary"
                  size="primary"
                  type="button"
                  onClick={loadSampleData}
                  className="text-sm"
                >
                  Load Sample Data
                </Button>
              </div>

              {/* ── Client Details ── */}
              <div className="border border-th-gray-200 rounded-xl bg-white mb-4 px-4 md:px-6 py-6">
                <div className="w-full md:max-w-[964px]">
                  <h2 className="text-lg md:text-xl font-medium text-th-gray-800 mb-5">
                    Client Details
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                    <div>
                      <Label htmlFor="client-first-name">
                        Client First Name
                      </Label>
                      <Input
                        id="client-first-name"
                        placeholder="Please enter"
                        value={clientFirstName}
                        onChange={(e) => setClientFirstName(e.target.value)}
                      />
                    </div>

                    <div>
                      <Label htmlFor="client-middle-name">
                        Client Middle Name
                      </Label>
                      <Input
                        id="client-middle-name"
                        placeholder="Please enter"
                        value={clientMiddleName}
                        onChange={(e) => setClientMiddleName(e.target.value)}
                      />
                    </div>

                    <div>
                      <Label htmlFor="client-last-name">Client Last Name</Label>
                      <Input
                        id="client-last-name"
                        placeholder="Please enter"
                        value={clientLastName}
                        onChange={(e) => setClientLastName(e.target.value)}
                      />
                    </div>

                    <div>
                      <Label>Client Type</Label>
                      <CustomSelect
                        options={clientTypeOptions}
                        value={clientType}
                        onChange={sel(setClientType)}
                        placeholder="Please enter"
                      />
                    </div>

                    <div>
                      <Label>Business Classification</Label>
                      <CustomSelect
                        options={businessClassificationOptions}
                        value={businessClassification}
                        onChange={sel(setBusinessClassification)}
                        placeholder="Please enter"
                      />
                    </div>

                    <div>
                      <Label>KYC Location</Label>
                      <CustomSelect
                        options={kycLocationOptions}
                        value={kycLocation}
                        onChange={sel(setKycLocation)}
                        placeholder="Please enter"
                      />
                    </div>

                    <div>
                      <Label>Business Sub Classification</Label>
                      <CustomSelect
                        options={businessSubClassificationOptions}
                        value={businessSubClassification}
                        onChange={sel(setBusinessSubClassification)}
                        placeholder="Please enter"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <Label>ISIC Code</Label>
                      <CustomSelect
                        options={isicCodeOptions}
                        value={isicCode}
                        onChange={sel(setIsicCode)}
                        placeholder="Search by code or description"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* ── Registration Details ── */}
              <div className="border border-th-gray-200 rounded-xl bg-white mb-4 px-4 md:px-6 py-6">
                <div className="w-full md:max-w-[964px]">
                  <h2 className="text-lg md:text-xl font-medium text-th-gray-800 mb-5">
                    Registration Details
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                    <div>
                      <Label htmlFor="reg-number">Registration Number</Label>
                      <Input
                        id="reg-number"
                        value={registrationNumber}
                        readOnly
                        className="bg-th-gray-100 cursor-not-allowed text-th-gray-600"
                      />
                    </div>

                    <div>
                      <Label htmlFor="client-coordinator">
                        Client Coordinator Division
                      </Label>
                      <Input
                        id="client-coordinator"
                        value={clientCoordinatorDivision}
                        readOnly
                        className="bg-th-gray-100 cursor-not-allowed text-th-gray-600"
                      />
                    </div>

                    <div>
                      <Label htmlFor="business-banking">
                        Business Banking Default
                      </Label>
                      <Input
                        id="business-banking"
                        value={businessBankingDefault}
                        readOnly
                        className="bg-th-gray-100 cursor-not-allowed text-th-gray-600"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* ── Business Sector ── */}
              <div className="border border-th-gray-200 rounded-xl bg-white mb-4 px-4 md:px-6 py-6">
                <div className="w-full md:max-w-[964px]">
                  <h2 className="text-lg md:text-xl font-medium text-th-gray-800 mb-5">
                    Business Sector
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                    <div>
                      <Label>Client Sector</Label>
                      <CustomSelect
                        options={clientSectorOptions}
                        value={clientSector}
                        onChange={sel(setClientSector)}
                        placeholder="Please enter"
                      />
                    </div>

                    <div>
                      <Label>Client Subsector</Label>
                      <CustomSelect
                        options={clientSubsectorOptions}
                        value={clientSubsector}
                        onChange={sel(setClientSubsector)}
                        placeholder="Please enter"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* ── Source of Wealth & Funds ── */}
              <div className="border border-th-gray-200 rounded-xl bg-white mb-4 px-4 md:px-6 py-6">
                <div className="w-full md:max-w-[964px]">
                  <h2 className="text-lg md:text-xl font-medium text-th-gray-800 mb-5">
                    Source of Wealth &amp; Funds
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                    <div>
                      <Label>Source of Wealth</Label>
                      <CustomSelect
                        options={sourceOfWealthOptions}
                        value={sourceOfWealth}
                        onChange={sel(setSourceOfWealth)}
                        placeholder="Please enter"
                      />
                    </div>

                    <div>
                      <Label>Source of Funds Type</Label>
                      <CustomSelect
                        options={sourceOfFundsTypeOptions}
                        value={sourceOfFundsType}
                        onChange={sel(setSourceOfFundsType)}
                        placeholder="Please enter"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <Label htmlFor="source-of-funds">Source of Funds</Label>
                      <textarea
                        id="source-of-funds"
                        placeholder="Please enter"
                        value={sourceOfFunds}
                        onChange={(e) => setSourceOfFunds(e.target.value)}
                        rows={4}
                        className="flex w-full rounded-lg border border-th-gray-600 focus:outline-none hover:border-th-primary-500 focus:border-th-primary-500 bg-white px-3 py-3 text-sm text-th-gray-800 placeholder:text-th-gray-600 placeholder:text-sm md:placeholder:text-base md:text-base resize-none"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* ── Address Details ── */}
              <div className="border border-th-gray-200 rounded-xl bg-white mb-4 px-4 md:px-6 py-6">
                <div className="w-full md:max-w-[964px]">
                  <h2 className="text-lg md:text-xl font-medium text-th-gray-800 mb-5">
                    Address Details
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                    <div>
                      <Label htmlFor="street-1">Street Address 1</Label>
                      <Input
                        id="street-1"
                        placeholder="Please enter"
                        value={streetAddress1}
                        onChange={(e) => setStreetAddress1(e.target.value)}
                      />
                    </div>

                    <div>
                      <Label htmlFor="street-2">Street Address 2</Label>
                      <Input
                        id="street-2"
                        placeholder="Please enter"
                        value={streetAddress2}
                        onChange={(e) => setStreetAddress2(e.target.value)}
                      />
                    </div>

                    <div>
                      <Label htmlFor="street-3">Street Address 3</Label>
                      <Input
                        id="street-3"
                        placeholder="Please enter"
                        value={streetAddress3}
                        onChange={(e) => setStreetAddress3(e.target.value)}
                      />
                    </div>

                    <div>
                      <Label htmlFor="street-4">Street Address 4</Label>
                      <Input
                        id="street-4"
                        placeholder="Please enter"
                        value={streetAddress4}
                        onChange={(e) => setStreetAddress4(e.target.value)}
                      />
                    </div>

                    <div>
                      <Label>Country</Label>
                      <CustomSelectWithIcon
                        value={country}
                        onChange={setCountry}
                      />
                    </div>

                    <div>
                      <Label htmlFor="city">City</Label>
                      <Input
                        id="city"
                        placeholder="Please enter"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                      />
                    </div>

                    <div>
                      <Label htmlFor="region">Region</Label>
                      <Input
                        id="region"
                        placeholder="Please enter"
                        value={region}
                        onChange={(e) => setRegion(e.target.value)}
                      />
                    </div>

                    <div>
                      <Label htmlFor="suburb">Suburb</Label>
                      <Input
                        id="suburb"
                        placeholder="Please enter"
                        value={suburb}
                        onChange={(e) => setSuburb(e.target.value)}
                      />
                    </div>

                    <div>
                      <Label htmlFor="postal-code">Postal Code</Label>
                      <Input
                        id="postal-code"
                        placeholder="Please enter"
                        value={postalCode}
                        onChange={(e) => setPostalCode(e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* ── Entity Activity ── */}
              <div className="border border-th-gray-200 rounded-xl bg-white mb-4 px-4 md:px-6 py-6">
                <div className="w-full md:max-w-[964px]">
                  <h2 className="text-lg md:text-xl font-medium text-th-gray-800 mb-5">
                    Entity Activity
                  </h2>
                  <div>
                    <p className="text-sm text-th-gray-800 font-normal mb-2">
                      Does Entity Actively Trade
                    </p>
                    <RadioGroup
                      value={activelyTrades}
                      onValueChange={setActivelyTrades}
                      className="flex flex-row gap-6"
                    >
                      <label className="flex items-center gap-2 cursor-pointer">
                        <RadioGroupItem value="yes" />
                        <span className="text-sm text-th-gray-800">Yes</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <RadioGroupItem value="no" />
                        <span className="text-sm text-th-gray-800">No</span>
                      </label>
                    </RadioGroup>
                  </div>
                </div>
              </div>

              {/* ── Contact Information ── */}
              <div className="border border-th-gray-200 rounded-xl bg-white mb-4 px-4 md:px-6 py-6">
                <div className="w-full md:max-w-[964px]">
                  <h2 className="text-lg md:text-xl font-medium text-th-gray-800 mb-5">
                    Contact Information
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                    <div>
                      <Label htmlFor="contact-first-name">First Name</Label>
                      <Input
                        id="contact-first-name"
                        placeholder="Please enter"
                        value={contactFirstName}
                        onChange={(e) => setContactFirstName(e.target.value)}
                      />
                    </div>

                    <div>
                      <Label htmlFor="contact-last-name">Last Name</Label>
                      <Input
                        id="contact-last-name"
                        placeholder="Please enter"
                        value={contactLastName}
                        onChange={(e) => setContactLastName(e.target.value)}
                      />
                    </div>

                    <div>
                      <Label htmlFor="contact-initials">Initials</Label>
                      <Input
                        id="contact-initials"
                        placeholder="Please enter"
                        value={contactInitials}
                        onChange={(e) => setContactInitials(e.target.value)}
                      />
                    </div>

                    <div>
                      <Label>Designation</Label>
                      <CustomSelect
                        options={designationOptions}
                        value={designation}
                        onChange={sel(setDesignation)}
                        placeholder="Please enter"
                      />
                    </div>

                    <div>
                      <Label htmlFor="contact-email">Email</Label>
                      <Input
                        id="contact-email"
                        type="email"
                        placeholder="Please enter"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                      />
                    </div>

                    <div>
                      <Label>Phone Number</Label>
                      <PhoneInput
                        dialCode={dialCode}
                        onDialCodeChange={setDialCode}
                        value={contactPhone}
                        onValueChange={setContactPhone}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* ── Risk & Relationship ── */}
              <div className="border border-th-gray-200 rounded-xl bg-white mb-4 px-4 md:px-6 py-6">
                <div className="w-full md:max-w-[964px]">
                  <h2 className="text-lg md:text-xl font-medium text-th-gray-800 mb-5">
                    Risk &amp; Relationship
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                    <div>
                      <Label>High Risk Business</Label>
                      <CustomSelect
                        options={highRiskBusinessOptions}
                        value={highRiskBusiness}
                        onChange={sel(setHighRiskBusiness)}
                        placeholder="Please enter"
                      />
                    </div>

                    <div>
                      <Label>Nature of Relationship</Label>
                      <CustomSelect
                        options={natureOfRelationshipOptions}
                        value={natureOfRelationship}
                        onChange={sel(setNatureOfRelationship)}
                        placeholder="Please enter"
                      />
                    </div>

                    <div>
                      <Label htmlFor="anticipated-activity">
                        Anticipated Level/Volume of Activity
                      </Label>
                      <Input
                        id="anticipated-activity"
                        placeholder="Please enter"
                        value={anticipatedActivity}
                        onChange={(e) =>
                          setAnticipatedActivity(e.target.value)
                        }
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* ── Actions ── */}
              <div className="border border-th-gray-200 px-4 md:px-6 py-6 rounded-xl bg-white flex flex-col gap-4">
                {submitError && (
                  <p
                    className="text-sm text-red-600"
                    role="alert"
                  >
                    {submitError}
                  </p>
                )}
                <div className="flex items-center justify-between gap-4">
                  <Button
                    variant="link"
                    size="primary"
                    className="uppercase tracking-wide text-th-primary-500 hover:bg-th-primary-500/10 hover:no-underline"
                    onClick={() => router.push("/onboarding")}
                    disabled={isSubmitting}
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
                      onClick={() => void handleSubmit()}
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Submitting…" : "Submit"}
                    </Button>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
