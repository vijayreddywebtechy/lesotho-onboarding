"use client"

import * as React from "react"
import { CalendarIcon } from "lucide-react"
import { format } from "date-fns"

import { cn } from "@/lib/utils"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

interface DatePickerProps {
  value?: Date
  onChange?: (date: Date | undefined) => void
  placeholder?: string
  className?: string
}

function DatePicker({ value, onChange, placeholder = "Select", className }: DatePickerProps) {
  const [open, setOpen] = React.useState(false)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          className={cn(
            "flex h-12 w-full items-center justify-between rounded-lg border border-th-gray-600 bg-white px-3 py-2 text-sm hover:border-th-primary-500 focus:border-th-primary-500 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 md:text-base",
            value ? "text-th-gray-800" : "text-th-gray-600",
            className
          )}
        >
          <span>{value ? format(value, "dd/MM/yyyy") : placeholder}</span>
          <CalendarIcon className="h-5 w-5 shrink-0 text-th-primary-500" />
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={value}
          onSelect={(date) => {
            onChange?.(date)
            setOpen(false)
          }}
        />
      </PopoverContent>
    </Popover>
  )
}

export { DatePicker }
