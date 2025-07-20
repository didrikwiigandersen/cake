/* Util file used to fetch data */

import { UserSettingsProfile, NavbarUser } from "@/lib/types";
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






