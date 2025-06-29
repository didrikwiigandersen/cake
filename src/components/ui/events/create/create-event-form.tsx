"use client"

import { useState, useRef } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { DateAndTimePicker } from "./date-and-time-picker";
import AddressFinder from "./find-address";
import { Label } from "@radix-ui/react-label";
import FindVenue from "./find-venue";
import MapboxLocationPicker from "./mapbox-location-picker";
import { Venue, TicketType, LocationData } from "@/lib/types";
import { Info, Upload, X, Loader2, Plus, Trash2, Edit } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";

import { createEvent } from "@/lib/event/actions";

export default function CreateEventForm() {
    const router = useRouter();
    const [title, setTitle] = useState("");
    const [startDate, setStartDate] = useState<Date | undefined>();
    const [endDate, setEndDate] = useState<Date | undefined>();
    const [startTime, setStartTime] = useState("09:00");
    const [endTime, setEndTime] = useState("17:00");
    const [selectedVenue, setSelectedVenue] = useState<Venue | null>(null);
    
    // Description state for plain text
    const [description, setDescription] = useState("");
    
    // Location state
    const [selectedLocation, setSelectedLocation] = useState<LocationData | null>(null);
    
    // Image upload states
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [isUploading, setIsUploading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Ticket states
    const [tickets, setTickets] = useState<TicketType[]>([]);
    const [isTicketDialogOpen, setIsTicketDialogOpen] = useState(false);
    const [editingTicket, setEditingTicket] = useState<TicketType | null>(null);

    // Ticket form states
    const [ticketName, setTicketName] = useState("");
    const [ticketDescription, setTicketDescription] = useState("");
    const [ticketPrice, setTicketPrice] = useState("");
    const [ticketCurrency, setTicketCurrency] = useState("NOK");
    const [ticketQuantity, setTicketQuantity] = useState("");
    const [ticketEndDate, setTicketEndDate] = useState<Date | undefined>();
    const [ticketEndTime, setTicketEndTime] = useState("23:59");

    // Tag states
    const [tags, setTags] = useState<string[]>([]);
    const [currentTag, setCurrentTag] = useState("");

    // Age restriction state
    const [ageRestriction, setAgeRestriction] = useState<number | undefined>();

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

    // Handle adding a tag
    const handleAddTag = () => {
        const trimmedTag = currentTag.trim().toLowerCase()
        
        if (!trimmedTag) {
            toast.error('Please enter a tag')
            return
        }
        
        if (tags.length >= 5) {
            toast.error('Maximum 5 tags allowed')
            return
        }
        
        if (tags.includes(trimmedTag)) {
            toast.error('Tag already exists')
            return
        }
        
        setTags(prev => [...prev, trimmedTag])
        setCurrentTag('')
    }

    // Handle removing a tag
    const handleRemoveTag = (tagToRemove: string) => {
        setTags(prev => prev.filter(tag => tag !== tagToRemove))
    }

    // Handle Enter key press in tag input
    const handleTagKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault()
            handleAddTag()
        }
    }

    // Reset ticket form
    const resetTicketForm = () => {
        setTicketName("");
        setTicketDescription("");
        setTicketPrice("");
        setTicketCurrency("NOK");
        setTicketQuantity("");
        setTicketEndDate(undefined);
        setTicketEndTime("23:59");
        setEditingTicket(null);
    }

    // Open ticket dialog for adding new ticket
    const handleAddTicket = () => {
        if (tickets.length >= 5) {
            toast.error('Maximum 5 ticket types allowed');
            return;
        }
        resetTicketForm();
        setIsTicketDialogOpen(true);
    }

    // Open ticket dialog for editing existing ticket
    const handleEditTicket = (ticket: TicketType) => {
        setTicketName(ticket.name);
        setTicketDescription(ticket.description);
        setTicketPrice(ticket.price.toString());
        setTicketCurrency(ticket.currency);
        setTicketQuantity(ticket.quantity.toString());
        
        const endDate = new Date(ticket.end_period);
        setTicketEndDate(endDate);
        setTicketEndTime(endDate.toTimeString().slice(0, 5));
        
        setEditingTicket(ticket);
        setIsTicketDialogOpen(true);
    }

    // Save ticket (add or edit)
    const handleSaveTicket = () => {
        // Validation
        if (!ticketName.trim()) {
            toast.error('Ticket title is required');
            return;
        }
        if (!ticketDescription.trim()) {
            toast.error('Ticket description is required');
            return;
        }
        if (!ticketPrice || isNaN(Number(ticketPrice)) || Number(ticketPrice) <= 0) {
            toast.error('Please enter a valid price');
            return;
        }
        if (!ticketQuantity || isNaN(Number(ticketQuantity)) || Number(ticketQuantity) <= 0) {
            toast.error('Please enter a valid quantity');
            return;
        }
        if (!ticketEndDate) {
            toast.error('Please select an end date for ticket sales');
            return;
        }

        // Create end timestamp
        const endTimestamp = new Date(`${ticketEndDate.toISOString().split('T')[0]}T${ticketEndTime}:00`).toISOString();

        const newTicket: TicketType = {
            id: editingTicket?.id || Date.now().toString(), // Use existing ID or create temporary one
            name: ticketName.trim(),
            description: ticketDescription.trim(),
            price: Number(ticketPrice),
            currency: ticketCurrency,
            quantity: Number(ticketQuantity),
            end_period: endTimestamp
        };

        if (editingTicket) {
            // Update existing ticket
            setTickets(prev => prev.map(t => t.id === editingTicket.id ? newTicket : t));
        } else {
            // Add new ticket
            setTickets(prev => [...prev, newTicket]);
        }

        setIsTicketDialogOpen(false);
        resetTicketForm();
    }

    // Remove ticket
    const handleRemoveTicket = (ticketId: string) => {
        setTickets(prev => prev.filter(t => t.id !== ticketId));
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

        // Validate description is not empty
        if (!description.trim()) {
            toast.error('Event description is required. Please add a description.')
            return
        }
        
        setIsUploading(true)

        try {
            // Add selected file, description, tickets, tags, location, and age restriction
            formData.set('image', selectedFile)
            formData.set('description', description)
            formData.set('tickets', JSON.stringify(tickets))
            formData.set('tags', JSON.stringify(tags))
            formData.set('location', JSON.stringify(selectedLocation))
            formData.set('age_restriction', ageRestriction?.toString() || '')

            const result = await createEvent(formData)
            
            // Handle server-side validation errors
            if (result && !result.success) {
                toast.error(result.error)
                return
            }
            
            // Handle successful creation
            if (result && result.success) {
                toast.success('Event created successfully!')
                router.push('/explore')
                return
            }
            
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

                    {/* Tags */}
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-2">
                            <Label className="text-md">Tags</Label>
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Info className="w-4 h-4 text-muted-foreground cursor-pointer" />
                                </PopoverTrigger>
                                <PopoverContent className="w-80 text-sm">
                                    <p>
                                        Add up to 5 tags to help people discover your event. Tags should describe the music genre, event type, or atmosphere.
                                    </p>
                                </PopoverContent>
                            </Popover>
                        </div>
                        <div className="border-t border-gray-200 w-full"></div>
                        
                        {/* Tag Input */}
                        <div className="flex gap-2">
                            <Input
                                value={currentTag}
                                onChange={(e) => setCurrentTag(e.target.value)}
                                onKeyPress={handleTagKeyPress}
                                placeholder="Add a tag (e.g., electronic, house, techno)"
                                className="flex-1"
                                maxLength={20}
                            />
                            <Button
                                type="button"
                                onClick={handleAddTag}
                                disabled={tags.length >= 5 || !currentTag.trim()}
                                variant="outline"
                            >
                                Add
                            </Button>
                        </div>

                        {/* Display Tags */}
                        {tags.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                                {tags.map((tag, index) => (
                                    <Badge key={index} variant="secondary" className="flex items-center gap-1 pr-1">
                                        <span>{tag}</span>
                                        <button
                                            type="button"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                e.stopPropagation();
                                                handleRemoveTag(tag);
                                            }}
                                            className="ml-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-sm p-0.5 transition-colors cursor-pointer"
                                            title="Remove tag"
                                        >
                                            <X className="w-3 h-3" />
                                        </button>
                                    </Badge>
                                ))}
                            </div>
                        )}
                        
                        <p className="text-sm text-muted-foreground">
                            {tags.length}/5 tags added
                        </p>
                    </div>

                    {/* Location */}
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-2">
                            <Label className="text-md">Location</Label>
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Info className="w-4 h-4 text-muted-foreground cursor-pointer" />
                                </PopoverTrigger>
                                <PopoverContent className="w-80 text-sm">
                                    <p>
                                        Search for and select the location where your event will take place. This helps attendees find your event and provides accurate location information.
                                    </p>
                                </PopoverContent>
                            </Popover>
                        </div>
                        <div className="border-t border-gray-200 w-full"></div>
                        
                        <MapboxLocationPicker
                            selectedLocation={selectedLocation}
                            onLocationSelect={setSelectedLocation}
                            placeholder="Search for event location..."
                        />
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
                        
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Describe your event in detail..."
                            className="min-h-32 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                            rows={6}
                        />
                    </div>

                    {/* Restrictions */}
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-2">
                            <Label className="text-md">Restrictions</Label>
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Info className="w-4 h-4 text-muted-foreground cursor-pointer" />
                                </PopoverTrigger>
                                <PopoverContent className="w-80 text-sm">
                                    <p>
                                        Set any restrictions for your event, such as age limits or other requirements for attendees.
                                    </p>
                                </PopoverContent>
                            </Popover>
                        </div>
                        <div className="border-t border-gray-200 w-full"></div>
                        
                        {/* Age Restriction */}
                        <div className="flex flex-col gap-2">
                            <Label className="text-sm font-medium">Age Restriction</Label>
                            <div className="flex items-center gap-2">
                                <Input
                                    type="number"
                                    min="0"
                                    max="99"
                                    value={ageRestriction || ""}
                                    onChange={(e) => {
                                        const value = e.target.value;
                                        setAgeRestriction(value ? parseInt(value) : undefined);
                                    }}
                                    placeholder="18"
                                    className="w-20"
                                />
                                <span className="text-sm text-muted-foreground">years and older</span>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                Leave blank for no age restriction
                            </p>
                        </div>
                    </div>

                    {/* Ticketing */}
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-2">
                            <Label className="text-md">Ticketing</Label>
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Info className="w-4 h-4 text-muted-foreground cursor-pointer" />
                                </PopoverTrigger>
                                <PopoverContent className="w-80 text-sm">
                                    <p>
                                        Add different ticket types for your event. You can create up to 5 different ticket types with different prices and quantities.
                                    </p>
                                </PopoverContent>
                            </Popover>
                        </div>
                        <div className="border-t border-gray-200 w-full"></div>
                        
                        {/* Add Ticket Button */}
                        <Button 
                            type="button" 
                            variant="outline" 
                            onClick={handleAddTicket}
                            disabled={tickets.length >= 5}
                            className="w-fit"
                        >
                            <Plus className="w-4 h-4 mr-2" />
                            Add Ticket Type {tickets.length > 0 && `(${tickets.length}/5)`}
                        </Button>

                        {/* Ticket List */}
                        {tickets.length > 0 && (
                            <div className="space-y-3">
                                {tickets.map((ticket) => (
                                    <Card key={ticket.id} className="p-4">
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <h4 className="font-medium">{ticket.name}</h4>
                                                <p className="text-sm text-muted-foreground mt-1">{ticket.description}</p>
                                                <div className="flex items-center gap-4 mt-2 text-sm">
                                                    <span className="font-medium">{ticket.price} {ticket.currency}</span>
                                                    <span>{ticket.quantity} tickets</span>
                                                    <span>Sales end: {new Date(ticket.end_period).toLocaleDateString()}</span>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2 ml-4">
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => handleEditTicket(ticket)}
                                                >
                                                    <Edit className="w-4 h-4" />
                                                </Button>
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => handleRemoveTicket(ticket.id)}
                                                    className="text-red-500 hover:text-red-700"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        </div>
                                    </Card>
                                ))}
                            </div>
                        )}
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

            {/* Ticket Dialog */}
            <Dialog open={isTicketDialogOpen} onOpenChange={setIsTicketDialogOpen}>
                <DialogContent className="sm:max-w-[500px]">
                    <DialogHeader>
                        <DialogTitle>{editingTicket ? 'Edit Ticket Type' : 'Add Ticket Type'}</DialogTitle>
                        <DialogDescription>
                            {editingTicket ? 'Update the ticket details below.' : 'Create a new ticket type for your event.'}
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="ticket-title">Title <span className="text-red-500">*</span></Label>
                            <Input
                                id="ticket-title"
                                value={ticketName}
                                onChange={(e) => setTicketName(e.target.value)}
                                placeholder="e.g., General Admission, VIP, Early Bird"
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="ticket-description">Description <span className="text-red-500">*</span></Label>
                            <textarea
                                id="ticket-description"
                                value={ticketDescription}
                                onChange={(e) => setTicketDescription(e.target.value)}
                                placeholder="Describe what's included with this ticket..."
                                className="min-h-20 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                rows={3}
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            <div className="grid gap-2">
                                <Label htmlFor="ticket-price">Price <span className="text-red-500">*</span></Label>
                                <Input
                                    id="ticket-price"
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    value={ticketPrice}
                                    onChange={(e) => setTicketPrice(e.target.value)}
                                    placeholder="0.00"
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="ticket-currency">Currency</Label>
                                <Select value={ticketCurrency} onValueChange={setTicketCurrency}>
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="NOK">NOK</SelectItem>
                                        <SelectItem value="USD">USD</SelectItem>
                                        <SelectItem value="EUR">EUR</SelectItem>
                                        <SelectItem value="DKK">DKK</SelectItem>
                                        <SelectItem value="SEK">SEK</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="ticket-quantity">Quantity <span className="text-red-500">*</span></Label>
                            <Input
                                id="ticket-quantity"
                                type="number"
                                min="1"
                                value={ticketQuantity}
                                onChange={(e) => setTicketQuantity(e.target.value)}
                                placeholder="Number of tickets available"
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            <div className="grid gap-2">
                                <Label htmlFor="ticket-end-date">Sales End Date <span className="text-red-500">*</span></Label>
                                <Input
                                    id="ticket-end-date"
                                    type="date"
                                    value={ticketEndDate ? ticketEndDate.toISOString().split('T')[0] : ''}
                                    onChange={(e) => setTicketEndDate(e.target.value ? new Date(e.target.value) : undefined)}
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="ticket-end-time">Sales End Time</Label>
                                <Input
                                    id="ticket-end-time"
                                    type="time"
                                    value={ticketEndTime}
                                    onChange={(e) => setTicketEndTime(e.target.value)}
                                />
                            </div>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button className="cursor-pointer" type="button" variant="outline" onClick={() => setIsTicketDialogOpen(false)}>
                            Cancel
                        </Button>
                        <Button className="cursor-pointer" type="button" onClick={handleSaveTicket}>
                            {editingTicket ? 'Update Ticket' : 'Add Ticket'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </form>
    );
}