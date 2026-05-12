/** Maps PhoneInput dial codes to country names expected in New Customer XML (Phone_Country). */
export const dialCodeToPhoneCountryName: Record<string, string> = {
  "+27": "South Africa",
  "+213": "Algeria",
  "+1": "United States",
  "+44": "United Kingdom",
  "+49": "Germany",
  "+33": "France",
  "+234": "Nigeria",
  "+254": "Kenya",
  "+233": "Ghana",
  "+258": "Mozambique",
  "+267": "Botswana",
  "+264": "Namibia",
  "+230": "Mauritius",
  "+268": "Eswatini",
  "+266": "Lesotho",
  "+256": "Uganda",
  "+255": "Tanzania",
  "+86": "China",
  "+91": "India",
  "+61": "Australia",
  "+55": "Brazil",
};

export function phoneCountryFromDialCode(dialCode: string): string {
  return dialCodeToPhoneCountryName[dialCode] ?? "";
}
