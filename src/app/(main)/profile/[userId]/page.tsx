import Image from "next/image";
import EventCard from "@/components/ui/eventcard/eventCard";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Link2 } from "lucide-react";

const Host = {
    name: "Ferreck Dawn",
    user_id: "1",
    phone: "1234567890",
    profile_imgae_url: "/artist_placeholder.png"
}

export default async function ProfilePage() {
    return (
        <div>
            <div className="border-solid border-1 border-gray-200 w-full flex justify-end rounded-md relative">
                <Image 
                src="/artist_placeholder.png" 
                alt="Profile" 
                width={400} 
                height={400}
                className="rounded-4xl w-130 h-auto min-w-96 min-h-80 relative top-24 right-16 border-gray-200"
                />
                <div className="absolute bottom-4 left-6 text-lg flex flex-col gap-2 m-4">
                    <div className="flex gap-6">
                        <h1 className="text-5xl font-bold">Ferreck Dawn</h1>
                        <Button className="max-w-fit mt-2">Follow</Button>
                    </div>
                    <h3 className="text-gray-500 text-2xl">Electronic Music Producer</h3>
                    <div className="flex gap-4">
                        <Label className="max-w-fit mt-2">31.1K Followers</Label>
                        <Label className="max-w-fit mt-2">211.3K Attendees</Label>
                        <Label className="max-w-fit mt-2">26 Events</Label>
                    </div>
                    <div className="flex gap-4 mt-4">
                    <Badge variant="secondary"><Link2 className="w-4 h-4" /> Instagram</Badge>
                    <Badge variant="secondary"><Link2 className="w-4 h-4" /> YouTube</Badge>
                    <Badge variant="secondary"><Link2 className="w-4 h-4" /> Spotify</Badge>
                    </div>
                </div>
            </div>

            {/* Upcoming events */}
            <div className="mt-40">
                <h2 className="text-3xl mb-12">My events</h2>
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
            </div>
    )
}

