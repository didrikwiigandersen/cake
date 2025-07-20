/* Util file used to fetch data */

import { UserSettingsProfile, NavbarUser, SimpleEventCard } from "@/lib/types";
import { createClient } from "@/utils/supabase/server";
import { getUserId } from "@/lib/auth";

/*
Returns user information displayed on the settings/profile page.

@param {string} userId - The user's ID.
@returns {Promise<User>} A promise that resolves to the user object.
@throws {Error} If the database query fails or user not found.
*/
export async function getUserSettingsProfile(userId: string): Promise<UserSettingsProfile> {
    try {
        // Creates a fresh client for each request
        const supabase = await createClient();
        
        const { data: user, error } = await supabase
            .from('profiles')
            .select('id, name, profile_img, type, urls, date_of_birth, location')
            .eq('id', userId)
            .single()

        if (!user) {
            throw new Error(`User not found with ID: ${userId}`);
        }
        return user;
    } catch (error) {
        console.error('Database error:', error);
        throw error; // Re-throw the original error instead of masking it
    }
}

/*
Returns minimal user information for the navigation bar.

@returns {Promise<NavbarUser>} A promise that resolves to the navbar user object.
@throws {Error} If the user is not authenticated or database query fails.
*/
export async function getNavbarUserData(): Promise<NavbarUser> {
    try {
        // Get the authenticated user ID
        const userId = await getUserId();
        
        // Creates a fresh client for each request
        const supabase = await createClient();
        
        const { data: user, error } = await supabase
            .from('profiles')
            .select('name, profile_img')
            .eq('id', userId)
            .single()

        if (error || !user) {
            throw new Error(`Failed to fetch user data: ${error?.message || 'User not found'}`);
        }
        return user;
    } catch (error) {
        console.error('Database error:', error);
        throw error; // Re-throw the original error instead of masking it
    }
}

/**
 * Fetches events for the explore page with creator info and price range
 * 
 * @param {number} limit - Number of events to fetch (default: 12)
 * @returns {Promise<SimpleEventCard[]>} A promise that resolves to an array of simplified event cards
 * @throws {Error} If the database query fails
 */
export async function getExploreEvents(limit: number = 12): Promise<SimpleEventCard[]> {
    try {
        const supabase = await createClient();
        
        // Fetch active events (end time is in the future)
        const { data: events, error: eventsError } = await supabase
            .from('events')
            .select('id, title, start, image_url, creator, location')
            .gte('end', new Date().toISOString()) // Only future events
            .order('start', { ascending: true })
            .limit(limit);

        if (eventsError) {
            console.error('Error fetching events:', eventsError);
            throw new Error(`Failed to fetch events: ${eventsError.message}`);
        }

        if (!events || events.length === 0) {
            return [];
        }

        // Get event IDs and creator IDs
        const eventIds = events.map(event => event.id);
        const creatorIds = [...new Set(events.map(event => event.creator))];
        
        // Fetch creator profiles
        const { data: creators, error: creatorsError } = await supabase
            .from('profiles')
            .select('id, name, profile_img')
            .in('id', creatorIds);

        if (creatorsError) {
            console.error('Error fetching creators:', creatorsError);
            // Continue without creator data rather than failing
        }

        // Create a map of creator ID to creator data
        const creatorMap: Record<string, { name: string; profile_img: string | null }> = {};
        if (creators) {
            creators.forEach(creator => {
                creatorMap[creator.id] = {
                    name: creator.name || 'Unknown Creator',
                    profile_img: creator.profile_img
                };
            });
        }
        
        // Fetch tickets to calculate price ranges
        const { data: tickets, error: ticketsError } = await supabase
            .from('tickets')
            .select('event, price, currency')
            .in('event', eventIds);

        if (ticketsError) {
            console.error('Error fetching tickets:', ticketsError);
            // Continue without price data rather than failing completely
        }

        // Group tickets by event and calculate price ranges
        const pricesByEvent: Record<string, { min: number | null, max: number | null, currency?: string }> = {};
        
        if (tickets) {
            tickets.forEach(ticket => {
                if (!pricesByEvent[ticket.event]) {
                    pricesByEvent[ticket.event] = { min: null, max: null };
                }
                
                const price = ticket.price;
                const current = pricesByEvent[ticket.event];
                
                if (current.min === null || price < current.min) {
                    current.min = price;
                }
                if (current.max === null || price > current.max) {
                    current.max = price;
                }
                
                // Use first currency found for the event
                if (!current.currency && ticket.currency) {
                    current.currency = ticket.currency;
                }
            });
        }

        // Transform the data to match SimpleEventCard type
        const transformedEvents = events.map(event => {
            const creatorData = creatorMap[event.creator] || { name: 'Unknown Creator', profile_img: null };
            
            return {
                id: event.id,
                image_url: event.image_url || '/placeholder.png',
                title: event.title,
                start: event.start,
                creator_id: event.creator,
                creator_name: creatorData.name,
                creator_profile_img: creatorData.profile_img,
                location: event.location || null,
                price_min: pricesByEvent[event.id]?.min || null,
                price_max: pricesByEvent[event.id]?.max || null,
                currency: pricesByEvent[event.id]?.currency || 'NOK'
            };
        });

        return transformedEvents;
        
    } catch (error) {
        console.error('Database error in getExploreEvents:', error);
        throw error; // Re-throw the original error
    }
}






