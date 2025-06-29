"use client"

import * as React from "react"
import { Check, ChevronsUpDown, Info, Upload, X, Loader2, Trash2 } from "lucide-react"
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn, parseDomainFromUrl } from "@/lib/utils"
import { updateProfile, removeProfileImage } from "@/lib/profile-settings/actions"
import { toast } from "sonner"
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
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import Image from "next/image"
import { UserSettingsProfile, userTypes, LocationData } from "@/lib/types"
import MapboxLocationPicker from "@/components/ui/events/create/mapbox-location-picker"


export default function ProfileForm({ user }: { user: UserSettingsProfile }) {
    const [open, setOpen] = React.useState(false) // controls the popover
    const [value, setValue] = React.useState(user.type || "") // the user type
    const [urlInput, setUrlInput] = React.useState("") // the url input for tags

    const [selectedImage, setSelectedImage] = React.useState<string | null>(null) // preview of profile image
    const [selectedFile, setSelectedFile] = React.useState<File | null>(null) // stored the raw image data that will be sent to the server
    const [isUploading, setIsUploading] = React.useState(false) // tracks whether an upload is in progress; to show the loading indicator
    const [isImageUploading, setIsImageUploading] = React.useState(false) // specific loading state for image upload
    const [isDeleting, setIsDeleting] = React.useState(false) // tracks whether a delete operation is in progress
    const fileInputRef = React.useRef<HTMLInputElement>(null) // used to trigger the file input when the user clicks the upload button
    
    // State for managing social URLs
    const [addedUrls, setAddedUrls] = React.useState<{domain: string, url: string}[]>(
        user.urls?.map(url => ({ domain: parseDomainFromUrl(url), url })) || []
    )
    const [name, setName] = React.useState("") // the name of the user

    // State for managing location (for venue users)
    const [selectedLocation, setSelectedLocation] = React.useState<LocationData | null>(
        user.location || null
    )

    // Function to add URL
    const handleAddUrl = () => {
        if (!urlInput.trim()) return

        // Check URL limit (max 5)
        if (addedUrls.length >= 5) {
            toast.error('You can add a maximum of 5 URLs')
            return
        }

        const trimmedUrl = urlInput.trim()
        
        // Basic URL validation
        let validUrl = trimmedUrl
        if (!trimmedUrl.startsWith('http://') && !trimmedUrl.startsWith('https://')) {
            validUrl = `https://${trimmedUrl}`
        }

        try {
            new URL(validUrl) // Validate URL format
        } catch (error) {
            toast.error('Please enter a valid URL')
            return
        }

        const domain = parseDomainFromUrl(validUrl)
        const newUrl = { domain, url: validUrl }
        
        // Check if URL already exists
        const exists = addedUrls.some(item => item.url === validUrl)
        if (exists) {
            toast.error('This URL has already been added')
            return
        }

        setAddedUrls(prev => [...prev, newUrl])
        setUrlInput("")
    }

    // Function to remove URL
    const handleRemoveUrl = (index: number) => {
        setAddedUrls(prev => prev.filter((_, i) => i !== index))
    }


    // CHANGE
    // Handle image selection (preview only, no upload)
    const handleImageSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0]
        if (!file) return

        // Client-side validation
        const maxSize = 5 * 1024 * 1024 // 5MB
        const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/avif']

        if (file.size > maxSize) {
            toast.error('File size must be less than 5MB')
            return
        }

        if (!allowedTypes.includes(file.type)) {
            toast.error('Only JPEG, PNG, WebP, and AVIF files are allowed')
            return
        }

        // Store file and show preview
        setSelectedFile(file)
        const reader = new FileReader()
        reader.onload = (e) => {
            setSelectedImage(e.target?.result as string)
        }
        reader.readAsDataURL(file)
    }

    // Trigger file input
    const triggerFileInput = () => {
        fileInputRef.current?.click()
    }

    // Handle image deletion
    const handleDeleteImage = async () => {
        if (!user.profile_img) return
        
        setIsDeleting(true)
        
        try {
            const result = await removeProfileImage(user.profile_img)
            
            if (result.success) {
                // Clear any selected image preview
                setSelectedImage(null)
                setSelectedFile(null)
                if (fileInputRef.current) {
                    fileInputRef.current.value = ''
                }
            } else {
                toast.error(result.error || 'Failed to remove profile image')
            }
        } catch (error) {
            toast.error('An unexpected error occurred')
        } finally {
            setIsDeleting(false)
        }
    }

    /**
     * Handles the form submission.
     * @param formData - The form data containing the profile information.
     * @returns {Promise<void>} A promise that resolves when the form is submitted.
     * @throws {Error} If the form submission fails.
     */
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)
        
        // Set loading states immediately
        setIsUploading(true)
        if (selectedFile) {
            setIsImageUploading(true)
        }

        try {
            // Add form data
            if (name.trim()) formData.set('name', name.trim())
            // Always set type if it was changed (including empty string to clear it)
            if (value !== user.type) {
                formData.set('type', value || 'null') // Send 'null' string to indicate removal
            }

            // Add URLs (always send if changed, including empty array to clear URLs)
            const currentUrlsSet = new Set(user.urls || [])
            const newUrlsSet = new Set(addedUrls.map(item => item.url))
            
            // Check if URLs have changed
            const urlsChanged = currentUrlsSet.size !== newUrlsSet.size || 
                                [...currentUrlsSet].some(url => !newUrlsSet.has(url)) ||
                                [...newUrlsSet].some(url => !currentUrlsSet.has(url))
            
            if (urlsChanged) {
                if (addedUrls.length === 0) {
                    // Send special flag to indicate clearing URLs
                    formData.append('urls', 'CLEAR_URLS')
                } else {
                    addedUrls.forEach(url => {
                        formData.append('urls', url.url)
                    })
                }
            }

            // Add selected file if any
            if (selectedFile) {
                formData.set('image', selectedFile)
                // Pass current image URL for deletion
                if (user.profile_img) {
                    formData.set('currentImageUrl', user.profile_img)
                }
            }

            // Handle location data based on user type
            if (value === 'venue') {
                // Venue user - send location data or null
                if (selectedLocation) {
                    formData.set('location', JSON.stringify(selectedLocation))
                } else {
                    formData.set('location', 'null') // Send null to clear location
                }
            } else if (user.type === 'venue' && value !== 'venue') {
                // User was venue but changed to different type - clear location
                formData.set('location', 'null')
            }

            const result = await updateProfile(formData)

            if (result.success) {
                setName("") 
                
                if (selectedFile) {
                    setSelectedFile(null)
                    if (fileInputRef.current) {
                        fileInputRef.current.value = ''
                    }
                    // Don't clear selectedImage immediately - let it show the new image
                    // until the page revalidates with the new user.profile_img
                } else {
                    // No image upload, just clear any image preview
                    setSelectedImage(null)
                    setSelectedFile(null)
                    if (fileInputRef.current) {
                        fileInputRef.current.value = ''
                    }
                }
                
                // Reset image uploading state
                setIsImageUploading(false)
                
                // Show success feedback
                toast.success(result.message || 'Profile updated successfully!')
            } else {
                toast.error(result.error || 'Failed to update profile')
            }

        } catch (error) {
            toast.error('An unexpected error occurred')
        } finally {
            setIsUploading(false)
            setIsImageUploading(false)
        }
    }

    // Prevent Enter key from submitting the form on input fields (except URL input)
    const handleFormKeyDown = (e: React.KeyboardEvent<HTMLFormElement>) => {
        if (e.key === 'Enter' && e.target !== document.activeElement) {
            // Only prevent if not focused on URL input (which has its own Enter handler)
            const target = e.target as HTMLElement;
            if (target.tagName === 'INPUT' && !target.classList.contains('url-input')) {
                e.preventDefault()
            }
        }
    }

    return (
        <form onSubmit={handleSubmit} onKeyDown={handleFormKeyDown} className="m-8 flex flex-col gap-12">
            <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-4">
                    <Label className="text-md">Profile Details</Label>
                    <div className="border-t border-gray-200 w-full"></div>
                    <p className="text-muted-foreground text-sm">This information is displayed on your profile page.</p>
                </div>

                {/* Name */}
                <div className="flex flex-col gap-6">
                    <div className="flex flex-col gap-4">
                        <Label>Name</Label>
                        <Input 
                            type="text" 
                            placeholder={user.name} 
                            className="max-w-md placeholder:text-muted-foreground placeholder:opacity-50"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>
                    
                    {/* User Type */}
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-2">
                            <Label>User Type</Label>
                            <TooltipProvider>
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <Info className="w-4 h-4 text-muted-foreground cursor-pointer" />
                                    </TooltipTrigger>
                                    <TooltipContent>
                                        <p>Help others understand who you are. This will be shown on your profile.</p>
                                    </TooltipContent>
                                </Tooltip>
                            </TooltipProvider>
                        </div>
                        
                        <Popover open={open} onOpenChange={setOpen}>
                            <PopoverTrigger asChild>
                                <Button
                                    variant="outline"
                                    role="combobox"
                                    aria-expanded={open}
                                    className="max-w-md justify-between"
                                >
                                    <span className={!value ? 'text-muted-foreground opacity-50' : ''}>
                                        {value
                                            ? userTypes.find((type) => type.value === value)?.label
                                            : "Set user type..."}
                                    </span>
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

                    {/* Location - only show for venue users */}
                    {value === 'venue' && (
                        <div className="flex flex-col gap-4">
                            <div className="flex items-center gap-2">
                                <Label>Venue Location</Label>
                                <TooltipProvider>
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            <Info className="w-4 h-4 text-muted-foreground cursor-pointer" />
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            <p>Add your venue's address so event attendees can find you easily.</p>
                                        </TooltipContent>
                                    </Tooltip>
                                </TooltipProvider>
                            </div>
                            <div className="max-w-md">
                                <MapboxLocationPicker
                                    onLocationSelect={setSelectedLocation}
                                    selectedLocation={selectedLocation}
                                />
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Update Profile Image */}
            <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-4">
                    <Label className="text-md">Change your profile image</Label>
                    <div className="border-t border-gray-200 w-full"></div>
                    <p className="text-muted-foreground text-sm">The profile image will be shown on your profile page and on the events you host.</p>
                </div>
                <div className="w-56">
                    {/* Hidden file input */}
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/jpeg,image/jpg,image/png,image/webp,image/avif"
                        onChange={handleImageSelect}
                        disabled={isUploading}
                        className="hidden"
                    />
                    
                    {/* Image upload area */}
                    <div 
                        onClick={!isUploading ? triggerFileInput : undefined}
                        className={`relative transition-opacity ${!isUploading ? 'cursor-pointer hover:opacity-80' : 'cursor-not-allowed opacity-60'}`}
                    >
                        {selectedImage || user.profile_img ? (
                            <div className="relative w-full aspect-[4/5] rounded-md overflow-hidden">
                                <Image 
                                    src={selectedImage || user.profile_img!} 
                                    alt="Profile Image" 
                                    fill
                                    className="object-cover"
                                    onError={(e) => {
                                        // Handle broken image links (CDN cache issues)
                                        const target = e.target as HTMLImageElement;
                                        target.style.display = 'none';
                                    }}
                                />
                                {/* Loading overlay for image uploads */}
                                {isImageUploading && (
                                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-md z-10">
                                        <div className="flex flex-col items-center gap-2">
                                            <Loader2 className="w-8 h-8 animate-spin text-white" />
                                            <p className="text-white text-sm font-medium">Uploading...</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="bg-muted/40 rounded-md aspect-[4/5] flex flex-col items-center justify-center gap-2 p-6 border border-dashed border-muted-foreground">
                                <Upload className={`w-6 h-6 text-muted-foreground ${isUploading ? 'animate-pulse' : ''}`} />
                                <p className="text-sm text-muted-foreground text-center">
                                    {isUploading ? 'Uploading...' : 'Upload profile image'}
                                </p>
                            </div>
                        )}
                    </div>
                    
                    {/* Remove image button - only show if there's a saved profile image and not currently uploading */}
                    {user.profile_img && !isImageUploading && !isUploading && (
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={handleDeleteImage}
                            disabled={isDeleting || isUploading}
                            className="mt-3 w-full justify-start text-destructive border-destructive/20 hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30 cursor-pointer"
                        >
                            {isDeleting ? (
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            ) : (
                                <Trash2 className="mr-2 h-4 w-4" />
                            )}
                            {isDeleting ? 'Removing...' : 'Remove Image'}
                        </Button>
                    )}
                </div>
            </div>

            {/* URLs */}
            <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-2">
                        <Label className="text-md">URLs</Label>
                        <span className="text-sm text-muted-foreground">({addedUrls.length}/5)</span>
                    </div>
                    <div className="border-t border-gray-200 w-full"></div>
                    <p className="text-muted-foreground text-sm">Add links to your website, social media, spotify, and more. Maximum 5 URLs.</p>
                </div>
                <div className="flex flex-col gap-4">
                    <div className="flex gap-2">
                        <Input 
                            type="text" 
                            placeholder="Website URL" 
                            className="max-w-md url-input"
                            value={urlInput}
                            onChange={(e) => setUrlInput(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    e.preventDefault()
                                    if (addedUrls.length < 5) {
                                        handleAddUrl()
                                    }
                                }
                            }}
                            disabled={addedUrls.length >= 5}
                        />
                        <Button 
                            type="button"
                            variant="outline" 
                            onClick={handleAddUrl}
                            disabled={addedUrls.length >= 5 || !urlInput.trim() || isUploading}
                        >
                            Add
                        </Button>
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
                                        type="button"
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
            <Button type="submit" disabled={isUploading} className="w-24 mb-8 cursor-pointer">
                {isUploading ? 'Saving...' : 'Save'}
            </Button>
        </form>
    )
} 
