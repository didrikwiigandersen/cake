"use client"

import * as React from "react"
import { CalendarIcon } from "lucide-react"
import { format, startOfWeek, endOfWeek, startOfMonth, endOfMonth, isEqual, addDays, isSameDay } from "date-fns"
import { DayPicker, DateRange } from "react-day-picker"
import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

type QuickSelectOption = {
  label: string
  value: "today" | "tomorrow" | "thisWeek" | "thisMonth" | "custom"
  dateRange?: DateRange
}

interface AppliedDateFilter {
  type: "today" | "tomorrow" | "thisWeek" | "thisMonth" | "custom"
  dateRange: DateRange
  label: string
}

export function DateFilterCombobox() {
  const [open, setOpen] = React.useState(false)
  const [tempSelection, setTempSelection] = React.useState<DateRange | undefined>()
  const [tempQuickSelect, setTempQuickSelect] = React.useState<string | null>(null)
  const [appliedFilter, setAppliedFilter] = React.useState<AppliedDateFilter | null>(null)

  const today = new Date()
  const tomorrow = addDays(today, 1)
  const weekStart = startOfWeek(today, { weekStartsOn: 1 }) // Monday
  const weekEnd = endOfWeek(today, { weekStartsOn: 1 })
  const monthStart = startOfMonth(today)
  const monthEnd = endOfMonth(today)

  const quickSelectOptions: QuickSelectOption[] = [
    {
      label: "Today",
      value: "today",
      dateRange: { from: today, to: today }
    },
    {
      label: "Tomorrow",
      value: "tomorrow",
      dateRange: { from: tomorrow, to: tomorrow }
    },
    {
      label: "This Week",
      value: "thisWeek", 
      dateRange: { from: weekStart, to: weekEnd }
    },
    {
      label: "This Month",
      value: "thisMonth",
      dateRange: { from: monthStart, to: monthEnd }
    }
  ]

  const handleQuickSelect = (option: QuickSelectOption) => {
    // Set tempSelection to highlight dates in calendar
    setTempSelection(option.dateRange)
    setTempQuickSelect(option.value)
  }

  const handleCustomDateSelect = (range: DateRange | undefined) => {
    setTempSelection(range)
    setTempQuickSelect("custom")
  }

  const handleSave = () => {
    // If quick select is chosen, use the predefined range
    if (tempQuickSelect && tempQuickSelect !== "custom") {
      const selectedOption = quickSelectOptions.find(opt => opt.value === tempQuickSelect)
      if (selectedOption) {
        setAppliedFilter({
          type: selectedOption.value,
          dateRange: selectedOption.dateRange!,
          label: formatQuickSelectLabel(selectedOption)
        })
        setOpen(false)
        return
      }
    }

    // Custom date selection
    if (!tempSelection?.from) {
      setAppliedFilter(null)
      setOpen(false)
      return
    }

    const label = tempSelection.to && !isEqual(tempSelection.from, tempSelection.to)
      ? `${format(tempSelection.from, "MMM d")} - ${format(tempSelection.to, "MMM d")}`
      : format(tempSelection.from, "MMM d, yyyy")
    
    setAppliedFilter({
      type: "custom",
      dateRange: tempSelection,
      label: label
    })
    
    setOpen(false)
  }

  const handleClear = () => {
    setTempSelection(undefined)
    setTempQuickSelect(null)
    setAppliedFilter(null)
    setOpen(false)
  }

  const formatQuickSelectLabel = (option: QuickSelectOption): string => {
    if (!option.dateRange?.from) return option.label

    const { from, to } = option.dateRange
    
    if (option.value === "today") {
      return `Today: ${format(from, "MMM d")}`
    }
    
    if (option.value === "tomorrow") {
      return `Tomorrow: ${format(from, "MMM d")}`
    }
    
    if (to && !isSameDay(from, to)) {
      return `${option.label}: ${format(from, "MMM d")} → ${format(to, "MMM d")}`
    }
    
    return `${option.label}: ${format(from, "MMM d")}`
  }

  const formatDisplayText = () => {
    if (!appliedFilter) {
      return "Date"
    }
    return appliedFilter.label
  }

  React.useEffect(() => {
    // Reset temp values when popover opens
    if (open) {
      if (appliedFilter) {
        setTempSelection(appliedFilter.dateRange)
        setTempQuickSelect(appliedFilter.type)
      } else {
        setTempSelection(undefined)
        setTempQuickSelect(null)
      }
    }
  }, [open, appliedFilter])

  const canSave = tempQuickSelect !== null || tempSelection?.from

  return (
    <div className="flex items-center space-x-4">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button variant="outline" className="min-w-[120px] justify-start">
            <CalendarIcon className="mr-2 h-4 w-4 flex-shrink-0" />
            <span className="whitespace-nowrap">{formatDisplayText()}</span>
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-96 p-0" side="bottom" align="start">
          <div className="p-6 space-y-6">
            {/* Quick Select Buttons */}
            <div className="space-y-3">
              <h4 className="font-medium text-sm text-foreground">Select Date</h4>
              <div className="flex flex-wrap gap-2">
                {quickSelectOptions.map((option) => (
                  <Button
                    key={option.value}
                    variant={tempQuickSelect === option.value ? "default" : "outline"}
                    size="sm"
                    className="h-8 px-3"
                    onClick={() => handleQuickSelect(option)}
                  >
                    {option.label}
                  </Button>
                ))}
              </div>
            </div>

            {/* Custom Date Selector */}
            <div className="space-y-3">
              <DayPicker
                mode="range"
                selected={tempSelection}
                onSelect={handleCustomDateSelect}
                disabled={(date) => date < new Date("1900-01-01")}
                className="border rounded-lg p-3 w-full mt-4"
                classNames={{
                  months: "flex flex-col sm:flex-row gap-4",
                  month: "flex flex-col gap-4 w-full",
                  caption: "flex justify-center items-center relative mb-4 px-2",
                  caption_label: "text-sm font-medium mx-auto",
                  nav: "flex items-center gap-1 absolute inset-0 justify-between",
                  nav_button: "h-7 w-7 bg-transparent hover:bg-accent rounded-md flex items-center justify-center",
                  nav_button_previous: "absolute left-0",
                  nav_button_next: "absolute right-0",
                  table: "w-full border-collapse",
                  head_row: "flex",
                  head_cell: "text-muted-foreground rounded-md w-9 font-normal text-[0.8rem] text-center flex-1",
                  row: "flex mt-2",
                  cell: "relative p-0 text-center text-sm focus-within:relative focus-within:z-20 flex-1",
                  day: "h-9 w-9 p-0 font-normal rounded-md hover:bg-accent hover:text-accent-foreground flex items-center justify-center mx-auto",
                  day_selected: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground",
                  day_today: "bg-accent text-accent-foreground",
                  day_outside: "text-muted-foreground opacity-50",
                  day_disabled: "text-muted-foreground opacity-50",
                  day_range_middle: "bg-accent/50",
                  day_range_start: "bg-primary text-primary-foreground",
                  day_range_end: "bg-primary text-primary-foreground",
                }}
              />
            </div>

            {/* Action Buttons */}
            <div className="flex justify-between gap-3 pt-4 border-t">
              <Button
                variant="outline"
                size="sm"
                onClick={handleClear}
                className="flex-1"
              >
                Clear
              </Button>
              <Button
                size="sm"
                onClick={handleSave}
                className="flex-1"
                disabled={!canSave}
              >
                Save
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  )
} 