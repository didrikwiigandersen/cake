/*
    The venue box shows the venue details.
*/
'use client'

import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { MapPin } from 'lucide-react'
import { LocationData } from '@/lib/types'

type VenueBoxProps = {
    venue: {
        id: string
        name: string
        profile_img: string | null
        location: LocationData | null
    }
}

export default function VenueBox({ venue }: VenueBoxProps) {
    // Use venue location if available
    const hasLocation = venue.location && venue.location.address;
    const googleMapsUrl = hasLocation 
        ? `https://maps.google.com/maps?q=${encodeURIComponent(venue.location!.address)}`
        : null;

    // Format city and country for display
    const getLocationDisplay = () => {
        if (!venue.location) return null;
        
        const { city, country } = venue.location;
        if (city && country) {
            return `${city}, ${country}`;
        } else if (city) {
            return city;
        } else if (country) {
            return country;
        }
        return null;
    };

    const locationDisplay = getLocationDisplay();

    return (
        <div className="w-full">
            <div>
                {/* Venue title */}
                <p className="leading-7 text-muted-foreground">
                    Venue
                </p>

                {/* Venue name - clickable */}
                <Link href={`/profile/${venue.id}`} className="group">
                    <h4 className="scroll-m-20 text-xl font-semibold tracking-tight cursor-pointer group-hover:text-primary group-hover:opacity-70 transition-all duration-200">
                        {venue.name}
                    </h4>
                </Link>

                {/* Venue location - show city and country if available */}
                {locationDisplay && (
                    <p className="text-sm text-muted-foreground mt-1">
                        {locationDisplay}
                    </p>
                )}

                {/* Action buttons */}
                <div className="mt-3 flex gap-2">
                    {/* Google Maps button - only show if full address is available */}
                    {hasLocation && googleMapsUrl && (
                        <Badge asChild className="cursor-pointer h-7">
                            <a 
                                href={googleMapsUrl} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 cursor-pointer hover:bg-secondary/80 transition-colors"
                            >
                                <MapPin className="w-3 h-3" />
                                View Maps
                            </a>
                        </Badge>
                    )}
                    
                    <Badge variant="secondary" className="cursor-pointer h-7">
                        Follow
                    </Badge>
                </div>
            </div>
        </div>
    )
}