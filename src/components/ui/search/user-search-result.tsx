'use client'

import Image from 'next/image'
import Link from 'next/link'
import { User } from '@/lib/types'
import { Button } from '@/components/ui/button'

interface UserSearchResultProps {
  user: User
  onClose: () => void
}

export function UserSearchResult({ user, onClose }: UserSearchResultProps) {
  const handleFollowClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
  }

  const formatUserType = (type?: string) => {
    if (!type) return null
    return type.split(' ').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    ).join(' ')
  }

  return (
    <Link 
      href={`/profile/${user.id}`}
      onClick={onClose}
      className="block p-4 rounded-lg hover:bg-muted/50 transition-colors"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Round Profile Image */}
          <div className="w-14 h-14 rounded-full overflow-hidden flex-shrink-0 bg-muted">
            {user.profile_img ? (
              <Image
                src={user.profile_img}
                alt={`${user.name}'s profile`}
                width={56}
                height={56}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-muted/50 flex items-center justify-center">
                <span className="text-white font-semibold text-xl">
                  {user.name.charAt(0).toUpperCase()}
                </span>
              </div>
            )}
          </div>
          
          {/* User Info */}
          <div className="flex flex-col">
            <h3 className="font-semibold text-sm">{user.name}</h3>
            {user.type && (
              <p className="text-xs text-muted-foreground mt-1">
                {formatUserType(user.type)}
              </p>
            )}
          </div>
        </div>
        
        {/* Follow Button */}
        <Button
          size="sm"
          variant="outline"
          onClick={handleFollowClick}
          className="ml-2 cursor-pointer"
        >
          Follow
        </Button>
      </div>
    </Link>
  )
} 
