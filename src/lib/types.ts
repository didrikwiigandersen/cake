/* Type definitions used throughout the app */

// must update with more information
type User = {
    user_id: string
    name: string
    phone: string
    profile_imgae_url: string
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

export type { eventCardProps, User, UserAvatarGroupProps };