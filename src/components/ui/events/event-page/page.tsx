'use client'
/**
 * The event page view shows the details about the event.
 */

import Image from 'next/image'

export default function EventPage() {
    return (
        <div className="container mx-auto px-4 mt-18 flex">
            {/* Left side */}
            <div className="w-1/3">

                {/* Image */}
                <div className="aspect-square w-full">
                    <Image 
                        src="/artist_placeholder.png" 
                        alt="Event image" 
                        width={400} 
                        height={400} 
                        className="w-full h-full object-cover rounded-lg" 
                    />
                </div>
    

            </div>

            {/* Right side */}
            <div className="w-2/3 flex flex-col pl-6">
                {/* Title and date*/}
                <div className="flex flex-col gap-2">
                    {/* Title */}
                    <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight text-balance break-words">
                        Taxing Laughter: The Joke Tax Chronicles
                    </h1>

                    {/* Date */}
                    <h4 className="scroll-m-20 text-xl tracking-tight">
                        Saturday, 28th of June 2025
                    </h4>

                </div>

            </div>
            
        
  
        </div>
    )
}