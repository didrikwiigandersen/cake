/* Explore page */
import ExploreSearch from "@/components/ui/explore/explore-search"
import FeaturedCard from "@/components/ui/explore/featured-card"

export default function ExplorePage() {
    return (
        <div className="space-y-6">
            <FeaturedCard />
            <ExploreSearch />

            

            {/* Title Section */}
            <div className="pt-4">
                <h2 className="text-3xl font-medium text-foreground">
                    Popular Events{" "}
                    <span className="font-normal text-muted-foreground">in Oslo</span>
                </h2>
            </div>
        </div>
    )
}