import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import EventCard from "@/components/ui/eventcard/eventCard";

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
                className="rounded-3xl w-120 h-auto min-w-96 min-h-80 relative top-24 right-16 border-gray-200"
                />
                <div className="absolute bottom-4 left-4 text-lg flex flex-col gap-2 m-2">
                    <h1 className="text-5xl font-bold">Ferreck Dawn</h1>
                    <h3 className="text-gray-500 text-2xl">Electronic Music Producer</h3>
                </div>
            </div>

            {/* My next event */}


            {/* Upcoming events */}
            <div className="mt-50">
                <h2 className="text-3xl font-medium mb-12">Upcoming events</h2>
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

