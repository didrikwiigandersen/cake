/* Actions for events */
'use server'

import { createClient } from "@/utils/supabase/server"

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