/* DatePicker component
    Implemented using react-day-picker, shadcn/ui components, and this github repo:
    https://shadcn-datetime-picker.vercel.app/datetime-picker
*/

"use client"

import * as React from "react"
import { CalendarIcon } from "lucide-react"
import { format } from "date-fns"
import { DayPicker } from "react-day-picker"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface DatePickerProps {
  date?: Date
  onDateChange?: (date: Date | undefined) => void
  placeholder?: string
  disabled?: boolean
  className?: string
  isBirthDate?: boolean
}

export function DatePicker({
  date,
  onDateChange,
  placeholder = "Pick a date",
  disabled = false,
  className = "w-[240px]",
  isBirthDate = false
}: DatePickerProps) {
  const currentYear = new Date().getFullYear()
  const years = Array.from({ length: currentYear - 1899 }, (_, i) => currentYear - i)
  
  const [selectedDate, setSelectedDate] = React.useState<Date | undefined>(date)
  const [displayMonth, setDisplayMonth] = React.useState<Date>(
    date || (isBirthDate ? new Date(currentYear - 30, 0) : new Date())
  )

  React.useEffect(() => {
    setSelectedDate(date)
    if (date) {
      setDisplayMonth(date)
    }
  }, [date])

  const handleSelect = (selectedDate: Date | undefined) => {
    setSelectedDate(selectedDate)
    onDateChange?.(selectedDate)
  }

  const handleMonthChange = (month: string) => {
    const newDate = new Date(displayMonth.getFullYear(), parseInt(month), 1)
    setDisplayMonth(newDate)
  }

  const handleYearChange = (year: string) => {
    const newDate = new Date(parseInt(year), displayMonth.getMonth(), 1)
    setDisplayMonth(newDate)
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={cn(
            className,
            "justify-start text-left font-normal",
            !selectedDate && "text-muted-foreground"
          )}
          disabled={disabled}
        >
          <CalendarIcon className="mr-2 h-4 w-4" />
          {selectedDate ? format(selectedDate, "PPP") : <span>{placeholder}</span>}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        {/* Month/Year Navigation */}
        <div className="p-3 border-b">
          <div className="flex items-center gap-2 justify-center">
            <Select
              value={displayMonth.getMonth().toString()}
              onValueChange={handleMonthChange}
            >
              <SelectTrigger className="w-[110px] h-8">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Array.from({ length: 12 }, (_, i) => (
                  <SelectItem key={i} value={i.toString()}>
                    {format(new Date(2000, i), "MMMM")}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Select
              value={displayMonth.getFullYear().toString()}
              onValueChange={handleYearChange}
            >
              <SelectTrigger className="w-[100px] h-8">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="h-[200px]">
                {years.map((year) => (
                  <SelectItem key={year} value={year.toString()}>
                    {year}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        
        {/* Calendar */}
        <DayPicker
          mode="single"
          selected={selectedDate}
          onSelect={handleSelect}
          month={displayMonth}
          onMonthChange={setDisplayMonth}
          disabled={(date) => {
            if (isBirthDate) {
              return date > new Date() || date < new Date("1900-01-01")
            }
            return date < new Date("1900-01-01")
          }}
          className="p-3"
          classNames={{
            months: "flex flex-col sm:flex-row gap-2",
            month: "flex flex-col gap-4",
            caption: "hidden",
            table: "w-full border-collapse space-x-1",
            head_row: "flex",
            head_cell: "text-muted-foreground rounded-md w-8 font-normal text-[0.8rem]",
            row: "flex w-full mt-2",
            cell: "relative p-0 text-center text-sm focus-within:relative focus-within:z-20",
            day: "h-8 w-8 p-0 font-normal rounded-md hover:bg-accent hover:text-accent-foreground",
            day_selected: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground",
            day_today: "bg-accent text-accent-foreground",
            day_outside: "text-muted-foreground opacity-50",
            day_disabled: "text-muted-foreground opacity-50",
            day_hidden: "invisible",
          }}
        />
      </PopoverContent>
    </Popover>
  )
}

// Convenience component for birth dates
export function BirthDatePicker(props: Omit<DatePickerProps, 'isBirthDate'>) {
  return <DatePicker {...props} isBirthDate={true} placeholder="Select your birth date" />
}