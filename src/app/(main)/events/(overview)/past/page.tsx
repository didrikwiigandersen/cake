import EventCard from "@/components/ui/events/active/event-card";
import TypeFilterCombobox from "@/components/ui/explore/type-filter-combobox";
import SearchBar from "@/components/ui/events/active/search-bar";
import { getUserPastEvents } from "@/lib/data";

export default async function PastEventsPage() {
    const pastEvents = await getUserPastEvents();

    return (
        <div className="h-full w-3/5 flex flex-col">
            <div className="flex flex-col items-center">
                <div className="flex gap-6 w-full my-6">
                    <div className="flex-1">
                        <SearchBar />
                    </div>
                    <TypeFilterCombobox />
                </div>
                
                {pastEvents.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-12 text-center">
                        <h2 className="text-xl font-semibold text-muted-foreground mb-2">No past events</h2>
                        <p className="text-muted-foreground">You don't have any past events yet. Your completed events will appear here.</p>
                    </div>
                ) : (
                    pastEvents.map((event) => (
                        <EventCard key={event.id} event={event} />
                    ))
                )}
            </div>
        </div>
    )
}