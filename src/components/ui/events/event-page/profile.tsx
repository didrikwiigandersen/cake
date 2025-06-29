/*
    Component for displaying the profile of the event host and profiles linked
*/

import Image from 'next/image'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

export default function Profile(params: {
    profileInfo: {
        name: string,
        profile_img: string,
        type: string
    }
}) {
    return (
        <div className="flex justify-between mt-6 items-center">

            {/* Profile image and name */}
            <div className="flex items-center gap-2">
                {/* Profile image */}
                <div className="aspect-square w-12">
                <Image 
                    src={params.profileInfo.profile_img} 
                    alt="Profile image" 
                    width={50} 
                    height={50} 
                    className="w-12 h-12 object-cover rounded-lg" 
                />
                </div>

                {/* Profile name */}
                <div>
                    <p className="text-md font-medium">{params.profileInfo.name}</p>
                </div>


                {/* Type */}
                <div className="flex items-center gap-2">
                    <Badge variant="outline">{params.profileInfo.type}</Badge>
                </div>
            </div>

            {/* Follow button */}
            <Badge variant="secondary" className="cursor-pointer h-7">
                        Follow
            </Badge>
        </div>
    )
}