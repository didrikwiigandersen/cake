'use client'
/**
 * Ticket component
 */

import {
    Card,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { TicketForEventView, TicketFromDatabase } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Clock, Users } from "lucide-react";

export default function Ticket(params: {
    ticketInfo: TicketForEventView
    fullTicketData?: TicketFromDatabase
    showExtendedInfo?: boolean
}) {
    const { ticketInfo, fullTicketData, showExtendedInfo = false } = params

    // Format the end date for display
    const formatSalesEndDate = (endPeriod: string) => {
        const date = new Date(endPeriod)
        const now = new Date()
        
        if (date < now) {
            return "Sales ended"
        }
        
        return `Sales end: ${date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })}`
    }

    return (
        <Card className="w-full flex flex-row">

            {/* Left side */}
            <div className="w-3/5">
                <CardHeader>
                    <CardTitle>
                        {ticketInfo.title}
                    </CardTitle>
                    <CardDescription>
                        {ticketInfo.description}
                    </CardDescription>
                    
                    {/* Extended info when available */}
                    {showExtendedInfo && fullTicketData && (
                        <div className="flex flex-col gap-2 mt-3">
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Users className="w-4 h-4" />
                                <span>{fullTicketData.quantity} tickets available</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Clock className="w-4 h-4" />
                                <span>{formatSalesEndDate(fullTicketData.end_period)}</span>
                            </div>
                        </div>
                    )}
                </CardHeader>
            </div>

            {/* Right side */}
            <div className="w-2/5 flex justify-around items-center">
                <div className="flex flex-col justify-center items-center">
                    <CardDescription className="text-md break-words text-center text-black">
                        {ticketInfo.price} {ticketInfo.currency}
                    </CardDescription>
                </div>

                <Button className="cursor-pointer">
                    Buy Ticket
                </Button>
            </div>
            
        </Card>
    )
}