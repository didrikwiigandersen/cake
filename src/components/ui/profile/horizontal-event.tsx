import Image from "next/image";
import { Calendar, Clock, MapPin, Play, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import UserAvatarGroup from "../eventcard/userAvatarGroup";
import { formatEventDate, formatNumber, formatPriceRange } from "@/lib/utils";

export default function HorizontalEvent() {
    return (
        <div className="flex flex-row gap-4">

            {/* Event Image */}
            <div className="relative flex-shrink-0">
                <Image 
                    src="/artist_placeholder.png" 
                    alt="Event" 
                    width={120} 
                    height={120}
                    className="rounded-lg object-cover w-30 h-30"
                />
            </div>

            {/* Event Details */}
            <div className="flex flex-col flex-grow relative">
                <h3 className="font-semibold text-foreground line-clamp-1">Ferreck Dawn at The Warehouse Project</h3>
                
                {/* Date and Time */}
                <div className="flex items-center gap-4 text-muted-foreground my-3">
                    <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span className="text-sm">Fri, Jan 1</span>
                        <Clock className="h-4 w-4" />
                        <span className="text-sm">10:00</span>
                    </div>
                </div>

                {/* Venue and City */}
                <div className="flex items-center gap-4 text-muted-foreground mb-3">
                    <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span className="text-sm">
                            The Warehouse | New York City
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

                {/* Price as Badge - positioned in bottom right */}
                <div className="absolute bottom-0 right-0">
                    <Button variant="outline" size="sm">
                    {formatPriceRange(25, 100, "USD")}
                    </Button>
                </div>
            </div>
        </div>
    )
}