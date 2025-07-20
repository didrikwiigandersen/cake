/* Explore page */
import SimpleEventCard from "@/components/ui/eventcard/SimpleEventCard"
import FeaturedCard from "@/components/ui/explore/featured-card"
import { LocationFilterCombobox } from "@/components/ui/explore/location-filter-combobox"
import TypeFilterCombobox from "@/components/ui/explore/type-filter-combobox"
import { PriceFilterCombobox } from "@/components/ui/explore/price-filter-combobox"
import { DateFilterCombobox } from "@/components/ui/explore/date-filter-combobox"
import { getExploreEvents } from "@/lib/data"

export default async function ExplorePage() {
    const events = await getExploreEvents(12) // Fetch 12 events

    return (
        <div className="space-y-8">
            <FeaturedCard />
            
            <div className="flex gap-6">
                <LocationFilterCombobox />
                <TypeFilterCombobox />
                <PriceFilterCombobox />
                <DateFilterCombobox />
            </div>

            {/* <FilterButton /> */}

            {/* Title Section */}
            <div className="pt-4">
                <h2 className="text-3xl font-medium text-foreground">
                    Popular Events{" "}
                    <span className="font-normal text-muted-foreground">in Norway</span>
                </h2>
            </div>

            {/* Event Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {events.length > 0 ? (
                    events.map((event) => (
                        <SimpleEventCard key={event.id} event={event} />
                    ))
                ) : (
                    <div className="col-span-full text-center py-12">
                        <p className="text-muted-foreground">No events found. Check back later!</p>
                    </div>
                )}
            </div>
        </div>
    )
}