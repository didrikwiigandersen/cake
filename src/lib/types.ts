/* Type definitions used throughout the app */

/*
User type:
- id: string (UUID from auth.users)
- name: string
- image_url: string
- type: UserTypes
- urls: string[]
*/

export type User = {
    id: string
    name: string
    profile_img: string | null
    type?: UserTypes
    urls?: string[]
}

/**
 * NavbarUser type for displaying user info in navigation
 * Contains minimal data needed for the navbar
 */
export type NavbarUser = {
    name: string
    profile_img: string | null
}

/**
 * UserSettingsProfile extends User and adds the following fields:
 * - email: string
 * - date_of_birth: string
 * - profile_img: string | null
 * - location: LocationData | null (for venue users)
 * 
 * Used in settings/profile page.
 */
export type UserSettingsProfile = User & {
    date_of_birth: string
    location?: LocationData | null
}

/**
 * UserTypes
 *
 * User types are stored as strings in the database.
 * This type is used to ensure that the user type is one of the allowed values.
 */
export const userTypes = [
    {
      value: "artist",
      label: "Artist",
    },
    {
      value: "venue",
      label: "Venue",
    },
    {
        value: "actor",
        label: "Actor",
    }
  ] as const

  // Union type for user types
export type UserTypes = typeof userTypes[number]['value']

/**
 * Venue type for venue search functionality
 */
export type Venue = {
    id: string
    name: string
    profile_img: string | null
}

/**
 * Location data type for events - works with Mapbox geocoding
 */
export type LocationData = {
  address: string // Full human-readable address
  coordinates: {
    lat: number
    lng: number
  }
  place_name?: string // Mapbox place name
  city?: string
  country?: string
  postcode?: string
}

/**
 * Event type for holding event data
 */
export type EventData = {
  title: String,
  start_date: Date,
  end_date: Date,
  start_time: String,
  end_time: String,
  location: LocationData | null
  venue: String,
  description: String, // HTML content from rich text editor
  tags?: string[] // Array of tags
}

/**
 * Data for event card shown on profile page
 */
export type EventCardData = {
    imageUrl: string
    title: string
    date: string
    time: string
    venue?: string
    city: string 
    totalGoing: number
    priceMin: number
    priceMax?: number  
    currency: 'NOK' | 'DDK' | 'SEK' | 'USD' | 'EUR' // Change if better options are found
}

/**
 * Profile event data - for events displayed on profile page
 */
export type ProfileEventData = {
    id: string
    title: string
    start: string // ISO timestamp
    end: string // ISO timestamp  
    image_url: string // Always present since events require images
    venue?: string // venue name if available
    creator_id: string
    creator_name: string
    creator_profile_img: string | null
    location: LocationData | null
    price_min: number | null
    price_max: number | null
    currency?: string
}

/**
 * Type for holding ticket data to display on the event view
 */
export type TicketForEventView = {
  title: string,
  description: string,
  price: number,
  currency: string
}

/**
 * Type for ticket creation in the create event form
 */
export type TicketType = {
  id: string // temporary ID for frontend, will be replaced on server
  name: string
  description: string
  price: number
  currency: string
  quantity: number
  end_period: string // ISO timestamp when ticket sales end
}

/**
 * Type for tickets from database - matches database schema
 */
export type TicketFromDatabase = {
  id: string
  event: string // foreign key to events table
  name: string
  description: string
  price: number
  currency: string
  quantity: number
  end_period: string // ISO timestamp when ticket sales end
  creator: string // foreign key to profiles table
}

/**
 * Simplified type for event card on explore page
 */
export type SimpleEventCard = {
    id: string
    image_url: string
    title: string
    start: string // ISO timestamp
    creator_id: string
    creator_name: string
    creator_profile_img: string | null
    location: LocationData | null
    price_min: number | null
    price_max: number | null
    currency?: string
}

/**
 * Type for active events displayed in the events overview with metrics
 */
export type ActiveEventCard = {
    id: string
    title: string
    start: string // ISO timestamp
    end: string // ISO timestamp
    image_url: string | null
    views: number
    tickets_sold: number
    revenue: number
    messages: number
}

type eventCardProps = {
    imageUrl: string
    host: User
    links?: User[]
    title: string
    date: string
    time: string
    venue?: string
    city: string
    followersGoing?: User[]
    totalGoing: number
    priceMin: number
    priceMax?: number  
    currency: 'NOK' | 'DDK' | 'SEK' | 'USD' | 'EUR' // Change if better options are found
}



// Used in userAvatarGroup.tsx
type UserAvatarGroupProps = {
    users: User[]
    suffix?: string // e.g., "are going", "is going", or empty for host+links
}





/* Ticket */
type Ticket = {
  id: string,
  url: string,
  title: string,
  type: string,
  status: 'active' | 'inactive',
}

export type { eventCardProps, UserAvatarGroupProps, Ticket };