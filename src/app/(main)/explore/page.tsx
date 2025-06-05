"use client"

/* Explore page */
import EventCard from "@/components/ui/eventcard/eventCard"
import ExploreSearch from "@/components/ui/explore/explore-search"
import FeaturedCard from "@/components/ui/explore/featured-card"
import FilterButton from "@/components/ui/explore/filter-button"
import { LocationFilterCombobox } from "@/components/ui/explore/location-filter-combobox"
import { TypeFilterCombobox } from "@/components/ui/explore/type-filter-combobox"
import { PriceFilterCombobox } from "@/components/ui/explore/price-filter-combobox"
import { DateFilterCombobox } from "@/components/ui/explore/date-filter-combobox"

const Host = {
    name: "Ferreck Dawn",
    user_id: "1",
    phone: "1234567890",
    profile_imgae_url: "/artist_placeholder.png"
}




export default function ExplorePage() {
    return (
        <div className="space-y-6">
            <FeaturedCard />
            <ExploreSearch />
            

            <div className="flex gap-6">
                <LocationFilterCombobox />
                <TypeFilterCombobox />
                <PriceFilterCombobox />
                <DateFilterCombobox />
            </div>

            <FilterButton />

            {/* Title Section */}
            <div className="pt-4">
                <h2 className="text-3xl font-medium text-foreground">
                    Popular Events{" "}
                    <span className="font-normal text-muted-foreground">in Oslo</span>
                </h2>
            </div>

            {/* Event Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <EventCard 
                    imageUrl="/artist_placeholder.png" 
                    host={Host}
                    title="Ferreck Dawn at The Warehouse Project" 
                    date="2021-01-01" 
                    time="10:00" 
                    venue="The Warehouse" 
                    city="New York City" 
                    totalGoing={1190} 
                    priceMin={79}
                    priceMax={315}
                    currency={'USD'} 
                />
                <EventCard 
                    imageUrl="/artist_placeholder.png" 
                    host={Host}
                    title="Ferreck Dawn at The Warehouse Project" 
                    date="2021-01-01" 
                    time="10:00" 
                    venue="The Warehouse" 
                    city="New York City" 
                    totalGoing={1190} 
                    priceMin={79}
                    priceMax={315}
                    currency={'USD'} 
                />
                <EventCard 
                    imageUrl="/artist_placeholder.png" 
                    host={Host}
                    title="Ferreck Dawn at The Warehouse Project" 
                    date="2021-01-01" 
                    time="10:00" 
                    venue="The Warehouse" 
                    city="New York City" 
                    totalGoing={1190} 
                    priceMin={79}
                    priceMax={315}
                    currency={'USD'} 
                />
                <EventCard 
                    imageUrl="/artist_placeholder.png" 
                    host={Host}
                    title="Ferreck Dawn at The Warehouse Project" 
                    date="2021-01-01" 
                    time="10:00" 
                    venue="The Warehouse" 
                    city="New York City" 
                    totalGoing={1190} 
                    priceMin={79}
                    priceMax={315}
                    currency={'USD'} 
                />
                <EventCard 
                    imageUrl="/artist_placeholder.png" 
                    host={Host}
                    title="Ferreck Dawn at The Warehouse Project" 
                    date="2021-01-01" 
                    time="10:00" 
                    venue="The Warehouse" 
                    city="New York City" 
                    totalGoing={1190} 
                    priceMin={79}
                    priceMax={315}
                    currency={'USD'} 
                />
                <EventCard 
                    imageUrl="/artist_placeholder.png" 
                    host={Host}
                    title="Ferreck Dawn at The Warehouse Project" 
                    date="2021-01-01" 
                    time="10:00" 
                    venue="The Warehouse" 
                    city="New York City" 
                    totalGoing={1190} 
                    priceMin={79}
                    priceMax={315}
                    currency={'USD'} 
                />
                <EventCard 
                    imageUrl="/artist_placeholder.png" 
                    host={Host}
                    title="Ferreck Dawn at The Warehouse Project" 
                    date="2021-01-01" 
                    time="10:00" 
                    venue="The Warehouse" 
                    city="New York City"
                    totalGoing={1190} 
                    priceMin={79}
                    priceMax={315}
                    currency={'USD'} 
                />
                <EventCard 
                    imageUrl="/artist_placeholder.png" 
                    host={Host}
                    title="Ferreck Dawn at The Warehouse Project" 
                    date="2021-01-01" 
                    time="10:00" 
                    venue="The Warehouse" 
                    city="New York City" 
                    totalGoing={1190} 
                    priceMin={79}
                    priceMax={315}
                    currency={'USD'} 
                />
                <EventCard 
                    imageUrl="/artist_placeholder.png" 
                    host={Host}
                    title="Ferreck Dawn at The Warehouse Project" 
                    date="2021-01-01" 
                    time="10:00" 
                    venue="The Warehouse" 
                    city="New York City" 
                    totalGoing={1190} 
                    priceMin={79}
                    priceMax={315}
                    currency={'USD'} 
                />
            </div>
        </div>
    )
}