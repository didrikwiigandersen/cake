/* Actions for events */
'use server'

import { createClient } from "@/utils/supabase/server"
import { EventData, TicketType } from "../types"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { z } from "zod"
import { uploadEventImage } from "@/utils/event/update"

export async function findVenue(search: string) {
    try {
        const supabase = await createClient()
        
        const { data, error } = await supabase
            .from('profiles')
            .select('id, name, profile_img')
            .eq('type', 'venue')
            .ilike('name', `%${search}%`)
            .limit(5)
        
        if (error) {
            console.error('Error searching venues:', error)
            return { data: [], error: error.message }
        }
            
        return { data: data || [], error: null }
    
    } catch (error) {
        console.error('Unexpected error in findVenue:', error)
        return { data: [], error: 'An unexpected error occurred' }
    }
}

/*
    Functions for creating an event
*/

const eventSchema = z.object({ // ADD MORE FIELDS HERE
    title: z.string().min(1, "Event title is required"),
    start_date: z.string(),
    end_date: z.string(), 
    start_time: z.string(),
    end_time: z.string(),
    venue: z.string(),
    description: z.string().min(1, "Event description is required"),
    image_url: z.string().optional(),
    tags: z.array(z.string()).optional(),
})

//const CreateEvent = eventSchema.omit({ id: true })

export async function createEvent(formData: FormData) {
    try {
        // Default values for testing dates
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        
        const defaultStartDate = today.toISOString().split('T')[0]; // YYYY-MM-DD format
        const defaultEndDate = tomorrow.toISOString().split('T')[0];

        // Parse and validate form data
        const { title, start_date, end_date, start_time, end_time, venue, description } = eventSchema.parse({
            title: formData.get('title') || 'Test Event',
            start_date: formData.get('start_date') || defaultStartDate,
            end_date: formData.get('end_date') || defaultEndDate,
            start_time: formData.get('start_time') || '19:00',
            end_time: formData.get('end_time') || '23:00',
            venue: formData.get('venue') || '',
            description: formData.get('description') as string, // This is now plain text
        });

        // Validate that the description is not empty
        if (!description.trim()) {
            return { success: false, error: 'Event description is required. Please add a description.' }
        }

        // Get image file from form data
        const image = formData.get('image') as File | null

        // Validate that image is provided (required)
        if (!image || image.size === 0) {
            return { success: false, error: 'An event image is required. Please select an image.' }
        }

        // Validate image properties
        const maxSize = 5 * 1024 * 1024 // 5MB
        const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/avif']

        if (image.size > maxSize) {
            return { success: false, error: 'Image file size must be less than 5MB' }
        }

        if (!allowedTypes.includes(image.type)) {
            return { success: false, error: 'Only JPEG, PNG, WebP, and AVIF image files are allowed' }
        }

        // Parse tickets from form data
        let tickets: TicketType[] = [];
        const ticketsData = formData.get('tickets') as string;
        if (ticketsData) {
            try {
                tickets = JSON.parse(ticketsData);
                
                // Validate tickets
                if (tickets.length > 5) {
                    return { success: false, error: 'Maximum 5 ticket types allowed' }
                }
                
                for (const ticket of tickets) {
                    if (!ticket.name.trim()) {
                        return { success: false, error: 'All tickets must have a title' }
                    }
                    if (!ticket.description.trim()) {
                        return { success: false, error: 'All tickets must have a description' }
                    }
                    if (ticket.price <= 0) {
                        return { success: false, error: 'All tickets must have a valid price' }
                    }
                    if (ticket.quantity <= 0) {
                        return { success: false, error: 'All tickets must have a valid quantity' }
                    }
                    if (!ticket.end_period) {
                        return { success: false, error: 'All tickets must have an end date for sales' }
                    }
                }
            } catch (error) {
                console.error('Error parsing tickets:', error);
                return { success: false, error: 'Invalid ticket data' }
            }
        }

        // Parse tags from form data
        let tags: string[] = [];
        const tagsData = formData.get('tags') as string;
        if (tagsData) {
            try {
                tags = JSON.parse(tagsData);
                
                // Validate tags
                if (tags.length > 5) {
                    return { success: false, error: 'Maximum 5 tags allowed' }
                }
                
                // Validate each tag
                for (const tag of tags) {
                    if (!tag.trim()) {
                        return { success: false, error: 'All tags must be non-empty' }
                    }
                    if (tag.length > 20) {
                        return { success: false, error: 'Tags must be 20 characters or less' }
                    }
                }
                
                // Remove duplicates and ensure lowercase
                tags = [...new Set(tags.map(tag => tag.trim().toLowerCase()))]
            } catch (error) {
                console.error('Error parsing tags:', error);
                return { success: false, error: 'Invalid tag data' }
            }
        }

        // Parse location from form data
        let locationData = null;
        const locationString = formData.get('location') as string;
        if (locationString && locationString !== 'null') {
            try {
                const parsedLocation = JSON.parse(locationString);
                
                // Validate location data
                if (parsedLocation && typeof parsedLocation === 'object') {
                    if (!parsedLocation.address || typeof parsedLocation.address !== 'string') {
                        return { success: false, error: 'Location must have a valid address' }
                    }
                    
                    if (!parsedLocation.coordinates || 
                        typeof parsedLocation.coordinates.lat !== 'number' || 
                        typeof parsedLocation.coordinates.lng !== 'number') {
                        return { success: false, error: 'Location must have valid coordinates' }
                    }
                    
                    locationData = parsedLocation;
                }
            } catch (error) {
                console.error('Error parsing location:', error);
                return { success: false, error: 'Invalid location data' }
            }
        }

        // Parse age restriction from form data
        let ageRestriction: number | null = null;
        const ageRestrictionString = formData.get('age_restriction') as string;
        if (ageRestrictionString && ageRestrictionString.trim()) {
            const age = parseInt(ageRestrictionString);
            if (!isNaN(age) && age >= 0 && age <= 99) {
                ageRestriction = age;
            } else {
                return { success: false, error: 'Age restriction must be a valid number between 0 and 99' }
            }
        }

        // Combine date and time into timestampz format
        const startTimestamp = new Date(`${start_date}T${start_time}:00`).toISOString();
        const endTimestamp = new Date(`${end_date}T${end_time}:00`).toISOString();

        const supabase = await createClient()
        
        // Get the authenticated user
        const { data: { user }, error: authError } = await supabase.auth.getUser()

        if (authError) {
            console.error('Error getting user:', authError);
            return { success: false, error: 'Authentication failed' }
        }        

        // Insert event first to get the event ID
        const { data: eventData, error: eventError } = await supabase
            .from('events')
            .insert({
                creator: user?.id, // The logged-in user who created the event
                title,
                start: startTimestamp,
                end: endTimestamp,
                venue: venue || null, // The selected venue's user ID
                description, // This is now plain text content
                tags: tags.length > 0 ? tags : null, // Include tags if any are provided
                location: locationData, // Include location if provided
                age: ageRestriction // Include age restriction if provided
            })
            .select('id')
            .single()
        
        if (eventError) {
            console.error('Error creating event:', eventError)
            return { success: false, error: 'Failed to create event. Please try again.' }
        }

        let imageUrl: string | undefined

        // Handle image upload (required)
        if (eventData?.id) {
            const uploadResult = await uploadEventImage(image, eventData.id)
            
            if (!uploadResult.success) {
                // Image upload failed - delete the created event to maintain consistency
                console.error('Image upload failed, rolling back event creation')
                
                const { error: deleteError } = await supabase
                    .from('events')
                    .delete()
                    .eq('id', eventData.id)
                
                if (deleteError) {
                    console.error('Failed to rollback event creation:', deleteError)
                }
                
                return { success: false, error: uploadResult.error || 'Failed to upload image. Please try again.' }
            }
            
            imageUrl = uploadResult.imageUrl
            
            // Update event with image URL
            const { error: updateError } = await supabase
                .from('events')
                .update({ image_url: imageUrl })
                .eq('id', eventData.id)
            
            if (updateError) {
                console.error('Error updating event with image URL:', updateError)
                
                // Clean up: delete the uploaded image and event
                if (imageUrl) {
                    const urlParts = imageUrl.split('/events/')
                    if (urlParts.length > 1) {
                        const filePath = urlParts[1]
                        await supabase.storage.from('events').remove([filePath])
                    }
                }
                
                await supabase
                    .from('events')
                    .delete()
                    .eq('id', eventData.id)
                
                return { success: false, error: 'Failed to save image URL. Please try again.' }
            }

            // Create tickets if any are provided
            if (tickets.length > 0) {
                const ticketInserts = tickets.map(ticket => ({
                    event: eventData.id,
                    name: ticket.name,
                    description: ticket.description,
                    price: ticket.price,
                    currency: ticket.currency,
                    quantity: ticket.quantity,
                    end_period: ticket.end_period,
                    creator: user?.id
                }));

                const { error: ticketError } = await supabase
                    .from('tickets')
                    .insert(ticketInserts)

                if (ticketError) {
                    console.error('Error creating tickets:', ticketError)
                    
                    // Clean up: delete the uploaded image and event
                    if (imageUrl) {
                        const urlParts = imageUrl.split('/events/')
                        if (urlParts.length > 1) {
                            const filePath = urlParts[1]
                            await supabase.storage.from('events').remove([filePath])
                        }
                    }
                    
                    await supabase
                        .from('events')
                        .delete()
                        .eq('id', eventData.id)
                    
                    return { success: false, error: 'Failed to create tickets. Please try again.' }
                }
            }
        }

        revalidatePath('/events/create')
        
        // Return success before redirect to avoid redirect error logs
        return { success: true }
    } catch (error) {
        if (error instanceof z.ZodError) {
            const errorMessage = error.errors.map(e => e.message).join(', ')
            return { success: false, error: `Validation error: ${errorMessage}` }
        }
        
        console.error('Error creating event:', error)
        return { success: false, error: 'An unexpected error occurred. Please try again.' }
    }
}