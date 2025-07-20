"use client"

import * as React from "react"
import { MapPin } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

type Status = {
  value: string
  label: string
}

const locations: Status[] = [
  {
    value: "Oslo",
    label: "Oslo, Norway",
  },
  {
    value: "Bergen",
    label: "Bergen, Norway",
  },
  {
    value: "Trondheim",
    label: "Trondheim, Norway",
  },
  {
    value: "Stavanger",
    label: "Stavanger, Norway",
  },
  {
    value: "Tromsø",
    label: "Tromsø, Norway",
  },
]

export function LocationFilterCombobox() {
  const [open, setOpen] = React.useState(false)
  const [selectedLocation, setSelectedLocation] = React.useState<Status | null>(
    null
  )

  return (
    <div className="flex items-center space-x-4">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button variant="outline" className="min-w-[120px] justify-start">
            <MapPin className="mr-2 h-4 w-4 flex-shrink-0" />
            <span className="whitespace-nowrap">{selectedLocation ? <>{selectedLocation.label}</> : <>Norway</>}</span>
          </Button>
        </PopoverTrigger>
        <PopoverContent className="p-0" side="right" align="start">
          <Command>
            <CommandList>
              <CommandInput placeholder="Search location..." />
              <CommandEmpty>No results found.</CommandEmpty>
              <CommandGroup>
                {locations.map((location) => (
                  <CommandItem
                    key={location.value}
                    value={location.value}
                    onSelect={(value) => {
                      setSelectedLocation(
                        locations.find((location) => location.value === value) ||
                          null
                      )
                      setOpen(false)
                    }}
                  >
                    {location.label}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  )
}
