"use client"

import * as React from "react"
import { SimpleEventCard as SimpleEventCardType } from "@/lib/types"
import Image from "next/image"
import Link from "next/link"
import { formatEventDate } from "@/lib/utils"
import { Calendar, MapPin } from "lucide-react"

interface SimpleEventCardProps {
    event: SimpleEventCardType
}

export default function SimpleEventCard({ event }: SimpleEventCardProps): React.ReactNode {
    // Format the price range
    const formatPrice = () => {
        if (event.price_min === null && event.price_max === null) {
            return "Free"
        }
        
        if (event.price_min === event.price_max) {
            return `${event.currency || 'NOK'} ${event.price_min}`
        }
        
        const min = event.price_min || 0
        const max = event.price_max || min
        return `${event.currency || 'NOK'} ${min} - ${max}`
    }

    // Format location to show just city and country
    const formatLocation = () => {
        if (!event.location) return null
        
        const parts = []
        if (event.location.city) parts.push(event.location.city)
        if (event.location.country) parts.push(event.location.country)
        
        return parts.length > 0 ? parts.join(', ') : event.location.address
    }

    return (
        <Link href={`/events/${event.id}`} className="block max-w-xs cursor-pointer hover:scale-[1.02] transition-transform">
            {/* Square Image */}
            <div className="w-full aspect-square mb-3 rounded-lg overflow-hidden relative">
                <Image 
                    src={event.image_url || '/placeholder.png'} 
                    alt={event.title} 
                    width={300} 
                    height={300} 
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Title */}
            <div className="space-y-2">
                <h3 className="text-lg font-semibold text-foreground line-clamp-2">{event.title}</h3>
            </div>

            {/* Creator */}
            <div 
                className="flex items-center gap-2 text-muted-foreground my-2 hover:text-foreground transition-colors"
                onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    window.location.href = `/profile/${event.creator_id}`;
                }}
            >
                <div className="relative w-5 h-5 rounded-full overflow-hidden">
                    {event.creator_profile_img ? (
                        <Image 
                            src={event.creator_profile_img} 
                            alt={event.creator_name}
                            fill
                            className="object-cover"
                        />
                    ) : (
                        <div className="w-full h-full bg-white border border-gray-300 rounded-full" />
                    )}
                </div>
                <span className="text-sm hover:underline">{event.creator_name}</span>
            </div>

            {/* Date */}
            <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <Calendar className="h-4 w-4" />
                <span className="text-sm">{formatEventDate(event.start)}</span>
            </div>

            {/* Location */}
            {formatLocation() && (
                <div className="flex items-center gap-2 text-muted-foreground mb-3">
                    <MapPin className="h-4 w-4" />
                    <span className="text-sm">{formatLocation()}</span>
                </div>
            )}

            {/* Price as Badge */}
            <div className="mb-3">
                <div className="inline-flex items-center gap-1 bg-primary text-primary-foreground px-3 py-1.5 rounded-xl text-sm font-semibold">
                    {formatPrice()}
                </div>
            </div>
        </Link>
    )
} 