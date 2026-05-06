"use client";

import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SubmissionSuccessProps {
  title: string;
  description?: string;
  referenceLabel: string;
  referenceNumber: string;
  onDone: () => void;
  buttonLabel?: string;
}

export function SubmissionSuccess({
  title,
  description,
  referenceLabel,
  referenceNumber,
  onDone,
  buttonLabel = "Done",
}: SubmissionSuccessProps) {
  return (
    <div className="border border-th-gray-200 rounded-xl bg-white px-6 py-16 flex flex-col items-center text-center">
      <div className="mb-8 flex items-center justify-center rounded-full bg-green-100 p-3">
        <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-green-700">
          <Check className="h-7 w-7 text-green-700" strokeWidth={2} />
        </div>
      </div>

      <p className="text-lg md:text-xl lg:text-2xl text-th-gray-800 font-normal mb-2">
        {title}
      </p>
      {description && (
        <p className="text-base text-th-gray-800 leading-relaxed mb-4">
          {description}
        </p>
      )}

      <p className="text-sm md:text-base text-th-gray-700 font-medium mb-8 mt-2">
        {referenceLabel}{" "}
        <span className="font-bold">{referenceNumber}</span>
      </p>

      <Button
        variant="primary"
        size="primary"
        className="md:min-w-56"
        onClick={onDone}
      >
        {buttonLabel}
      </Button>
    </div>
  );
}
