import Image from "next/image";
import Link from "next/link";
import { Calendar, Clock, MapPin, Play, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import UserAvatarGroup from "../eventcard/userAvatarGroup";
import { formatEventDate, formatNumber, formatPriceRange } from "@/lib/utils";
import { ProfileEventData } from "@/lib/types";

interface HorizontalEventProps {
    event: ProfileEventData;
    isPast?: boolean;
}

export default function HorizontalEvent({ event, isPast = false }: HorizontalEventProps) {
    // Format the date and time from the ISO timestamp
    const startDate = new Date(event.start);
    const endDate = new Date(event.end);
    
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
                <h3 className="font-semibold text-foreground line-clamp-1">{event.title}</h3>
                
                {/* Date and Time */}
                <div className="flex items-center gap-4 text-muted-foreground my-3">
                    <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span className="text-sm">{formattedDate}</span>
                        <Clock className="h-4 w-4" />
                        <span className="text-sm">{formattedTime}</span>
                    </div>
                </div>

                {/* Venue and City */}
                <div className="flex items-center gap-4 text-muted-foreground mb-3">
                    <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span className="text-sm">
                            {event.venue || "The Warehouse"} | New York City
                        </span>     
                    </div>
                </div>

                {/* Total Going */}
                <div className="flex items-center gap-2 text-muted-foreground mb-3">
                    <Users className="h-4 w-4" />
                    <span className="text-sm">
                        1.2K people going
                    </span>
                </div>

                {/* Price - positioned in bottom right for active events only */}
                {!isPast && (
                    <div className="absolute bottom-0 right-0">
                        <Button variant="outline" size="sm">
                            {formatPriceRange(25, 100, "USD")}
                        </Button>
                    </div>
                )}
            </div>
            </div>
        </Link>
    )
}