/**
 * The event page view shows the details about the event.
 */

import EventPage from '@/components/ui/events/event-page/page'
import { getEvent } from '@/lib/event-view/actions'
import { notFound } from 'next/navigation'

type PageProps = {
    params: Promise<{ eventId: string }>
}

export default async function Page({ params }: PageProps) {
    const { eventId } = await params
    
    const { data: eventData, error } = await getEvent(eventId)
    
    if (error || !eventData) {
        notFound()
    }
    
    return (
        <EventPage eventData={eventData} />
    )
}