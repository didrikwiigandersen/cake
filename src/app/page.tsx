import EventCard from "@/components/ui/eventcard/eventCard";

const Links = [
  {
    name: "The Warehouse Project",
    imageUrl: "/artist_placeholder.png"
  },
  {
    name: "Ferreck Dawn",
    imageUrl: "/artist_placeholder.png"
  }
]

const followersGoing = [
  {
    name: "Ferreck Dawn Andersen",
    imageUrl: "/artist_placeholder.png"
  }
]

const Host = {
  name: "Ferreck Dawn",
  imageUrl: "/artist_placeholder.png"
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
          links={Links}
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

      <div className='m-12'>
          <EventCard 
          imageUrl="/artist_placeholder.png" 
          host={{
            name: "Ferreck Dawn",
            imageUrl: "/artist_placeholder.png"
          }}
          title="Ferreck Dawn at The Warehouse Project Text" 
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

      <div className='m-12'>
          <EventCard 
          imageUrl="/artist_placeholder.png" 
          host={{
            name: "Ferreck Dawn",
            imageUrl: "/artist_placeholder.png"
          }}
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
