"use client"

import { useState, useRef } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { DateAndTimePicker } from "./date-and-time-picker";
import AddressFinder from "./find-address";
import { Label } from "@radix-ui/react-label";
import FindVenue from "./find-venue";
import { Venue } from "@/lib/types";
import { Info, Upload, X, Loader2 } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import TextEditor from "@/components/ui/events/create/editor/text-editor";
import TextEditor2, { TextEditor2Ref } from "./editor/text-editor-2";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import Image from "next/image";

import { createEvent } from "@/lib/event/actions";

export default function CreateEventForm() {
    const [title, setTitle] = useState("");
    const [startDate, setStartDate] = useState<Date | undefined>();
    const [endDate, setEndDate] = useState<Date | undefined>();
    const [startTime, setStartTime] = useState("09:00");
    const [endTime, setEndTime] = useState("17:00");
    const [selectedVenue, setSelectedVenue] = useState<Venue | null>(null);
    
    // Description state for the rich text editor
    const [description, setDescription] = useState("");
    const editorRef = useRef<TextEditor2Ref>(null);
    
    // Image upload states
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [isUploading, setIsUploading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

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

    // Handle removing selected image
    const handleRemoveImage = () => {
        setSelectedImage(null)
        setSelectedFile(null)
        if (fileInputRef.current) {
            fileInputRef.current.value = ''
        }
    }

    // Handle description change from editor
    const handleDescriptionChange = (html: string) => {
        setDescription(html)
    }

    // Handle form submission
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)
        
        // Client-side validation: Image is required
        if (!selectedFile) {
            toast.error('An event image is required. Please select an image.')
            return
        }

        // Get the latest HTML content from the editor
        const editorHTML = editorRef.current?.getHTML() || ''
        
        // Better validation: Extract text content and check if it's meaningful
        const textContent = editorHTML.replace(/<[^>]*>/g, '').trim()
        const hasRealContent = textContent.length > 0
        
        if (!editorHTML || !hasRealContent) {
            toast.error('Event description is required. Please add a description.')
            return
        }
        
        setIsUploading(true)

        try {
            // Add selected file and description
            formData.set('image', selectedFile)
            formData.set('description', editorHTML)

            const result = await createEvent(formData)
            
            // Handle server-side validation errors
            if (result && !result.success) {
                toast.error(result.error)
                return
            }
            
            // If we get here, the action either succeeded (redirected) or failed without returning
            // The redirect should happen automatically if successful
            
        } catch (error) {
            console.error('Form submission error:', error)
            toast.error('An unexpected error occurred')
        } finally {
            setIsUploading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <div className="flex">
                {/* Left Side */}
                <div className=" flex flex-col gap-6">

                    <div className="flex flex-col gap-4">
                        <Label className="text-md">Event Details</Label>
                        <div className="border-t border-gray-200 w-full"></div>
                        
                        {/* Title */}
                        <Input 
                            type="text"
                            name="title"
                            placeholder="Event title"
                            className="w-full"
                            defaultValue={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />

                        {/* Date & Time */}
                        <DateAndTimePicker 
                            startDate={startDate}
                            endDate={endDate}
                            startTime={startTime}
                            endTime={endTime}
                            onStartDateChange={setStartDate}
                            onEndDateChange={setEndDate}
                            onStartTimeChange={setStartTime}
                            onEndTimeChange={setEndTime}
                        />
                    </div>

                    {/* Repeats */}

                    {/* Place */}
                    <div className="flex flex-col gap-4">
                        <Label className="text-md">Location</Label>
                        <div className="border-t border-gray-200 w-full"></div>
                        
                        {/* Address */}
                        {/* <AddressFinder /> */}
                    </div>
                    
                    
                    {/* Venue */}
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-2">
                            <Label className="text-md">Find Venue</Label>
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Info className="w-4 h-4 text-muted-foreground cursor-pointer" />
                                </PopoverTrigger>
                                <PopoverContent className="w-80 text-sm">
                                    <p>
                                        Specify where the event will be held. The event will only be published when the venue accepts the event. Adding a venue puts the event on the venue's profile, increasing spread and visibility.
                                    </p>
                                </PopoverContent>
                            </Popover>
                        </div>
                        <div className="border-t border-gray-200 w-full"></div>
                        
                        {/* Hidden inputs for venue and location */}
                        <input type="hidden" name="venue" value={selectedVenue?.id || ''} />
                        <input type="hidden" name="location" value="" />
                        
                        <FindVenue 
                            selectedVenue={selectedVenue}
                            onVenueSelect={setSelectedVenue}
                        />
                    </div>


                    {/* Description */}
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-2">
                            <Label className="text-md">Description <span className="text-red-500">*</span></Label>
                        </div>
                        <div className="border-t border-gray-200 w-full"></div>
                        
                        {/* Hidden input for description - will be populated by the editor */}
                        <input type="hidden" name="description" value={description} />
                        
                        <TextEditor2 
                            ref={editorRef}
                            onChange={handleDescriptionChange}
                            placeholder="Describe your event in detail..."
                        />
                    </div>


                    


                </div>

                {/* Right Side */}
                <div className="w-1/2 ml-12">
                    {/* Event Image Upload */}
                    <div className="flex flex-col gap-4">
                        <Label className="text-md">Event Image <span className="text-red-500">*</span></Label>
                        <div className="border-t border-gray-200 w-full"></div>
                        <p className="text-muted-foreground text-sm">An event image is required. Maximum 5MB.</p>
                        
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
                        <div className="w-full max-w-md">
                            <div 
                                onClick={!isUploading ? triggerFileInput : undefined}
                                className={`relative transition-opacity ${!isUploading ? 'cursor-pointer hover:opacity-80' : 'cursor-not-allowed opacity-60'}`}
                            >
                                {selectedImage ? (
                                    <div className="relative w-full aspect-square rounded-md overflow-hidden">
                                        <Image 
                                            src={selectedImage} 
                                            alt="Event Image" 
                                            fill
                                            className="object-cover"
                                        />
                                        {/* Remove button */}
                                        <button
                                            type="button"
                                            onClick={(e) => {
                                                e.stopPropagation()
                                                handleRemoveImage()
                                            }}
                                            className="absolute top-2 right-2 w-8 h-8 bg-black/50 rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors cursor-pointer"
                                        >
                                            <X className="w-4 h-4" />
                                        </button>
                                    </div>
                                ) : (
                                    <div className="bg-muted/40 rounded-md aspect-square flex flex-col items-center justify-center gap-2 p-6 border border-dashed border-muted-foreground">
                                        <Upload className={`w-8 h-8 text-muted-foreground ${isUploading ? 'animate-pulse' : ''}`} />
                                        <p className="text-sm text-muted-foreground text-center">
                                            {isUploading ? 'Uploading...' : 'Upload event image'}
                                        </p>
                                        <p className="text-xs text-red-500 text-center">Required</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Submit event */}
            <div className="flex justify-end mt-4">
                <Button type="submit" disabled={isUploading} className={`${!isUploading ? 'cursor-pointer' : 'cursor-not-allowed'}`}>
                    {isUploading ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Creating...
                        </>
                    ) : (
                        'Create Event'
                    )}
                </Button>
            </div>
        </form>
    );
}