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

        const { data, error } = await supabase
            .from('events')
            .select('id, title, start, end, image_url, venue')
            .eq('creator', userId)
            .gte('end', new Date().toISOString())
            .order('start', { ascending: true })
            .range(offset, offset + limit - 1)
        if (error) {
            console.error('Error fetching active events:', error)
            return { data: null, error: error.message }
        }
        return { data: data as ProfileEventData[] || [], error: null }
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

        const { data, error } = await supabase
            .from('events')
            .select('id, title, start, end, image_url, venue')
            .eq('creator', userId)
            .lt('end', new Date().toISOString())
            .order('start', { ascending: false })
            .range(offset, offset + limit - 1)

        if (error) {
            console.error('Error fetching past events:', error)
            return { data: null, error: error.message }
        }

        return { data: data as ProfileEventData[] || [], error: null }
    } catch (error) {
        console.error('Unexpected error in getPastEvents:', error)
        return { data: null, error: 'An unexpected error occurred' }
    }
}
