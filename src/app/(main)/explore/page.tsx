/* Explore page */
import ExploreSearch from "@/components/ui/explore/explore-search"
import FeaturedCard from "@/components/ui/explore/featured-card"

export default function ExplorePage() {
    return (
        <div className="space-y-6">
            <FeaturedCard />
            <ExploreSearch />
        </div>
    )
}