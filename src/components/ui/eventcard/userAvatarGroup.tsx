// User Avatar Group for event cards
// AI generated

import * as React from "react"
import Image from "next/image"
import { User, UserAvatarGroupProps } from "@/lib/types"

export default function UserAvatarGroup({ users, suffix = "" }: UserAvatarGroupProps): React.ReactNode {
    if (!users || users.length === 0) return null
    return (
        <div className="flex items-center gap-2 text-muted-foreground">
            {/* User Images */}
            <div className="flex items-center">
                {users.length === 1 ? (
                    // Single user
                    <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
                        <Image 
                            src={users[0].imageUrl} 
                            alt={users[0].name} 
                            width={50} 
                            height={50} 
                            className="w-full h-full object-cover" 
                        />
                    </div>
                ) : (
                    // Multiple users: overlapping images
                    <div className="flex items-center -space-x-2">
                        {/* First user */}
                        <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0 border-2 border-background relative z-10">
                            <Image 
                                src={users[0].imageUrl} 
                                alt={users[0].name} 
                                width={50} 
                                height={50} 
                                className="w-full h-full object-cover" 
                            />
                        </div>
                        
                        {/* Second user */}
                        {users[1] && (
                            <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0 border-2 border-background relative z-20">
                                <Image 
                                    src={users[1].imageUrl} 
                                    alt={users[1].name} 
                                    width={50} 
                                    height={50} 
                                    className="w-full h-full object-cover" 
                                />
                            </div>
                        )}
                        
                        {/* Third user or "+x more" */}
                        {users.length > 2 && (
                            users.length === 3 ? (
                                // Exactly 3 users: show third user
                                <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0 border-2 border-background relative z-30">
                                    <Image 
                                        src={users[2].imageUrl} 
                                        alt={users[2].name} 
                                        width={50} 
                                        height={50} 
                                        className="w-full h-full object-cover" 
                                    />
                                </div>
                            ) : (
                                // More than 3 users: show "+x more"
                                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center border-2 border-background relative z-30">
                                    <span className="text-xs font-medium text-muted-foreground">
                                        +{users.length - 2}
                                    </span>
                                </div>
                            )
                        )}
                    </div>
                )}
            </div>
            
            {/* User Names */}
            <span className="text-sm">
                {users.length === 1 ? (
                    // Single user
                    suffix ? `${users[0].name} ${suffix.replace('are', 'is')}` : users[0].name
                ) : users.length === 2 ? (
                    // Two users
                    suffix ? `${users[0].name}, ${users[1].name} ${suffix}` : `${users[0].name}, ${users[1].name}`
                ) : users.length === 3 ? (
                    // Three users
                    suffix ? `${users[0].name}, ${users[1].name}, ${users[2].name} ${suffix}` : `${users[0].name}, ${users[1].name}, ${users[2].name}`
                ) : (
                    // More than three users
                    suffix ? `${users[0].name}, ${users[1].name}, and ${users.length - 2} more ${suffix}` : `${users[0].name}, ${users[1].name}, and ${users.length - 2} more`
                )}
            </span>
        </div>
    )
} 