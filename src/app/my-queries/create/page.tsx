"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SubmissionSuccess } from "@/components/common/SubmissionSuccess";

import { MainLayout } from "@/components/layout/main-layout";
import { PageBreadcrumb } from "@/components/common/PageBreadcrumb";
import PageHeading from "@/components/common/PageHeading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import CustomSelect, { type SelectOption } from "@/components/common/CustomSelect";

// ── Options ────────────────────────────────────────────────────────────────────

const categoryOptions: SelectOption[] = [
  { value: "account", label: "Account Management" },
  { value: "compliance", label: "Compliance" },
  { value: "onboarding", label: "Onboarding" },
  { value: "payments", label: "Payments & Transfers" },
  { value: "technical", label: "Technical Support" },
  { value: "other", label: "Other" },
];

// ── Page ───────────────────────────────────────────────────────────────────────

export default function CreateQueryPage() {
  const router = useRouter();

  const [submitted, setSubmitted] = useState(false);
  const [subject, setSubject] = useState("");
  const [category, setCategory] = useState<SelectOption | null>(null);
  const [detail, setDetail] = useState("");

  const referenceNumber = "123456789";

  function handleSubmit() {
    setSubmitted(true);
  }

  return (
    <MainLayout>
      <div className="bg-background py-8">
        <div className="page-container">
          <PageBreadcrumb
            items={[
              { label: "My Queries", href: "/my-queries" },
              { label: "Create a query" },
            ]}
          />

          {!submitted ? (
            <>
              <PageHeading title="Create a Query" />

              {/* ── Form card ── */}
              <div className="border border-th-gray-200 rounded-xl bg-white mb-4 px-4 md:px-6 py-6">
                <h2 className="text-lg md:text-xl font-medium text-th-gray-800 mb-6">
                  Create a Case
                </h2>

                <div className="flex flex-col gap-5 max-w-[780px]">
                  <div>
                    <Label htmlFor="subject">Subject</Label>
                    <Input
                      id="subject"
                      placeholder="Please enter"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                    />
                  </div>

                  <div>
                    <Label>Query category</Label>
                    <CustomSelect
                      options={categoryOptions}
                      value={category}
                      onChange={(newValue, _) =>
                        setCategory(newValue as SelectOption | null)
                      }
                      placeholder="Please select the category"
                    />
                  </div>

                  <div>
                    <Label htmlFor="detail">
                      Provide detail (funds origin narrative)
                    </Label>
                    <textarea
                      id="detail"
                      rows={5}
                      placeholder="Please share more information about your query."
                      value={detail}
                      onChange={(e) => setDetail(e.target.value)}
                      className="w-full rounded-lg border border-th-gray-600 bg-white px-3 py-3 text-sm text-th-gray-800 placeholder:text-th-gray-600 md:text-base resize-none focus:outline-none hover:border-th-primary-500 focus:border-th-primary-500"
                    />
                  </div>
                </div>
              </div>

              {/* ── Actions ── */}
              <div className="border border-th-gray-200 px-4 md:px-6 py-6 rounded-xl bg-white flex items-center justify-between gap-4">
                <Button
                  variant="link"
                  size="primary"
                  className="uppercase tracking-wide text-th-primary-500 hover:bg-th-primary-500/10 hover:no-underline"
                  onClick={() => router.push("/my-queries")}
                >
                  Cancel
                </Button>
                <Button
                  variant="primary"
                  size="primary"
                  onClick={handleSubmit}
                >
                  Submit
                </Button>
              </div>
            </>
          ) : (
            <SubmissionSuccess
              title="Your request was submitted successfully."
              description="One of our executive will get back to you to resolve this."
              referenceLabel="Your reference number is"
              referenceNumber={referenceNumber}
              onDone={() => router.push("/my-queries")}
            />
          )}
        </div>
      </div>
    </MainLayout>
  );
}
