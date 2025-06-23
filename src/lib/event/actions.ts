/* Actions for events */
'use server'

import { createClient } from "@/utils/supabase/server"
import { EventData } from "../types"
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
    location: z.string(),
    description: z.string().min(1, "Event description is required"),
    image_url: z.string().optional(),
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
        const { title, start_date, end_date, start_time, end_time, venue, location, description } = eventSchema.parse({
            title: formData.get('title') || 'Test Event',
            start_date: formData.get('start_date') || defaultStartDate,
            end_date: formData.get('end_date') || defaultEndDate,
            start_time: formData.get('start_time') || '19:00',
            end_time: formData.get('end_time') || '23:00',
            venue: formData.get('venue') || '',
            location: formData.get('location') || 'Test Location',
            description: formData.get('description') as string, // This will now be HTML from the rich text editor
        });

        // Validate that the description isn't just empty HTML tags
        const descriptionText = description.replace(/<[^>]*>/g, '').trim(); // Strip HTML tags for validation
        if (!descriptionText) {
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
                description // This is now HTML content from the rich text editor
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
        }

        revalidatePath('/events/create')
        //redirect('/explore')
    } catch (error) {
        if (error instanceof z.ZodError) {
            const errorMessage = error.errors.map(e => e.message).join(', ')
            return { success: false, error: `Validation error: ${errorMessage}` }
        }
        
        console.error('Error creating event:', error)
        return { success: false, error: 'An unexpected error occurred. Please try again.' }
    }
}