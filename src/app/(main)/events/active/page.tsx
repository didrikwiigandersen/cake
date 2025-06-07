import EventCard from "@/components/ui/events/active/event-card";
import TypeFilterCombobox from "@/components/ui/explore/type-filter-combobox";
import SearchBar from "@/components/ui/events/active/search-bar";

export default function ActiveEventsPage() {
    return (
        <div className="h-full w-3/5 flex flex-col">
            <div className="flex flex-col items-center">
                <div className="flex gap-6 w-full my-6">
                    <div className="flex-1">
                        <SearchBar />
                    </div>
                    <TypeFilterCombobox />
                </div>
                <EventCard />
                <EventCard />
                <EventCard />
                <EventCard />
            </div>
        </div>
    )
}