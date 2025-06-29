'use client'
/**
 * The event page view shows the details about the event.
 */

import Image from 'next/image'
import { Badge } from '@/components/ui/badge'
import VenueBox from './venue-box'
import Ticket from './ticket'
import { TicketForEventView } from '@/lib/types'
import { Info } from 'lucide-react'
import Profile from './profile'

// dummy data for ticket
const ticketInfo: TicketForEventView = {
    title: 'General Admission',
    description: 'Access to the main floor and bar areaAccess to the main floor and bar areaAccess to the main floor and bar area',
    price: 299,
    currency: 'NOK'
}

const profileInfo = {
    name: 'Ferreck Dawn',
    profile_img: '/artist_placeholder.png',
    type: 'Music Producer'
}

export default function EventPage() {
    return (
        <div className="container mx-auto px-4 mt-18 flex">
            {/* Left side */}
            <div className="w-1/3">

                {/* Image */}
                <div className="aspect-square w-full">
                    <Image 
                        src="/artist_placeholder.png" 
                        alt="Event image" 
                        width={400} 
                        height={400} 
                        className="w-full h-full object-cover rounded-lg" 
                    />
                </div>
    

            </div>

            {/* Right side */}
            <div className="w-2/3 flex flex-col pl-12">
                {/* Title and date*/}
                <div className="flex flex-col gap-2">
                    {/* Title */}
                    <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight text-balance break-words">
                        Ferreck Dawn at the Warehouse
                    </h1>

                    {/* Date */}
                    <h4 className="scroll-m-20 text-xl tracking-tight">
                        Saturday, 28th of June 2025
                    </h4>

                    {/* Location */}
                    <p className="leading-7 text-muted-foreground">
                        Oslo, Norway
                    </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-4">
                    <Badge variant="secondary">Electronic</Badge>
                    <Badge variant="secondary">House</Badge>
                    <Badge variant="secondary">Techno</Badge>
                    <Badge variant="secondary">Progressive</Badge>
                    <Badge variant="secondary">Deep House</Badge>
                </div>

                <div className="mt-6 flex flex-col gap-6">
                    <Ticket ticketInfo={ticketInfo} />
                </div>

                

                {/* Divider */}
                <div className="border-t border-gray-200 mt-6"></div>

                {/* Venue box */}
                <div className="mt-6">
                    <VenueBox />
                </div>

                {/* Divider */}
                <div className="border-t border-gray-200 mt-6"></div>

                {/* Description */}
                <div className="mt-6 flex flex-col gap-2">
                    <h4 className="scroll-m-20 text-xl font-semibold tracking-tight">
                        Description
                    </h4>

                    <p className="leading-7 text-muted-foreground">
                        The king, seeing how much happier his subjects were, realized the error of
                        his ways and repealed the joke tax.
                    </p>

                    <Profile profileInfo={profileInfo}/>
                    <Profile profileInfo={profileInfo}/>
                    <Profile profileInfo={profileInfo}/>
                </div>

                <div className="border-t border-gray-200 mt-6"></div>

                {/* Tickets */}
                <div className = "flex flex-col gap-6 mt-6">
                    <Ticket ticketInfo={ticketInfo} />
                    <Ticket ticketInfo={ticketInfo} />
                </div>

                {/* Ticket description */}
                <div className="mt-4 mb-12 flex items-center gap-2 text-muted-foreground">
                    <Info className="w-4 h-4" />
                    <p className="leading-7 text-sm">
                    You can get a refund if it is within 24-hours of purchasing the ticket and less than 24 hours before the event.
                    </p>
                </div>
            </div>
        </div>
    )
}