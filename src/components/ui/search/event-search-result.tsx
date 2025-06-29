'use client'

import Image from 'next/image'
import Link from 'next/link'
import { EventSearchResult } from '@/lib/search/actions'

interface EventSearchResultProps {
  event: EventSearchResult
  onClose: () => void
}

export function EventSearchResultComponent({ event, onClose }: EventSearchResultProps) {
  const formatDate = (isoString: string) => {
    const date = new Date(isoString)
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  return (
    <Link 
      href={`/events/${event.id}`}
      onClick={onClose}
      className="block p-4 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
    >
      <div className="flex items-center gap-3">
        {/* Square Event Image */}
        <div className="w-15 h-15 rounded-md overflow-hidden flex-shrink-0 bg-muted">
          {event.image_url ? (
            <Image
              src={event.image_url}
              alt={event.title}
              width={60}
              height={60}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-muted/50 flex items-center justify-center">
              <span className="text-white font-semibold text-sm">
                {event.title.charAt(0).toUpperCase()}
              </span>
            </div>
          )}
        </div>
        
        {/* Event Info */}
        <div className="flex flex-col justify-between min-w-0 flex-1 h-[60px]">
          <h3 className="font-semibold text-sm truncate">{event.title}</h3>
          <div className="flex flex-col gap-1">
            <p className="text-xs text-muted-foreground">
              {formatDate(event.start)}
            </p>
            <p className="text-xs text-muted-foreground truncate">
              Oslo, Norway
            </p>
          </div>
        </div>
      </div>
    </Link>
  )
} 