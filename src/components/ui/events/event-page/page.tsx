'use client'
/**
 * The event page view shows the details about the event.
 */

import Image from 'next/image'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import VenueBox from './venue-box'
import Ticket from './ticket'
import { TicketForEventView } from '@/lib/types'
import { Info, Heart, Share, OctagonMinus } from 'lucide-react'
import Profile from './profile'
import { EventViewData } from '@/lib/event-view/actions'

type EventPageProps = {
    eventData: EventViewData
}

export default function EventPage({ eventData }: EventPageProps) {
    // Format the date for display
    const startDate = new Date(eventData.start)
    const endDate = new Date(eventData.end)
    
    // Check if event is past (end time has passed)
    const isEventPast = new Date() > endDate
    
    const formatDateAndTime = (date: Date) => {
        const dateString = date.toLocaleDateString('en-US', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        })
        
        const timeString = date.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
        })
        
        return `${dateString} at ${timeString}`
    }

    // Convert database tickets to display format
    const convertTicketsForDisplay = (tickets: EventViewData['tickets']): TicketForEventView[] => {
        return tickets.map(ticket => ({
            title: ticket.name,
            description: ticket.description,
            price: ticket.price,
            currency: ticket.currency
        }))
    }

    const displayTickets = convertTicketsForDisplay(eventData.tickets)

    return (
        <>
        <div className="container mx-auto px-4 mt-18 flex">
            {/* Left side */}
            <div className="w-1/3">

                {/* Image with overlay buttons */}
                <div className="aspect-square w-full relative">
                    <Image 
                        src={eventData.image_url} 
                        alt={`${eventData.title} event image`} 
                        width={400} 
                        height={400} 
                        className="w-full h-full object-cover rounded-lg" 
                    />
                    
                    {/* Share and Like buttons overlay */}
                    <div className="absolute bottom-3 right-3 flex gap-2">
                        <Button
                            variant="secondary"
                            size="sm"
                            className="bg-white/90 backdrop-blur-sm hover:bg-white/100 transition-all duration-200 shadow-lg"
                        >
                            <Heart className="w-4 h-4" />
                        </Button>
                        <Button
                            variant="secondary"
                            size="sm"
                            className="bg-white/90 backdrop-blur-sm hover:bg-white/100 transition-all duration-200 shadow-lg"
                        >
                            <Share className="w-4 h-4" />
                        </Button>
                    </div>
                </div>
    

            </div>

            {/* Right side */}
            <div className="w-2/3 flex flex-col pl-12">
                {/* Title and date*/}
                <div className="flex flex-col gap-2">
                    {/* Title with Past badge */}
                    <div className="flex items-center gap-3">
                        <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight text-balance break-words">
                            {eventData.title}
                        </h1>
                        {isEventPast && (
                            <Badge variant="secondary" className="bg-gray-100 text-gray-600 text-sm px-3 py-1">
                                Past Event
                            </Badge>
                        )}
                    </div>

                    {/* Date and Time */}
                    <h4 className="scroll-m-20 text-xl tracking-tight">
                        {formatDateAndTime(startDate)}
                    </h4>

                    {/* Location - Show real location data */}
                    {eventData.location && (
                        <p className="leading-7 text-muted-foreground">
                            {eventData.location.address}
                        </p>
                    )}
                </div>

                {/* Tags - Show real tags from database */}
                {eventData.tags && eventData.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-4">
                        {eventData.tags.map((tag, index) => (
                            <Badge key={index} variant="secondary">
                                {tag}
                            </Badge>
                        ))}
                    </div>
                )}

                {/* Divider */}
                <div className="border-t border-gray-200 mt-6"></div>

                {/* Venue box - only show if venue exists */}
                {eventData.venue && (
                    <>
                        {/* Venue box */}
                        <div className="mt-6">
                            <VenueBox venue={eventData.venue} />
                        </div>

                        {/* Divider */}
                        <div className="border-t border-gray-200 mt-6"></div>
                    </>
                )}

                {/* Description */}
                <div className="mt-6 flex flex-col gap-2">
                    <h4 className="scroll-m-20 text-xl font-semibold tracking-tight">
                        Description
                    </h4>

                    <p className="leading-7 text-muted-foreground">
                        {eventData.description}
                    </p>

                    {/* Age Restriction */}
                    {eventData.age && (
                        <div className="flex items-center gap-2 mt-3">
                            <OctagonMinus className="w-5 h-5 text-muted-foreground" />
                            <span className="text-sm font-medium text-muted-foreground">
                                {eventData.age}+ only
                            </span>
                        </div>
                    )}

                    <Profile profileInfo={{
                        id: eventData.creator.id,
                        name: eventData.creator.name,
                        profile_img: eventData.creator.profile_img,
                        type: eventData.creator.type
                    }}/>
                </div>

                {/* Divider */}
                <div className="border-t border-gray-200 mt-6"></div>

                {/* Tickets Section - Only show if tickets exist and event is not past */}
                {displayTickets.length > 0 && !isEventPast && (
                    <>
                        <div className="mt-6 flex flex-col gap-6">
                            <h4 className="scroll-m-20 text-xl font-semibold tracking-tight">
                                Tickets
                            </h4>
                            {displayTickets.map((ticket, index) => (
                                <Ticket 
                                    key={index} 
                                    ticketInfo={ticket}
                                />
                            ))}
                        </div>

                        {/* Ticket description */}
                        <div className="mt-4 flex items-center gap-2 text-muted-foreground">
                            <Info className="w-4 h-4" />
                            <p className="leading-7 text-sm">
                                You can get a refund if it is within 24-hours of purchasing the ticket and less than 24 hours before the event.
                            </p>
                        </div>
                    </>
                )}
            </div>
        </div>

        {/* Related Events Section */}
        <div className="container mx-auto px-4 mt-16 mb-8">
            <div className="flex flex-col gap-6">
                {/* Section Header */}
                <h3 className="text-2xl font-semibold tracking-tight">
                    Related Events
                </h3>

                {/* Placeholder boxes */}
                <div className="flex gap-4 overflow-x-auto">
                    {Array.from({ length: 5 }).map((_, index) => (
                        <div
                            key={index}
                            className="flex-shrink-0 w-48 h-48 bg-gray-200 rounded-lg border border-gray-300"
                        />
                    ))}
                </div>
            </div>
        </div>
        </>
    )
}