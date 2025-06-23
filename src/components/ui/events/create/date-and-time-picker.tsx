"use client"

import * as React from "react"
import { ChevronDownIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

interface DateAndTimePickerProps {
  startDate?: Date
  endDate?: Date
  startTime?: string
  endTime?: string
  onStartDateChange?: (date: Date | undefined) => void
  onEndDateChange?: (date: Date | undefined) => void
  onStartTimeChange?: (time: string) => void
  onEndTimeChange?: (time: string) => void
}

export function DateAndTimePicker({
  startDate,
  endDate,
  startTime = "09:00",
  endTime = "17:00",
  onStartDateChange,
  onEndDateChange,
  onStartTimeChange,
  onEndTimeChange,
}: DateAndTimePickerProps) {
  const [startDateOpen, setStartDateOpen] = React.useState(false)
  const [endDateOpen, setEndDateOpen] = React.useState(false)
  
  // Internal state as fallback if no external state is provided
  const [internalStartDate, setInternalStartDate] = React.useState<Date | undefined>(startDate)
  const [internalEndDate, setInternalEndDate] = React.useState<Date | undefined>(endDate)
  const [internalStartTime, setInternalStartTime] = React.useState(startTime)
  const [internalEndTime, setInternalEndTime] = React.useState(endTime)

  const handleStartDateChange = (date: Date | undefined) => {
    setInternalStartDate(date)
    onStartDateChange?.(date)
  }

  const handleEndDateChange = (date: Date | undefined) => {
    setInternalEndDate(date)
    onEndDateChange?.(date)
  }

  const handleStartTimeChange = (time: string) => {
    setInternalStartTime(time)
    onStartTimeChange?.(time)
  }

  const handleEndTimeChange = (time: string) => {
    setInternalEndTime(time)
    onEndTimeChange?.(time)
  }

  const currentStartDate = startDate ?? internalStartDate
  const currentEndDate = endDate ?? internalEndDate
  const currentStartTime = startTime ?? internalStartTime
  const currentEndTime = endTime ?? internalEndTime

  return (
    <div className="flex gap-4">
      {/* Hidden inputs for form submission */}
      <input 
        type="hidden" 
        name="start_date" 
        value={currentStartDate ? currentStartDate.toISOString().split('T')[0] : ''} 
      />
      <input 
        type="hidden" 
        name="end_date" 
        value={currentEndDate ? currentEndDate.toISOString().split('T')[0] : ''} 
      />

      {/* Start Date */}
      <div className="flex flex-col gap-2">
        <Popover open={startDateOpen} onOpenChange={setStartDateOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              id="start-date"
              className="w-48 justify-between font-normal"
            >
              {currentStartDate ? currentStartDate.toLocaleDateString() : "Select start date"}
              <ChevronDownIcon className="h-4 w-4 opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto overflow-hidden p-0" align="start">
            <Calendar
              mode="single"
              selected={currentStartDate}
              captionLayout="dropdown"
              onSelect={(date) => {
                handleStartDateChange(date)
                setStartDateOpen(false)
              }}
            />
          </PopoverContent>
        </Popover>
      </div>

      {/* Start Time */}
      <div className="flex flex-col gap-2">
        <Input
          type="text"
          id="start-time"
          name="start_time"
          value={currentStartTime}
          onChange={(e) => handleStartTimeChange(e.target.value)}
          className="w-16"
          placeholder="HH:MM"
          pattern="^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$"
          maxLength={5}
        />
      </div>

      {/* End Date */}
      <div className="flex flex-col gap-2">
        <Popover open={endDateOpen} onOpenChange={setEndDateOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              id="end-date"
              className="w-48 justify-between font-normal"
            >
              {currentEndDate ? currentEndDate.toLocaleDateString() : "Select end date"}
              <ChevronDownIcon className="h-4 w-4 opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto overflow-hidden p-0" align="start">
            <Calendar
              mode="single"
              selected={currentEndDate}
              captionLayout="dropdown"
              onSelect={(date) => {
                handleEndDateChange(date)
                setEndDateOpen(false)
              }}
              disabled={(date) => {
                // Disable dates before the start date
                return currentStartDate ? date < currentStartDate : false
              }}
            />
          </PopoverContent>
        </Popover>
      </div>

      {/* End Time */}
      <div className="flex flex-col gap-2">
        <Input
          type="text"
          id="end-time"
          name="end_time"
          value={currentEndTime}
          onChange={(e) => handleEndTimeChange(e.target.value)}
          className="w-16"
          placeholder="HH:MM"
          pattern="^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$"
          maxLength={5}
        />
      </div>
    </div>
  )
}
