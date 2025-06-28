'use client'

import { useState, useEffect, useCallback } from 'react'
import { Search, Loader2 } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { searchUsers, SearchUsersResult } from '@/lib/search/actions'
import { UserSearchResult } from './user-search-result'
import { useDebounce } from '@/hooks/use-debounce'

interface SearchPopupProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function SearchPopup({ open, onOpenChange }: SearchPopupProps) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchUsersResult>({
    users: [],
    totalCount: 0,
    hasMore: false,
    page: 1
  })
  const [isLoading, setIsLoading] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  
  // Debounce search query to avoid too many API calls
  const debouncedQuery = useDebounce(query, 300)
  
  // Reset state when dialog opens/closes
  useEffect(() => {
    if (!open) {
      setQuery('')
      setResults({
        users: [],
        totalCount: 0,
        hasMore: false,
        page: 1
      })
      setCurrentPage(1)
    }
  }, [open])
  
  // Search function
  const performSearch = useCallback(async (searchQuery: string, page: number = 1) => {
    if (!searchQuery.trim()) {
      setResults({
        users: [],
        totalCount: 0,
        hasMore: false,
        page: 1
      })
      return
    }
    
    setIsLoading(true)
    try {
      const searchResults = await searchUsers(searchQuery, page, 10)
      
      if (page === 1) {
        // New search - replace results
        setResults(searchResults)
      } else {
        // Load more - append results
        setResults(prev => ({
          ...searchResults,
          users: [...prev.users, ...searchResults.users]
        }))
      }
      setCurrentPage(page)
    } catch (error) {
      console.error('Search error:', error)
    } finally {
      setIsLoading(false)
    }
  }, [])
  
  // Trigger search when debounced query changes
  useEffect(() => {
    performSearch(debouncedQuery, 1)
  }, [debouncedQuery, performSearch])
  
  // Load more results
  const loadMore = () => {
    if (!isLoading && results.hasMore) {
      performSearch(debouncedQuery, currentPage + 1)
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
          {isLoading && results.users.length === 0 ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="w-6 h-6 animate-spin" />
              <span className="ml-2 text-muted-foreground">Searching...</span>
            </div>
          ) : results.users.length > 0 ? (
            <div className="space-y-3">
              {results.users.map((user) => (
                <UserSearchResult 
                  key={user.id} 
                  user={user} 
                  onClose={() => onOpenChange(false)}
                />
              ))}
              
              {/* Load More Button */}
              {results.hasMore && (
                <div className="flex justify-center pt-4">
                  <Button 
                    variant="outline" 
                    onClick={loadMore}
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin mr-2" />
                        Loading...
                      </>
                    ) : (
                      'Load More'
                    )}
                  </Button>
                </div>
              )}
            </div>
          ) : query.trim() && !isLoading ? (
            <div className="flex items-center justify-center py-8 text-muted-foreground">
              No users found for "{query}"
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