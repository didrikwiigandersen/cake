import EventCard from "@/components/ui/eventcard/eventCard";

const followersGoing = [
  {
    name: "Didrik Wiig-Andersen",
    user_id: "1",
    phone: "1234567890",
    profile_imgae_url: "/artist_placeholder.png"
  }
]

const Host = {
  name: "Ferreck Dawn",
  user_id: "1",
  phone: "1234567890",
  profile_imgae_url: "/artist_placeholder.png"
}


export default function Home() {
  return (
    <>
    <div>
      <h1>Home</h1>
    </div>
    <div className='flex flex-col items-center justify-center m-12'>
      <div className='m-12'>
          <EventCard 
          imageUrl="/artist_placeholder.png" 
          host={Host}
          title="Ferreck Dawn at The Warehouse Project Text" 
          date="2021-01-01" 
          time="10:00" 
          venue="The Warehouse" 
          city="New York City" 
          followersGoing={followersGoing} 
          totalGoing={1190} 
          priceMin={79}
          priceMax={315}
          currency={'USD'} 
        /> 
      </div>
      </div>
  </>
  )
}
