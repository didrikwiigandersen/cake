'use server'

import { createClient } from "@/utils/supabase/server"
import { User } from "@/lib/types"

/**
 * Search actions for users and events
 */

export interface SearchUsersResult {
  users: User[]
  totalCount: number
  hasMore: boolean
  page: number
}

/**
 * Search for users by name
 * @param query - Search query string
 * @param page - Page number for pagination (default: 1)
 * @param limit - Number of results per page (default: 10)
 * @returns Promise with search results and pagination info
 */
export async function searchUsers(
  query: string, 
  page: number = 1, 
  limit: number = 10
): Promise<SearchUsersResult> {
  try {
    const supabase = await createClient()
    
    // Calculate offset for pagination
    const offset = (page - 1) * limit
    
    // Search users by name (case-insensitive partial match)
    const { data: users, error, count } = await supabase
      .from('profiles')
      .select('id, name, profile_img, type, urls', { count: 'exact' })
      .ilike('name', `%${query}%`)
      .range(offset, offset + limit - 1)
      .order('name', { ascending: true })
    
    if (error) {
      console.error('Error searching users:', error)
      return {
        users: [],
        totalCount: 0,
        hasMore: false,
        page
      }
    }
    
    const totalCount = count || 0
    const hasMore = totalCount > offset + limit
    
    return {
      users: users || [],
      totalCount,
      hasMore,
      page
    }
    
  } catch (error) {
    console.error('Unexpected error in searchUsers:', error)
    return {
      users: [],
      totalCount: 0,
      hasMore: false,
      page
    }
  }
}