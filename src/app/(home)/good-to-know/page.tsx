"use client";

import { useRouter } from "next/navigation";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";

export default function Page() {
  const router = useRouter();

  return (
    <div className="bg-background py-8">
      <div className="page-container">
        <Breadcrumb className="mb-4">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Good to know</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <h1 className="text-2xl md:text-[28px] font-normal text-th-gray-950 leading-tight mb-6">
          Good to know
        </h1>

        {/* Content card */}
        <div className="border border-th-gray-200 rounded-xl bg-white mb-4 px-6 md:px-10 py-8">
          <div className="flex flex-col gap-4 text-sm text-th-gray-700 leading-relaxed">
            <p>
              Anti-money laundering regulations require us to obtain satisfactory verification of identity (identity being
              name, permanent residential address, date of birth, place of birth and nationality). In relation to companies
              this includes the company itself and the persons both operating the account and controlling the company as
              well as the shareholders and ultimate beneficial owners. These are designed to ensure that we have a full
              understanding of the control and ownership of the company, the nature of its activities and the purpose for
              which the bank account is required.
            </p>

            <p>
              It is therefore essential that for all applications we are provided with the following
              documentation/information as a minimum. Where there is insufficient space please provide information
              separately and refer to this in the relevant section of the form.
            </p>

            <div>
              <p>Completed Application Form and Mandate incorporating Board Resolution including:</p>
              <p>List of directors and authorised signatories of the company</p>
              <p>Details of shareholder and ultimate beneficial owners</p>
              <p>Completed telephone and facsimile indemnity (if required)</p>
              <p>Original or certified copy Certificate of Incorporation plus English translation if appropriate.</p>
              <p>Copy of latest annual report and accounts (where available).</p>
              <p>
                Original or certified copy of Memorandum and Articles of Association (or equivalent) plus English
                translation if appropriate.
              </p>
              <p>
                If the company was incorporated over 6 months prior to the date of the application, a certificate of good
                standing or equivalent.
              </p>
              <p>
                Original or certified copy of Nominee Agreement, if applicable.Original or certified copy of Register of
                Directors/Shareholders.
              </p>
            </div>

            <div>
              <p>Certified copies of extracts from the trust deed (if the company is owned by a trust) evidencing:</p>
              <p>The parties to the TrustThe date of the Trust</p>
              <p>The ability of the Trust to establish and maintain a bank accountIdentity of the beneficiary(ies)</p>
              <p>Identity of the settlor(s)</p>
              <p>Identity of the Protector (if any)</p>
              <p>
                Certified copies of the Deed(s) of Retirement and Appointment (if applicable), if the company is owned by
                a trust.
              </p>
            </div>

            <p>
              Depending upon the nature of the company&apos;s operations and activities additional documentation and/or
              information may be required. Please provide, for each party to the account (i.e. the persons who operate the
              account and those who ultimately own or control 25% or more of the shares or voting rights, and those with
              less than 25% of the shares or voting rights but nevertheless hold a controlling interest, including
              Settlor/Protector of Trust, if applicable), a legible, valid certified copy document from List A (do not
              attach originals) showing at least a specimen signature and a clear photograph of the party and the passport
              or document number. Each party should also sign their identity document if it does not contain a specimen
              signature. In addition we require an original, or certified copy, of a document from List B, which must show
              the name andpermanent address and must not be more than six months old.
            </p>

            <div>
              <p className="font-medium text-th-gray-800">DOCUMENT GUIDANCE</p>
            </div>

            <div>
              <p className="font-medium">List A (identity)</p>
              <p>
                Current full PassportGovernment issued identity cardA valid full UK, Channel Island or Isle of Man Driving
                Licence, provided it is not also supplied as evidence of address under list B
              </p>
            </div>

            <div>
              <p className="font-medium">List B (residential address confirmation)</p>
              <p>
                Utility bill: (e.g. electricity, rates etc. but not a mobile telephone bill)A Bank, Building Society or
                Credit Card statement from a recognised financial institution (excluding store cards)A valid full Driving
                Licence, provided it is not also supplied as evidence of identity under list A
              </p>
            </div>

            <div>
              <p className="font-medium text-th-gray-800">NOTE</p>
              <p>
                To be acceptable the certified copy document must be legible and include a statement along the lines of
                &ldquo;certified as a true copy of the original&rdquo; and in addition, for photographic documentation
                &ldquo;the photograph bears a true likeness to (enter name of individual).&rdquo; This statement must be
                signed and dated by the person certifying. The following people can certify documents:
              </p>
              <p>a Lawyer or Notary Public (who is a member of a recognised professional body)</p>
              <p>an Actuary or Accountant (who is a member of a recognised professional body)</p>
              <p>a member of the Judiciary - a Senior Civil Servant</p>
              <p>a Director, Manager or Company Secretary of a bank or regulated financial services business</p>
            </div>

            <p>
              The certifier should by means of stamp or otherwise state their name, profession, address and contact
              details.
            </p>

            <p>
              Documents that are not certified in accordance with these criteria are not acceptable. On an ongoing basis if
              there is a material change to the company or its activities it is important that the Bank is kept informed.
              If you have any questions whilst you are completing the application form, please feel free to call one of the
              team so that we can talk you through anyissues and assist in progressing your application.
            </p>

            <p>
              We reserve the right to decline applications or seek additional information to reach a position where we are
              able to approve the opening of an account.
            </p>

            <p>
              This application form is used to collect certain personal information which is necessary for us to provide
              the Company with the banking services required and to comply with applicable Anti-Money Laundering and due
              diligence legislation. For further details on how we use the personal information provided to us in this
              form, and the owner&apos;s rights in relation to use of this personal information, please refer to our
              client privacystatement at www.international.standardbank.com/privacystatement.
            </p>

            <p>
              Where personal information has been provided please ensure that all parties to whom this information relates
              are also made aware of our client privacy statement.
            </p>
          </div>
        </div>

        {/* Action bar */}
        <div className="border border-th-gray-200 px-4 md:px-6 py-4 rounded-xl bg-white flex items-center justify-between gap-4">
          <Button
            variant="link"
            size="primary"
            className="uppercase tracking-wide text-th-primary-500 hover:bg-th-primary-500/10 hover:no-underline"
          >
            Cancel
          </Button>
          <Button
            variant="primary"
            size="primary"
            className="uppercase tracking-wide"
            onClick={() => router.push("/instructions-guidance")}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
