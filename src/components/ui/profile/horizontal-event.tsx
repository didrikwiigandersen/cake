"use client"

import Image from "next/image";
import Link from "next/link";
import { Calendar, Clock, MapPin } from "lucide-react";
import { ProfileEventData } from "@/lib/types";

interface HorizontalEventProps {
    event: ProfileEventData;
    isPast?: boolean;
}

export default function HorizontalEvent({ event, isPast = false }: HorizontalEventProps) {
    // Format the date and time from the ISO timestamp
    const startDate = new Date(event.start);
    
    // Format date as "Fri, Jan 1"
    const formattedDate = startDate.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric'
    });
    
    // Format time as "10:00"
    const formattedTime = startDate.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
    });

    // Format location to show just city and country
    const formatLocation = () => {
        if (!event.location) return null
        
        const parts = []
        if (event.location.city) parts.push(event.location.city)
        if (event.location.country) parts.push(event.location.country)
        
        return parts.length > 0 ? parts.join(', ') : event.location.address
    }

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

    return (
        <Link href={`/events/${event.id}`} className="block group">
            <div className="flex flex-row gap-4 cursor-pointer transition-opacity hover:opacity-75">

                {/* Event Image */}
                <div className="relative flex-shrink-0">
                    <Image 
                        src={event.image_url} 
                        alt={event.title} 
                        width={120} 
                        height={120}
                        className="rounded-lg object-cover w-30 h-30"
                    />
                </div>

                {/* Event Details */}
                <div className="flex flex-col flex-grow relative">
                    <h3 className="font-semibold text-foreground line-clamp-1 mb-2">{event.title}</h3>
                    
                    {/* Creator Profile */}
                    <div 
                        className="flex items-center gap-2 text-muted-foreground mb-2 hover:text-foreground transition-colors"
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            window.location.href = `/profile/${event.creator_id}`;
                        }}
                    >
                        <div className="relative w-4 h-4 rounded-full overflow-hidden">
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
                        <span className="text-xs hover:underline">{event.creator_name}</span>
                    </div>
                    
                    {/* Date and Time */}
                    <div className="flex items-center gap-4 text-muted-foreground mb-2">
                        <div className="flex items-center gap-2">
                            <Calendar className="h-3 w-3" />
                            <span className="text-xs">{formattedDate}</span>
                            <Clock className="h-3 w-3" />
                            <span className="text-xs">{formattedTime}</span>
                        </div>
                    </div>

                    {/* Location */}
                    {formatLocation() && (
                        <div className="flex items-center gap-2 text-muted-foreground mb-3">
                            <MapPin className="h-3 w-3" />
                            <span className="text-xs">{formatLocation()}</span>
                        </div>
                    )}

                    {/* Price - positioned in bottom right for active events only */}
                    {!isPast && (
                        <div className="absolute bottom-0 right-0">
                            <div className="inline-flex items-center gap-1 bg-primary text-primary-foreground px-2 py-1 rounded-lg text-xs font-semibold">
                                {formatPrice()}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </Link>
    )
}