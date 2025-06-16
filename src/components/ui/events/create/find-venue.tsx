/* Finds venue in the database */
'use client'
import { useState, useEffect, useCallback } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { SearchIcon, X, MapPin } from "lucide-react"
import { findVenue } from "@/lib/event/actions"
import { Venue } from "@/lib/types"
import Image from "next/image"

interface FindVenueProps {
    selectedVenue?: Venue | null
    onVenueSelect?: (venue: Venue | null) => void
}

export default function FindVenue({ selectedVenue: controlledSelectedVenue, onVenueSelect }: FindVenueProps) {
    const [searchQuery, setSearchQuery] = useState("")
    const [searchResults, setSearchResults] = useState<Venue[]>([])
    const [internalSelectedVenue, setInternalSelectedVenue] = useState<Venue | null>(null)
    const [isLoading, setIsLoading] = useState(false)
    const [showResults, setShowResults] = useState(false)

    // Use controlled or internal state
    const selectedVenue = controlledSelectedVenue !== undefined ? controlledSelectedVenue : internalSelectedVenue

    // Debounced search function
    const debouncedSearch = useCallback(
        async (query: string) => {
            if (query.trim().length < 2) {
                setSearchResults([])
                setShowResults(false)
                return
            }

            setIsLoading(true)
            try {
                const result = await findVenue(query.trim())
                if (result.error) {
                    console.error('Search error:', result.error)
                    setSearchResults([])
                } else {
                    setSearchResults(result.data)
                    setShowResults(true)
                }
            } catch (error) {
                console.error('Search failed:', error)
                setSearchResults([])
            } finally {
                setIsLoading(false)
            }
        },
        []
    )

    // Debounce effect
    useEffect(() => {
        const timer = setTimeout(() => {
            if (!selectedVenue) {
                debouncedSearch(searchQuery)
            }
        }, 300) // 300ms debounce delay

        return () => clearTimeout(timer)
    }, [searchQuery, debouncedSearch, selectedVenue])

    const handleSearchChange = (value: string) => {
        setSearchQuery(value)
        if (value.trim().length < 2) {
            setShowResults(false)
        }
    }

    const handleVenueSelect = (venue: Venue) => {
        if (onVenueSelect) {
            onVenueSelect(venue)
        } else {
            setInternalSelectedVenue(venue)
        }
        setSearchQuery("")
        setShowResults(false)
        setSearchResults([])
    }

    const handleVenueDeselect = () => {
        if (onVenueSelect) {
            onVenueSelect(null)
        } else {
            setInternalSelectedVenue(null)
        }
        setSearchQuery("")
        setShowResults(false)
        setSearchResults([])
    }

    const handleInputFocus = () => {
        if (!selectedVenue && searchQuery.trim().length >= 2) {
            setShowResults(true)
        }
    }

    const handleClickOutside = () => {
        setTimeout(() => setShowResults(false), 150) // Small delay to allow click on results
    }

    return (
        <div className="relative">
            <div className="flex flex-col gap-2">
                <Label>Find Venue</Label>
                <div className="text-sm text-muted-foreground">Search for a venue</div>
                
                {/* Selected Venue Display */}
                {selectedVenue && (
                    <div className="flex items-center justify-between p-3 bg-muted rounded-lg border">
                        <div className="flex items-center gap-3">
                            {selectedVenue.profile_img ? (
                                <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                                    <Image
                                        src={selectedVenue.profile_img}
                                        alt={selectedVenue.name}
                                        width={40}
                                        height={40}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            ) : (
                                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                                    <MapPin className="w-5 h-5 text-gray-500" />
                                </div>
                            )}
                            <div>
                                <div className="font-medium">{selectedVenue.name}</div>
                                <div className="text-sm text-muted-foreground">Venue</div>
                            </div>
                        </div>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={handleVenueDeselect}
                            className="text-muted-foreground hover:text-foreground cursor-pointer"
                        >
                            <X className="w-4 h-4" />
                        </Button>
                    </div>
                )}

                {/* Search Input */}
                {!selectedVenue && (
                    <div className="relative">
                        <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input 
                            className="w-full pl-10"
                            placeholder="Search for a venue..."
                            value={searchQuery}
                            onChange={(e) => handleSearchChange(e.target.value)}
                            onFocus={handleInputFocus}
                            onBlur={handleClickOutside}
                        />
                        
                        {/* Loading indicator */}
                        {isLoading && (
                            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-900"></div>
                            </div>
                        )}
                    </div>
                )}

                {/* Search Results */}
                {showResults && !selectedVenue && searchResults.length > 0 && (
                    <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto">
                        {searchResults.map((venue) => (
                            <button
                                key={venue.id}
                                className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 transition-colors text-left border-b border-gray-100 last:border-b-0 cursor-pointer"
                                onMouseDown={(e) => e.preventDefault()} // Prevent blur on click
                                onClick={() => handleVenueSelect(venue)}
                            >
                                {venue.profile_img ? (
                                    <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
                                        <Image
                                            src={venue.profile_img}
                                            alt={venue.name}
                                            width={32}
                                            height={32}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                ) : (
                                    <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                                        
                                    </div>
                                )}
                                <div>
                                    <div className="font-medium">{venue.name}</div>
                                    <div className="text-sm text-muted-foreground">Venue</div>
                                </div>
                            </button>
                        ))}
                    </div>
                )}

                {/* No Results Message */}
                {showResults && !selectedVenue && searchQuery.trim().length >= 2 && searchResults.length === 0 && !isLoading && (
                    <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 p-4 text-center text-muted-foreground">
                        No venues found for "{searchQuery}"
                    </div>
                )}
            </div>
        </div>
    )
}