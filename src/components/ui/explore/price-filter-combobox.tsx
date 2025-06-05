"use client"

import * as React from "react"
import { DollarSign } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Slider } from "@/components/ui/slider"

interface PriceRange {
  min: number
  max: number
}

export function PriceFilterCombobox() {
  const [open, setOpen] = React.useState(false)
  const [tempRange, setTempRange] = React.useState<number[]>([0, 1000])
  const [appliedRange, setAppliedRange] = React.useState<PriceRange | null>(null)
  
  const minPrice = 0
  const maxPrice = 1000

  const handleSave = () => {
    const [min, max] = tempRange
    
    // Check if both values are at default (no filter)
    if (min === minPrice && max === maxPrice) {
      setAppliedRange(null)
    } else {
      setAppliedRange({ min, max })
    }
    
    setOpen(false)
  }

  const formatDisplayText = () => {
    if (!appliedRange) {
      return "Price"
    }

    const { min, max } = appliedRange
    
    // If min is at minimum and max is not at maximum
    if (min === minPrice && max !== maxPrice) {
      return `$${max} and below`
    }
    
    // If max is at maximum and min is not at minimum
    if (max === maxPrice && min !== minPrice) {
      return `$${min} and above`
    }
    
    // If both min and max are different from defaults
    if (min !== minPrice && max !== maxPrice) {
      return `$${min} → $${max}`
    }
    
    return "Price"
  }

  const formatSliderLabel = (value: number, isMin: boolean) => {
    if (isMin && value === minPrice) return "Min"
    if (!isMin && value === maxPrice) return "Max"
    return `$${value}`
  }

  return (
    <div className="flex items-center space-x-4">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button variant="outline" className="min-w-[120px] justify-start">
            <DollarSign className="mr-2 h-4 w-4 flex-shrink-0" />
            <span className="whitespace-nowrap">{formatDisplayText()}</span>
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-80 p-6" side="bottom" align="start">
          <div className="space-y-6">
            <div>
              <h4 className="font-medium text-sm text-foreground mb-4">Price Range</h4>
              
              {/* Price range display */}
              <div className="flex justify-between items-center mb-6">
                <div className="text-sm">
                  <span className="text-muted-foreground">Min: </span>
                  <span className="font-medium">
                    {formatSliderLabel(tempRange[0], true)}
                  </span>
                </div>
                <div className="text-sm">
                  <span className="text-muted-foreground">Max: </span>
                  <span className="font-medium">
                    {formatSliderLabel(tempRange[1], false)}
                  </span>
                </div>
              </div>

              {/* Slider */}
              <div className="px-2 mb-6">
                <Slider
                  value={tempRange}
                  onValueChange={setTempRange}
                  min={minPrice}
                  max={maxPrice}
                  step={10}
                  className="w-full"
                />
              </div>

              {/* Action buttons */}
              <div className="flex justify-between gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setTempRange([minPrice, maxPrice])
                    setAppliedRange(null)
                    setOpen(false)
                  }}
                  className="flex-1"
                >
                  Clear
                </Button>
                <Button
                  size="sm"
                  onClick={handleSave}
                  className="flex-1"
                >
                  Save
                </Button>
              </div>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  )
} 