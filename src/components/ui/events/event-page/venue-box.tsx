/*
    The venue box shows the venue details.
*/
'use client'

import { Badge } from '@/components/ui/badge'
import { MapPin } from 'lucide-react'

export default function VenueBox() {
    const dummyAddress = "Karl Johans gate 1, 0154 Oslo, Norway";
    const googleMapsUrl = `https://maps.google.com/maps?q=${encodeURIComponent(dummyAddress)}`;

    return (
        <div className="w-full">
            <div>
                {/* Venue title */}
                <p className="leading-7 text-muted-foreground">
                    Venue
                </p>

                {/* Venue name */}
                <h4 className="scroll-m-20 text-xl font-semibold tracking-tight">
                    The Warehouse
                </h4>

                {/* Venue address badge */}
                <div className="mt-3 flex gap-2">
                    <Badge asChild className="cursor-pointer h-7">
                        <a 
                            href={googleMapsUrl} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 cursor-pointer hover:bg-secondary/80 transition-colors"
                        >
                            <MapPin className="w-3 h-3" />
                            Google Maps
                        </a>
                    </Badge>
                    
                    <Badge variant="secondary" className="cursor-pointer h-7">
                        Follow
                    </Badge>
                </div>
            </div>
        </div>
    )
}