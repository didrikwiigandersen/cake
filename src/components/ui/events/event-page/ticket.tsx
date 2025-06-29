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
import { TicketForEventView } from "@/lib/types";
import { Button } from "@/components/ui/button";

export default function Ticket(params: {
    ticketInfo: TicketForEventView
}) {
    return (
        <Card className="w-full flex flex-row ">

            {/* Left side */}
            <div className="w-3/5">
                <CardHeader>
                    <CardTitle>
                        {params.ticketInfo.title}
                    </CardTitle>
                    <CardDescription>
                        {params.ticketInfo.description}
                    </CardDescription>
                </CardHeader>
            </div>

            {/* Right side */}
            <div className="w-2/5 flex justify-around items-center">
                <div className="flex flex-col justify-center items-center">
                    <CardDescription className="text-md break-words text-center text-black">
                        {params.ticketInfo.price} {params.ticketInfo.currency}
                    </CardDescription>
                </div>

                <Button className="cursor-pointer">
                    Buy Ticket
                </Button>
            </div>
            
        </Card>
    )
}