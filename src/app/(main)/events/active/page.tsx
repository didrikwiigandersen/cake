import EventCard from "@/components/ui/events/active/event-card";

export default function ActiveEventsPage() {
    return (
        <div className="h-full w-3/5 flex flex-col gap-4">
            <div className="flex flex-col gap-4 items-center">
                <EventCard />
            </div>
        </div>
    )
}