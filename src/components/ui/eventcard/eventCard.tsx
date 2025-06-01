// Event Card for event cards
// Mostly AI generated

import * as React from "react"
import { eventCardProps } from "@/lib/types"
import Image from "next/image"
import { formatEventDate, formatPriceRange, formatNumber } from "@/lib/utils"
import { Calendar, Clock, MapPin, Users, Heart, Share2 } from "lucide-react"
import UserAvatarGroup from "./userAvatarGroup"

export default function EventCard({ 
    imageUrl,
    host,
    links, 
    title, 
    date, 
    time, 
    venue, 
    city, 
    followersGoing, 
    totalGoing, 
    priceMin,
    priceMax,
    currency
}: eventCardProps): React.ReactNode {
    // Merge host and links into one array for the host section
    const hostAndLinks = links ? [host, ...links] : [host]

    return (
        <div className="max-w-xs">
            {/* Followers Going - Above Image */}
            {followersGoing && followersGoing.length > 0 && (
                <div className="bg-muted/50 rounded-lg px-3 py-2 mb-3">
                    <UserAvatarGroup users={followersGoing} suffix="are going" />
                </div>
            )}

            {/* Square Image */}
            <div className="w-full aspect-square mb-3 rounded-lg overflow-hidden relative">
                <Image 
                    src={imageUrl} 
                    alt={title} 
                    width={300} 
                    height={300} 
                    className="w-full h-full object-cover"
                />
                
                {/* Heart and Share Icons */}
                <div className="absolute bottom-3 right-3 flex gap-2">
                    <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm">
                        <Heart className="h-4 w-4 text-muted-foreground" />
                    </div>
                </div>
            </div>

            {/* Title Content */}
            <div className="space-y-1">
                <h3 className="text-xl font-semibold text-foreground line-clamp-2">{title}</h3>
            </div>

            {/* Host and Links */}
            <div className="mt-3 mb-3">
                <UserAvatarGroup users={hostAndLinks} />
            </div>

            {/* Date and Time */}
            <div className="flex items-center gap-4 text-muted-foreground my-3">
                <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span className="text-sm">{formatEventDate(date)}</span>
                    <Clock className="h-4 w-4" />
                    <span className="text-sm">{time}</span>
                </div>
            </div>

            {/* Venue and City */}
            <div className="flex items-center gap-4 text-muted-foreground mb-3">
                <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <span className="text-sm">
                        {venue ? `${venue} | ${city}` : city}
                    </span>
                </div>
            </div>

            {/* Price as Badge */}
            <div className="mb-3">
                <div className="inline-flex items-center gap-1 bg-primary text-primary-foreground px-3 py-1.5 rounded-xl text-sm font-semibold">
                    {formatPriceRange(priceMin, priceMax, currency)}
                </div>
            </div>

            {/* Total Going */}
            <div className="flex items-center gap-2 text-muted-foreground mb-3">
                <Users className="h-4 w-4" />
                <span className="text-sm">
                    {totalGoing === 1 ? '1 person going' : `${formatNumber(totalGoing)} people going`}
                </span>
            </div>
        </div>
    )
}