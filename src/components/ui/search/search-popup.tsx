'use client'

import { useState, useEffect, useCallback } from 'react'
import { Search, Loader2 } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { searchAll, SearchResult } from '@/lib/search/actions'
import { UserSearchResult } from './user-search-result'
import { EventSearchResultComponent } from './event-search-result'
import { useDebounce } from '@/hooks/use-debounce'

interface SearchPopupProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function SearchPopup({ open, onOpenChange }: SearchPopupProps) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult>({
    users: [],
    events: [],
    usersPagination: {
      totalCount: 0,
      hasMore: false,
      page: 1
    },
    eventsPagination: {
      totalCount: 0,
      hasMore: false,
      page: 1
    }
  })
  const [isLoading, setIsLoading] = useState(false)
  const [currentUserPage, setCurrentUserPage] = useState(1)
  const [currentEventPage, setCurrentEventPage] = useState(1)
  
  // Debounce search query to avoid too many API calls
  const debouncedQuery = useDebounce(query, 300)
  
  // Reset state when dialog opens/closes
  useEffect(() => {
    if (!open) {
      setQuery('')
      setResults({
        users: [],
        events: [],
        usersPagination: {
          totalCount: 0,
          hasMore: false,
          page: 1
        },
        eventsPagination: {
          totalCount: 0,
          hasMore: false,
          page: 1
        }
      })
      setCurrentUserPage(1)
      setCurrentEventPage(1)
    }
  }, [open])
  
  // Search function
  const performSearch = useCallback(async (searchQuery: string, userPage: number = 1, eventPage: number = 1) => {
    if (!searchQuery.trim()) {
      setResults({
        users: [],
        events: [],
        usersPagination: {
          totalCount: 0,
          hasMore: false,
          page: 1
        },
        eventsPagination: {
          totalCount: 0,
          hasMore: false,
          page: 1
        }
      })
      return
    }
    
    setIsLoading(true)
    try {
      const searchResults = await searchAll(searchQuery, userPage, eventPage, 5)
      
      if (userPage === 1 && eventPage === 1) {
        // New search - replace results
        setResults(searchResults)
      } else {
        // Load more - append results, filtering out duplicates
        setResults(prev => {
          const existingUserIds = new Set(prev.users.map(u => u.id))
          const existingEventIds = new Set(prev.events.map(e => e.id))
          
          const newUsers = userPage === 1 
            ? searchResults.users 
            : [...prev.users, ...searchResults.users.filter(u => !existingUserIds.has(u.id))]
            
          const newEvents = eventPage === 1 
            ? searchResults.events 
            : [...prev.events, ...searchResults.events.filter(e => !existingEventIds.has(e.id))]
          
          return {
            users: newUsers,
            events: newEvents,
            usersPagination: searchResults.usersPagination,
            eventsPagination: searchResults.eventsPagination
          }
        })
      }
      setCurrentUserPage(userPage)
      setCurrentEventPage(eventPage)
    } catch (error) {
      console.error('Search error:', error)
    } finally {
      setIsLoading(false)
    }
  }, [])
  
  // Trigger search when debounced query changes
  useEffect(() => {
    if (open) {
      performSearch(debouncedQuery, 1, 1)
    }
  }, [debouncedQuery, open, performSearch])
  
  // Load more results
  const loadMoreUsers = () => {
    if (!isLoading && results.usersPagination.hasMore) {
      performSearch(debouncedQuery, currentUserPage + 1, currentEventPage)
    }
  }
  
  const loadMoreEvents = () => {
    if (!isLoading && results.eventsPagination.hasMore) {
      performSearch(debouncedQuery, currentUserPage, currentEventPage + 1)
    }
  }
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>Search</DialogTitle>
        </DialogHeader>
        
        {/* Search Input */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search for users and events..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-10"
            autoFocus
          />
        </div>
        
        {/* Results */}
        <div className="flex-1 overflow-y-auto">
          {isLoading && results.users.length === 0 && results.events.length === 0 ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="w-6 h-6 animate-spin" />
              <span className="ml-2 text-muted-foreground">Searching...</span>
            </div>
          ) : results.users.length > 0 || results.events.length > 0 ? (
            <div className="space-y-2">
              {/* Users Section */}
              {results.users.length > 0 && (
                <div className="space-y-2">
                  {results.users.map((user) => (
                    <UserSearchResult 
                      key={user.id} 
                      user={user} 
                      onClose={() => onOpenChange(false)}
                    />
                  ))}
                  {results.usersPagination.hasMore && (
                    <div className="flex justify-center pt-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={loadMoreUsers}
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin mr-2" />
                            Loading...
                          </>
                        ) : (
                          'Load More Users'
                        )}
                      </Button>
                    </div>
                  )}
                </div>
              )}
              
              {/* Events Section */}
              {results.events.length > 0 && (
                <div className="space-y-2">
                  {results.events.map((event) => (
                    <EventSearchResultComponent 
                      key={event.id} 
                      event={event} 
                      onClose={() => onOpenChange(false)}
                    />
                  ))}
                  {results.eventsPagination.hasMore && (
                    <div className="flex justify-center pt-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={loadMoreEvents}
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin mr-2" />
                            Loading...
                          </>
                        ) : (
                          'Load More Events'
                        )}
                      </Button>
                    </div>
                  )}
                </div>
              )}
            </div>
          ) : query.trim() && !isLoading ? (
            <div className="flex items-center justify-center py-8 text-muted-foreground">
              No results found for &quot;{query}&quot;
            </div>
          ) : !query.trim() ? (
            <div className="flex items-center justify-center py-8 text-muted-foreground">
              Start typing to search for users and events
            </div>
          ) : null}
        </div>
      </DialogContent>
    </Dialog>
  )
} 