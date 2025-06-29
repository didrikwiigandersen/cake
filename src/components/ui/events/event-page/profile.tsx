/*
    Component for displaying the profile of the event host and profiles linked
*/

import Image from 'next/image'
import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

export default function Profile(params: {
    profileInfo: {
        id: string,
        name: string,
        profile_img: string | null,
        type: string | null
    }
}) {
    return (
        <div className="flex justify-between mt-6 items-center">

            {/* Profile image and name - clickable */}
            <Link href={`/profile/${params.profileInfo.id}`} className="flex items-center gap-2 hover:opacity-80 transition-opacity cursor-pointer">
                {/* Profile image */}
                <div className="aspect-square w-12">
                    {params.profileInfo.profile_img ? (
                        <Image 
                            src={params.profileInfo.profile_img} 
                            alt="Profile image" 
                            width={50} 
                            height={50} 
                            className="w-12 h-12 object-cover rounded-lg" 
                        />
                    ) : (
                        <div className="w-12 h-12 bg-gray-300 rounded-lg"></div>
                    )}
                </div>

                {/* Profile name */}
                <div>
                    <p className="text-md font-medium">{params.profileInfo.name}</p>
                </div>

                {/* Type - only show if type exists */}
                {params.profileInfo.type && (
                    <div className="flex items-center gap-2">
                        <Badge variant="outline">{params.profileInfo.type}</Badge>
                    </div>
                )}
            </Link>

            {/* Follow button */}
            <Badge variant="secondary" className="cursor-pointer h-7">
                        Follow
            </Badge>
        </div>
    )
}