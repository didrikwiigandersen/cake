/* Profile settings page */

"use client"

import * as React from "react"
import { Check, ChevronsUpDown, Upload, X } from "lucide-react"
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn, parseDomainFromUrl } from "@/lib/utils"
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
import Image from "next/image"

const userTypes = [
  {
    value: "artist",
    label: "Artist",
  },
  {
    value: "producer",
    label: "Producer",
  },
  {
    value: "venue",
    label: "Venue",
  }
]

export default function ProfilePage() {
    const [open, setOpen] = React.useState(false)
    const [value, setValue] = React.useState("")
    const [urlInput, setUrlInput] = React.useState("")
    const [addedUrls, setAddedUrls] = React.useState<{domain: string, url: string}[]>([])

    // Function to add URL
    const handleAddUrl = () => {
        if (urlInput.trim()) {
            const domain = parseDomainFromUrl(urlInput.trim())
            const newUrl = { domain, url: urlInput.trim() }
            
            // Check if URL already exists
            const exists = addedUrls.some(item => item.url === urlInput.trim())
            if (!exists) {
                setAddedUrls(prev => [...prev, newUrl])
                setUrlInput("")
            }
        }
    }

    // Function to remove URL
    const handleRemoveUrl = (index: number) => {
        setAddedUrls(prev => prev.filter((_, i) => i !== index))
    }

    return (
        <div className="h-full w-full flex flex-col">
            <div className="m-8 flex flex-col gap-12">
                {/* Update Phone Number */}

                <div className="flex flex-col gap-6">
                    <div className="flex flex-col gap-4">
                        <Label className="text-md">Profile Details</Label>
                        <div className="border-t border-gray-200 w-full"></div>
                        <p className="text-muted-foreground text-sm">This information is displayed on your profile page.</p>
                    </div>

                    <div className="flex flex-col gap-6">
                        <div className="flex flex-col gap-4">
                            <Label>Name</Label>
                            <Input type="text" placeholder="Name" className="max-w-md"></Input>
                        </div>
                        
                        <div className="flex flex-col gap-4">
                            <Label>User Type</Label>
                            <Popover open={open} onOpenChange={setOpen}>
                                <PopoverTrigger asChild>
                                    <Button
                                        variant="outline"
                                        role="combobox"
                                        aria-expanded={open}
                                        className="max-w-md justify-between"
                                    >
                                        {value
                                            ? userTypes.find((type) => type.value === value)?.label
                                            : "Select user type..."}
                                        <ChevronsUpDown className="opacity-50" />
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="max-w-md p-0">
                                    <Command>
                                        <CommandInput placeholder="Search user type..." className="h-9" />
                                        <CommandList>
                                            <CommandEmpty>No user type found.</CommandEmpty>
                                            <CommandGroup>
                                                {userTypes.map((type) => (
                                                    <CommandItem
                                                        key={type.value}
                                                        value={type.value}
                                                        onSelect={(currentValue) => {
                                                            setValue(currentValue === value ? "" : currentValue)
                                                            setOpen(false)
                                                        }}
                                                    >
                                                        {type.label}
                                                        <Check
                                                            className={cn(
                                                                "ml-auto",
                                                                value === type.value ? "opacity-100" : "opacity-0"
                                                            )}
                                                        />
                                                    </CommandItem>
                                                ))}
                                            </CommandGroup>
                                        </CommandList>
                                    </Command>
                                </PopoverContent>
                            </Popover>
                        </div>
                    </div>
                </div>

                {/* Update Profile Image */}
                <div className="flex flex-col gap-6">
                    <div className="flex flex-col gap-4">
                        <Label className="text-md">Change your profile image</Label>
                        <div className="border-t border-gray-200 w-full"></div>
                        <p className="text-muted-foreground text-sm">The profile image is displayed on your profile page and on the events you host or are linked to.</p>
                    </div>
                    <div className="flex flex-col gap-4 w-56">
                        <Image 
                            src="/artist_placeholder.png" 
                            alt="Profile Image" 
                            width={100} 
                            height={100} 
                            className="rounded-md w-full h-auto"
                        />
                        <Button variant="outline" className="flex-1"><Upload />Update</Button>
                    </div>
                </div>

                {/* URLs */}
                <div className="flex flex-col gap-6">
                    <div className="flex flex-col gap-4">
                        <Label className="text-md">URLs</Label>
                        <div className="border-t border-gray-200 w-full"></div>
                        <p className="text-muted-foreground text-sm">Add links to your website, social media, spotify, and more.</p>
                    </div>
                    <div className="flex flex-col gap-4">
                        <div className="flex gap-2">
                            <Input 
                                type="text" 
                                placeholder="Website URL" 
                                className="max-w-md"
                                value={urlInput}
                                onChange={(e) => setUrlInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleAddUrl()}
                            />
                            <Button variant="outline" onClick={handleAddUrl}>Add</Button>
                        </div>
                        
                        {/* Display added URLs as badges */}
                        {addedUrls.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                                {addedUrls.map((item, index) => (
                                    <Badge 
                                        key={index} 
                                        variant="secondary" 
                                        className="flex items-center gap-1 pr-1"
                                    >
                                        <span>{item.domain}</span>
                                        <button
                                            onClick={() => handleRemoveUrl(index)}
                                            className="ml-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-sm p-0.5 transition-colors cursor-pointer"
                                            title="Remove URL"
                                        >
                                            <X className="h-3 w-3" />
                                        </button>
                                    </Badge>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
                <Button className="w-24 mb-8">Save</Button>
            </div>
        </div>
    )
}
