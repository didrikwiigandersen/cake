/* Actions for events */
'use server'

import { createClient } from "@/utils/supabase/server"
import { EventData } from "../types"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { z } from "zod"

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
    title: z.string().min(1),
    start_date: z.string(),
    end_date: z.string(), 
    start_time: z.string(),
    end_time: z.string(),
    venue: z.string(),
    location: z.string(),
    description: z.string(),
})

//const CreateEvent = eventSchema.omit({ id: true })

export async function createEvent(formData: FormData) {
    try {
        // Default values for testing
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        
        const defaultStartDate = today.toISOString().split('T')[0]; // YYYY-MM-DD format
        const defaultEndDate = tomorrow.toISOString().split('T')[0];

        const { title, start_date, end_date, start_time, end_time, venue, location, description } = eventSchema.parse( {
            title: formData.get('title') || 'Test Event',
            start_date: formData.get('start_date') || defaultStartDate,
            end_date: formData.get('end_date') || defaultEndDate,
            start_time: formData.get('start_time') || '19:00',
            end_time: formData.get('end_time') || '23:00',
            venue: formData.get('venue') || '',
            location: formData.get('location') || 'Test Location',
            description: formData.get('description') || 'This is a test event description.',
        });

        // Combine date and time into timestampz format
        const startTimestamp = new Date(`${start_date}T${start_time}:00`).toISOString();
        const endTimestamp = new Date(`${end_date}T${end_time}:00`).toISOString();

        const supabase = await createClient()
        
        // Get the authenticated user
        const { data: { user }, error: authError } = await supabase.auth.getUser()

        if (authError) {
            console.error('Error getting user:', authError);
        }        

        const { data, error } = await supabase
            .from('events')
            .insert({
                creator: user?.id, // The logged-in user who created the event
                title,
                start: startTimestamp,
                end: endTimestamp,
                venue: venue || null, // The selected venue's user ID
                description
            })
        
        if (error) {
            console.error('Error creating event:', error)
            // In case of error, redirect back to form
            redirect('/events/create')
            return
        }

        revalidatePath('/events/create')
        redirect('/events')
    } catch (error) {
        console.error('Error creating event:', error)
        // In a real app, you might want to handle errors differently
        // For now, we'll just redirect back to the form
        redirect('/events/create')
    }
}