/* Util file used to fetch data */

import { UserSettingsProfile } from "@/lib/types";
import { createClient } from "@/utils/supabase/server";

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






