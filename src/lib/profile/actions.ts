'use server'

/**
 * Functions for the user profile page
 */

import { createClient } from "@/utils/supabase/server"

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