'use server'

import { createClient } from "@/utils/supabase/server"
import { User } from "@/lib/types"

/**
 * Search actions for users and events
 */

export interface EventSearchResult {
  id: string
  title: string
  start: string // ISO timestamp
  end: string // ISO timestamp 
  image_url: string
}

export interface SearchUsersResult {
  users: User[]
  totalCount: number
  hasMore: boolean
  page: number
}

export interface SearchEventsResult {
  events: EventSearchResult[]
  totalCount: number
  hasMore: boolean
  page: number
}

export interface SearchResult {
  users: User[]
  events: EventSearchResult[]
  usersPagination: {
    totalCount: number
    hasMore: boolean
    page: number
  }
  eventsPagination: {
    totalCount: number
    hasMore: boolean
    page: number
  }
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

/**
 * Search for events by title and description
 * @param query - Search query string
 * @param page - Page number for pagination (default: 1)
 * @param limit - Number of results per page (default: 10)
 * @returns Promise with search results and pagination info
 */
export async function searchEvents(
  query: string, 
  page: number = 1, 
  limit: number = 10
): Promise<SearchEventsResult> {
  try {
    const supabase = await createClient()
    
    // Calculate offset for pagination
    const offset = (page - 1) * limit
    
    // Search active events by title (only events where end > current time)
    const { data: events, error, count } = await supabase
      .from('events')
      .select('id, title, start, end, image_url', { count: 'exact' })
      .ilike('title', `%${query}%`)
      .gt('end', new Date().toISOString())
      .range(offset, offset + limit - 1)
      .order('start', { ascending: true })
    
    if (error) {
      console.error('Error searching events:', error)
      return {
        events: [],
        totalCount: 0,
        hasMore: false,
        page
      }
    }
    
    const totalCount = count || 0
    const hasMore = totalCount > offset + limit
    
    return {
      events: events || [],
      totalCount,
      hasMore,
      page
    }
    
  } catch (error) {
    console.error('Unexpected error in searchEvents:', error)
    return {
      events: [],
      totalCount: 0,
      hasMore: false,
      page
    }
  }
}

/**
 * Combined search for both users and events
 * @param query - Search query string
 * @param userPage - Page number for user results (default: 1)
 * @param eventPage - Page number for event results (default: 1)
 * @param limit - Number of results per page for each type (default: 5)
 * @returns Promise with combined search results
 */
export async function searchAll(
  query: string,
  userPage: number = 1,
  eventPage: number = 1,
  limit: number = 5
): Promise<SearchResult> {
  try {
    // Run both searches in parallel
    const [userResults, eventResults] = await Promise.all([
      searchUsers(query, userPage, limit),
      searchEvents(query, eventPage, limit)
    ])
    
    return {
      users: userResults.users,
      events: eventResults.events,
      usersPagination: {
        totalCount: userResults.totalCount,
        hasMore: userResults.hasMore,
        page: userResults.page
      },
      eventsPagination: {
        totalCount: eventResults.totalCount,
        hasMore: eventResults.hasMore,
        page: eventResults.page
      }
    }
  } catch (error) {
    console.error('Unexpected error in searchAll:', error)
    return {
      users: [],
      events: [],
      usersPagination: {
        totalCount: 0,
        hasMore: false,
        page: 1
      },
      eventsPagination: {
        totalCount: 0,
        hasMore: false,
        page: 1
      }
    }
  }
}