/* Actions for events */
'use server'

import { createClient } from "@/utils/supabase/server"

export async function findVenue(search: string) {
    try {
        const supabase = await createClient()
        
        const { data, error } = await supabase
            .from('venues')
            .select('id, name, profile_img')
            .ilike('name', `%${search}%`)
            .limit(5)
        
        
            
    
    } catch (error) {

    }

}