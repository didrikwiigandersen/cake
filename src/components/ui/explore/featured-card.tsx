"use client"

/* Featured event card - Spotify-inspired design */

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, MapPin, Clock } from "lucide-react"
import { getEvent, EventViewData } from "@/lib/event-view/actions"

const FEATURED_EVENT_ID = "6adbd4ac-8d50-46c1-927c-6247e5bfa6bf"

export default function FeaturedCard() {
    const [eventData, setEventData] = useState<EventViewData | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function fetchFeaturedEvent() {
            try {
                const { data, error } = await getEvent(FEATURED_EVENT_ID)
                if (data && !error) {
                    setEventData(data)
                } else {
                    console.error('Error fetching featured event:', error)
                }
            } catch (error) {
                console.error('Failed to fetch featured event:', error)
            } finally {
                setLoading(false)
            }
        }

        fetchFeaturedEvent()
    }, [])

    if (loading) {
        return (
            <Card className="w-full h-64 animate-pulse bg-gradient-to-r from-gray-800 to-gray-900">
                <div className="h-full flex items-center justify-center">
                    <div className="text-gray-300">Loading featured event...</div>
                </div>
            </Card>
        )
    }

    if (!eventData) {
        return (
            <Card className="w-full h-64 bg-gradient-to-r from-gray-800 to-gray-900">
                <div className="h-full flex items-center justify-center">
                    <div className="text-gray-300">Featured event coming soon...</div>
                </div>
            </Card>
        )
    }

    // Format date
    const eventDate = new Date(eventData.start)
    const formattedDate = eventDate.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short', 
        day: 'numeric'
    })
    
    const formattedTime = eventDate.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
    })

    // Format location
    const location = eventData.location 
        ? (eventData.location.city && eventData.location.country 
            ? `${eventData.location.city}, ${eventData.location.country}` 
            : eventData.location.address)
        : 'Location TBA'

    // Get minimum ticket price
    const minPrice = eventData.tickets.length > 0 
        ? Math.min(...eventData.tickets.map(t => t.price))
        : null

    return (
        <Link href={`/events/${eventData.id}`}>
            <Card className="w-full h-64 overflow-hidden relative group cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl mb-8">
                {/* Background Image with Overlay */}
                <div className="absolute inset-0">
                    <Image
                        src={eventData.image_url}
                        alt={eventData.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        priority
                    />
                                         {/* Gradient Overlays */}
                     <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-gray-900/70 to-black/90" />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20" />
                </div>

                {/* Content */}
                <div className="relative h-full p-6 flex flex-col justify-between text-white">
                    {/* Header */}
                    <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2">
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 flex flex-col justify-end">
                        <div className="space-y-3">
                            {/* Title */}
                            <h2 className="text-3xl font-bold line-clamp-2 mb-2">
                                {eventData.title}
                            </h2>

                            {/* Creator */}
                            <div className="flex items-center gap-2">
                                {eventData.creator.profile_img && (
                                    <div className="relative w-6 h-6 rounded-full overflow-hidden">
                                        <Image
                                            src={eventData.creator.profile_img}
                                            alt={eventData.creator.name}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                )}
                                <span className="text-white/90 font-medium">
                                    by {eventData.creator.name}
                                </span>
                            </div>

                            {/* Event Details */}
                            <div className="flex items-center gap-4 text-white/80 text-sm">
                                <div className="flex items-center gap-1">
                                    <Calendar className="w-4 h-4" />
                                    <span>{formattedDate}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <Clock className="w-4 h-4" />
                                    <span>{formattedTime}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <MapPin className="w-4 h-4" />
                                    <span className="truncate">{location}</span>
                                </div>
                            </div>

                            {/* Bottom Row */}
                            <div className="flex items-center justify-between pt-2">
                                <div className="text-white/90">
                                    {minPrice !== null ? (
                                        <span className="text-lg font-semibold">
                                            From {eventData.tickets[0]?.currency || 'NOK'} {minPrice}
                                        </span>
                                    ) : (
                                        <span className="text-lg font-semibold">Free Event</span>
                                    )}
                                </div>
                                
                                <Button 
                                    size="sm" 
                                    className="bg-white text-black hover:bg-gray-100 font-semibold px-4 shadow-lg"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    Get Tickets
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Shine Effect on Hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <div className="absolute top-0 left-[-100%] h-full w-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 group-hover:animate-slide-right" />
                </div>
            </Card>
        </Link>
    )
}