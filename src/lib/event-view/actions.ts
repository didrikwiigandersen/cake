'use server'

import { createClient } from "@/utils/supabase/server"
import { TicketFromDatabase, LocationData } from "@/lib/types"

export type EventViewData = {
    id: string
    title: string
    start: string
    end: string
    description: string
    image_url: string
    location: LocationData | null
    age: number | null
    creator: {
        id: string
        name: string
        profile_img: string | null
        type: string | null
    }
    venue: {
        id: string
        name: string
        profile_img: string | null
        location: LocationData | null
    } | null
    tickets: TicketFromDatabase[]
    tags: string[]
}

export async function getEvent(eventId: string): Promise<{ data: EventViewData | null, error: string | null }> {
    try {
        const supabase = await createClient();
        
        // First, fetch the basic event data
        const { data: eventData, error: eventError } = await supabase
            .from('events')
            .select('id, title, start, end, description, image_url, creator, venue, tags, location, age')
            .eq('id', eventId)
            .single()

        if (eventError) {
            console.error('Error fetching event:', eventError)
            return { data: null, error: eventError.message }
        }

        if (!eventData) {
            return { data: null, error: 'Event not found' }
        }

        // Fetch creator profile
        const { data: creatorData, error: creatorError } = await supabase
            .from('profiles')
            .select('id, name, profile_img, type')
            .eq('id', eventData.creator)
            .single()

        if (creatorError) {
            console.error('Error fetching creator:', creatorError)
            return { data: null, error: 'Creator not found' }
        }

        // Fetch venue profile (optional)
        let venueData = null
        if (eventData.venue) {
            const { data: venue, error: venueError } = await supabase
                .from('profiles')
                .select('id, name, profile_img, location')
                .eq('id', eventData.venue)
                .single()

            if (venueError) {
                console.error('Error fetching venue:', venueError)
                // Don't return error for venue, just set it to null
            } else {
                venueData = venue
            }
        }

        // Fetch tickets for this event
        const { data: ticketsData, error: ticketsError } = await supabase
            .from('tickets')
            .select('id, event, name, description, price, currency, quantity, end_period, creator')
            .eq('event', eventData.id)
            .order('created_at', { ascending: true }) // Order by creation time

        if (ticketsError) {
            console.error('Error fetching tickets:', ticketsError)
            // Don't return error for tickets, just set empty array
        }

        // Transform the data to match our expected format
        const transformedData: EventViewData = {
            id: eventData.id,
            title: eventData.title,
            start: eventData.start,
            end: eventData.end,
            description: eventData.description,
            image_url: eventData.image_url,
            location: eventData.location || null,
            age: eventData.age || null,
            creator: {
                id: creatorData.id,
                name: creatorData.name,
                profile_img: creatorData.profile_img,
                type: creatorData.type
            },
            venue: venueData ? {
                id: venueData.id,
                name: venueData.name,
                profile_img: venueData.profile_img,
                location: venueData.location || null
            } : null,
            tickets: ticketsData || [],
            tags: eventData.tags || []
        }

        return { data: transformedData, error: null }

    } catch (error) {
        console.error('Unexpected error in getEvent:', error)
        return { data: null, error: 'An unexpected error occurred' }
    }
}

// title, start, end, description, image_url
// venue: links to user in profiles table, need to fetch: name
// creator: links to user in profiles table, need to fetch: image_url, name, type

// We consider the other information later and leave that as hardcoded values for now.