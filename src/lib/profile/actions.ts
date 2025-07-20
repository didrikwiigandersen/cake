'use server'

/**
 * Functions for the user profile page
 */

import { createClient } from "@/utils/supabase/server"
import { ProfileEventData } from "@/lib/types"

/**
 * Fetches all user data for the profile pahe
 */
export async function getProfileData(userId: string) {
    try {
        const supabase = await createClient()

        const { data, error } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', userId)
            .single()

        if (error) {
            console.error('Error fetching profile data:', error)
            return { data: null, error: error.message }
        }

        return { data: data || null, error: null }
        
    } catch (error) {
        console.error('Unexpected error in getProfileData:', error)
        return { data: null, error: 'An unexpected error occurred' }
    }
}

/*
 Fetches active events for the profile page with pagination
*/
export async function getActiveEvents(userId: string, limit: number = 5, offset: number = 0) {
    try {
        const supabase = await createClient()

        // Fetch events with basic data and location
        const { data: events, error } = await supabase
            .from('events')
            .select('id, title, start, end, image_url, venue, creator, location')
            .eq('creator', userId)
            .gte('end', new Date().toISOString())
            .order('start', { ascending: true })
            .range(offset, offset + limit - 1)
        
        if (error) {
            console.error('Error fetching active events:', error)
            return { data: null, error: error.message }
        }

        if (!events || events.length === 0) {
            return { data: [], error: null }
        }

        // Get event IDs and creator IDs
        const eventIds = events.map(event => event.id)
        const creatorIds = [...new Set(events.map(event => event.creator))]
        
        // Fetch creator profiles
        const { data: creators, error: creatorsError } = await supabase
            .from('profiles')
            .select('id, name, profile_img')
            .in('id', creatorIds)

        if (creatorsError) {
            console.error('Error fetching creators:', creatorsError)
            // Continue without creator data rather than failing
        }

        // Create a map of creator ID to creator data
        const creatorMap: Record<string, { name: string; profile_img: string | null }> = {}
        if (creators) {
            creators.forEach(creator => {
                creatorMap[creator.id] = {
                    name: creator.name || 'Unknown Creator',
                    profile_img: creator.profile_img
                }
            })
        }
        
        // Fetch tickets to calculate price ranges
        const { data: tickets, error: ticketsError } = await supabase
            .from('tickets')
            .select('event, price, currency')
            .in('event', eventIds)

        if (ticketsError) {
            console.error('Error fetching tickets:', ticketsError)
            // Continue without price data rather than failing
        }

        // Group tickets by event and calculate price ranges
        const pricesByEvent: Record<string, { min: number | null, max: number | null, currency?: string }> = {}
        
        if (tickets) {
            tickets.forEach(ticket => {
                if (!pricesByEvent[ticket.event]) {
                    pricesByEvent[ticket.event] = { min: null, max: null }
                }
                
                const price = ticket.price
                const current = pricesByEvent[ticket.event]
                
                if (current.min === null || price < current.min) {
                    current.min = price
                }
                if (current.max === null || price > current.max) {
                    current.max = price
                }
                
                // Use first currency found for the event
                if (!current.currency && ticket.currency) {
                    current.currency = ticket.currency
                }
            })
        }

        // Transform the data to match ProfileEventData type
        const transformedEvents = events.map(event => {
            const creatorData = creatorMap[event.creator] || { name: 'Unknown Creator', profile_img: null }
            
            return {
                id: event.id,
                title: event.title,
                start: event.start,
                end: event.end,
                image_url: event.image_url,
                venue: event.venue,
                creator_id: event.creator,
                creator_name: creatorData.name,
                creator_profile_img: creatorData.profile_img,
                location: event.location || null,
                price_min: pricesByEvent[event.id]?.min || null,
                price_max: pricesByEvent[event.id]?.max || null,
                currency: pricesByEvent[event.id]?.currency || 'NOK'
            }
        })

        return { data: transformedEvents, error: null }
    } catch (error) {
        console.error('Unexpected error in getActiveEvents:', error)
        return { data: null, error: 'An unexpected error occurred' }
    }
}

/*
 Fetches past events for the profile page with pagination
*/
export async function getPastEvents(userId: string, limit: number = 5, offset: number = 0) {
    try {
        const supabase = await createClient()

        // Fetch events with basic data and location
        const { data: events, error } = await supabase
            .from('events')
            .select('id, title, start, end, image_url, venue, creator, location')
            .eq('creator', userId)
            .lt('end', new Date().toISOString())
            .order('start', { ascending: false })
            .range(offset, offset + limit - 1)

        if (error) {
            console.error('Error fetching past events:', error)
            return { data: null, error: error.message }
        }

        if (!events || events.length === 0) {
            return { data: [], error: null }
        }

        // Get event IDs and creator IDs
        const eventIds = events.map(event => event.id)
        const creatorIds = [...new Set(events.map(event => event.creator))]
        
        // Fetch creator profiles
        const { data: creators, error: creatorsError } = await supabase
            .from('profiles')
            .select('id, name, profile_img')
            .in('id', creatorIds)

        if (creatorsError) {
            console.error('Error fetching creators:', creatorsError)
            // Continue without creator data rather than failing
        }

        // Create a map of creator ID to creator data
        const creatorMap: Record<string, { name: string; profile_img: string | null }> = {}
        if (creators) {
            creators.forEach(creator => {
                creatorMap[creator.id] = {
                    name: creator.name || 'Unknown Creator',
                    profile_img: creator.profile_img
                }
            })
        }
        
        // Fetch tickets to calculate price ranges
        const { data: tickets, error: ticketsError } = await supabase
            .from('tickets')
            .select('event, price, currency')
            .in('event', eventIds)

        if (ticketsError) {
            console.error('Error fetching tickets:', ticketsError)
            // Continue without price data rather than failing
        }

        // Group tickets by event and calculate price ranges
        const pricesByEvent: Record<string, { min: number | null, max: number | null, currency?: string }> = {}
        
        if (tickets) {
            tickets.forEach(ticket => {
                if (!pricesByEvent[ticket.event]) {
                    pricesByEvent[ticket.event] = { min: null, max: null }
                }
                
                const price = ticket.price
                const current = pricesByEvent[ticket.event]
                
                if (current.min === null || price < current.min) {
                    current.min = price
                }
                if (current.max === null || price > current.max) {
                    current.max = price
                }
                
                // Use first currency found for the event
                if (!current.currency && ticket.currency) {
                    current.currency = ticket.currency
                }
            })
        }

        // Transform the data to match ProfileEventData type
        const transformedEvents = events.map(event => {
            const creatorData = creatorMap[event.creator] || { name: 'Unknown Creator', profile_img: null }
            
            return {
                id: event.id,
                title: event.title,
                start: event.start,
                end: event.end,
                image_url: event.image_url,
                venue: event.venue,
                creator_id: event.creator,
                creator_name: creatorData.name,
                creator_profile_img: creatorData.profile_img,
                location: event.location || null,
                price_min: pricesByEvent[event.id]?.min || null,
                price_max: pricesByEvent[event.id]?.max || null,
                currency: pricesByEvent[event.id]?.currency || 'NOK'
            }
        })

        return { data: transformedEvents, error: null }
    } catch (error) {
        console.error('Unexpected error in getPastEvents:', error)
        return { data: null, error: 'An unexpected error occurred' }
    }
}

/**
 * Get total event count for a user (both active and past)
 */
export async function getTotalEventCount(userId: string) {
    try {
        const supabase = await createClient()

        const { count, error } = await supabase
            .from('events')
            .select('*', { count: 'exact', head: true })
            .eq('creator', userId)

        if (error) {
            console.error('Error fetching total event count:', error)
            return { data: 0, error: error.message }
        }

        return { data: count || 0, error: null }
    } catch (error) {
        console.error('Unexpected error in getTotalEventCount:', error)
        return { data: 0, error: 'An unexpected error occurred' }
    }
}
