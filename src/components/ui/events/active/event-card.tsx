import { Button } from "@/components/ui/button"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, CircleDollarSign, Clock, Eye, Mail, Ticket, ChevronRightIcon } from "lucide-react"
import { formatEventDate } from "@/lib/utils"
import Link from 'next/link';
import { ActiveEventCard } from "@/lib/types"

interface EventCardProps {
    event: ActiveEventCard
}

export default function EventCard({ event }: EventCardProps) {
    // Extract date and time from the start timestamp
    const startDate = new Date(event.start);
    const formattedDate = formatEventDate(event.start);
    const formattedTime = startDate.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: false 
    });

    return (
        <div className="w-full my-6">
            <Card className="w-full">
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <CardTitle>{event.title}</CardTitle>
                        <Badge className="bg-green-400 text-white border-green-400 flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-100 rounded-full animate-pulse"></div>
                            Published
                        </Badge>
                    </div>
                    
                    <CardDescription>
                        <div className="flex items-center gap-4 text-muted-foreground my-2">
                            <div className="flex items-center gap-2">
                                <Calendar className="h-4 w-4" />
                                <span className="text-sm">{formattedDate}</span>
                                <Clock className="h-4 w-4" />
                                <span className="text-sm">{formattedTime}</span>
                            </div>
                        </div>

                        <div className="h-px w-full bg-muted my-4" />

                        <div className="flex justify-between items-end">
                            <div className="flex flex-col gap-2">
                                <div className="flex items-center gap-2 text-muted-foreground">
                                    <Eye className="h-4 w-4" />
                                    <p className="text-sm">Views: {event.views}</p>
                                </div>

                                <div className="flex items-center gap-2 text-muted-foreground ">
                                    <Ticket className="h-4 w-4" />
                                    <p className="text-sm">Tickets sold: {event.tickets_sold}</p>
                                </div>

                                <div className="flex items-center gap-2 text-muted-foreground ">
                                    <CircleDollarSign className="h-4 w-4" />
                                    <p className="text-sm">Revenue: ${event.revenue}</p>
                                </div>

                                <div className="flex items-center gap-2 text-muted-foreground">
                                    <Mail className="h-4 w-4" />
                                    <p className="text-sm">Messages: {event.messages}</p>
                                </div>
                            </div>

                            <Link href={`/events/${event.id}/finance`}>
                                <Button variant="secondary" size="icon" className="size-8">
                                    <ChevronRightIcon />
                                </Button>
                            </Link>
                        </div>
                    </CardDescription>
                </CardHeader>
            </Card>
        </div>
    )
}
