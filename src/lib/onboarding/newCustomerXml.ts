export type NewCustomerInternalContact = {
  firstName: string;
  lastName: string;
  designation: string;
  email: string;
  phoneNum: string;
};

export type NewCustomerCustContact = {
  firstName: string;
  lastName: string;
  initials: string;
  designation: string;
  email: string;
  phoneCountry: string;
  phoneNum: string;
};

export type NewCustomerProduct = {
  productGroup: string;
  productBusinessUnit: string;
};

export type NewCustomerPayload = {
  salesforceId: string;
  clientTypeOnBoard: string;
  businessClassification: string;
  entitySubclassification: string;
  kycTeamLocation: string;
  name: string;
  firstName: string;
  middleName: string;
  lastName: string;
  bsr: string;
  clientCoordinatorName: string;
  clientCoordinatorDivision: string;
  registrationNumber: string;
  primaryRelationshipHolder: string;
  highRiskBusiness: string;
  isicCode: string;
  expectedProducts: string;
  sourceOfWealth: string;
  sourceOfFunds: string;
  sourceOfFundsAmt: string;
  sourceOfFundsType: string;
  relationshipNature: string;
  anticipatedActivity: string;
  streetAddr1: string;
  streetAddr2: string;
  streetAddr3: string;
  streetAddr4: string;
  country: string;
  city: string;
  region: string;
  suburb: string;
  postalCode: string;
  entityActivelyTrades: string;
  bankRepMeetClient: string;
  phaseProfessionalClient: string;
  internalContacts: NewCustomerInternalContact[];
  custContacts: NewCustomerCustContact[];
  products: NewCustomerProduct[];
};

function escapeXml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function el(name: string, value: string): string {
  return `    <${name}>${escapeXml(value)}</${name}>`;
}

function internalContactsXml(contacts: NewCustomerInternalContact[]): string {
  const rows = contacts.map(
    (c) => `        <Internal_Contact>
            <First_Name>${escapeXml(c.firstName)}</First_Name>
            <Last_Name>${escapeXml(c.lastName)}</Last_Name>
            <Designation>${escapeXml(c.designation)}</Designation>
            <Email>${escapeXml(c.email)}</Email>
            <Phone_Num>${escapeXml(c.phoneNum)}</Phone_Num>
        </Internal_Contact>`,
  );
  return `    <Internal_Contacts>
${rows.join("\n")}
    </Internal_Contacts>`;
}

function custContactsXml(contacts: NewCustomerCustContact[]): string {
  const rows = contacts.map(
    (c) => `        <Cust_Contact>
            <First_Name>${escapeXml(c.firstName)}</First_Name>
            <Last_Name>${escapeXml(c.lastName)}</Last_Name>
            <Initials>${escapeXml(c.initials)}</Initials>
            <Designation>${escapeXml(c.designation)}</Designation>
            <Email>${escapeXml(c.email)}</Email>
            <Phone_Country>${escapeXml(c.phoneCountry)}</Phone_Country>
            <Phone_Num>${escapeXml(c.phoneNum)}</Phone_Num>
        </Cust_Contact>`,
  );
  return `    <Cust_Contacts>
${rows.join("\n")}
    </Cust_Contacts>`;
}

function productsXml(products: NewCustomerProduct[]): string {
  const rows = products.map(
    (p) => `        <Product>
            <Product_Group__c>${escapeXml(p.productGroup)}</Product_Group__c>
            <Product_Business_Unit>${escapeXml(p.productBusinessUnit)}</Product_Business_Unit>
        </Product>`,
  );
  return `    <Products>
${rows.join("\n")}
    </Products>`;
}

export function buildNewCustomerRequestXml(p: NewCustomerPayload): string {
  const internals =
    p.internalContacts.length > 0
      ? internalContactsXml(p.internalContacts)
      : `    <Internal_Contacts>
    </Internal_Contacts>`;

  const custs =
    p.custContacts.length > 0
      ? custContactsXml(p.custContacts)
      : `    <Cust_Contacts>
    </Cust_Contacts>`;

  const prods =
    p.products.length > 0
      ? productsXml(p.products)
      : productsXml([
          {
            productGroup: "To be added later",
            productBusinessUnit: "Compliance",
          },
        ]);

  return `<?xml version="1.0" encoding="UTF-8"?>
<Request
	xmlns="">
    <Operation>New Customer</Operation>
${el("Salesforce_ID", p.salesforceId)}
${el("Client_Type_OnBoard__c", p.clientTypeOnBoard)}
${el("Business_Classification__c", p.businessClassification)}
${el("Entity_Subclassification", p.entitySubclassification)}
${el("KYC_Team_Location", p.kycTeamLocation)}
${el("Name", p.name)}
${el("FirstName", p.firstName)}
${el("MiddleName", p.middleName)}
${el("LastName", p.lastName)}
${el("BSR", p.bsr)}
${el("Client_Coordinator_Name__c", p.clientCoordinatorName)}
${el("Client_Coordinator_Division__c", p.clientCoordinatorDivision)}
${el("Registration_Number", p.registrationNumber)}
${el("Primary_Relationship_Holder__c", p.primaryRelationshipHolder)}
${el("High_Risk_Business", p.highRiskBusiness)}
${el("ISIC_Code", p.isicCode)}
${el("Expected_Products", p.expectedProducts)}
${el("Source_Of_Wealth", p.sourceOfWealth)}
${el("Source_Of_Funds", p.sourceOfFunds)}
${el("Source_Of_Funds_Amt", p.sourceOfFundsAmt)}
${el("Source_Of_Funds_Type", p.sourceOfFundsType)}
${el("Relationship_Nature", p.relationshipNature)}
${el("Anticipated_Activity", p.anticipatedActivity)}
${el("Street_Addr_1", p.streetAddr1)}
${el("Street_Addr_2", p.streetAddr2)}
${el("Street_Addr_3", p.streetAddr3)}
${el("Street_Addr_4", p.streetAddr4)}
${el("Country", p.country)}
${el("City", p.city)}
${el("Region", p.region)}
${el("Suburb", p.suburb)}
${el("Postal_Code", p.postalCode)}
${el("Entity_Actively_Trades", p.entityActivelyTrades)}
${el("Bank_Rep_Meet_Client", p.bankRepMeetClient)}
${internals}
${custs}
${el("Phase_professional_client", p.phaseProfessionalClient)}
${prods}
</Request>`;
}
