import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "flex h-12 w-full rounded-lg border border-th-gray-600 focus:outline-none hover:border-th-primary-500 focus:border-th-primary-500 bg-white px-3 py-2 text-sm text-th-gray-800 placeholder:text-th-gray-600 placeholder:text-sm md:placeholder:text-base md:text-base file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-th-gray-800 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { Input }
