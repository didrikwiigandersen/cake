"use client"

import { useState, useEffect, useRef } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MapPin, X } from "lucide-react";
import { LocationData } from "@/lib/types";

interface MapboxSuggestion {
  id: string;
  place_name: string;
  center: [number, number]; // [lng, lat]
  properties: {
    address?: string;
    category?: string;
  };
  context: Array<{
    id: string;
    text: string;
    short_code?: string;
  }>;
}

interface LocationPickerProps {
  selectedLocation: LocationData | null;
  onLocationSelect: (location: LocationData | null) => void;
  placeholder?: string;
}

export default function MapboxLocationPicker({
  selectedLocation,
  onLocationSelect,
  placeholder = "Search for a location..."
}: LocationPickerProps) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<MapboxSuggestion[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const debounceRef = useRef<NodeJS.Timeout>();

  // Get Mapbox access token from environment
  const accessToken = process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN;

  useEffect(() => {
    if (selectedLocation) {
      setQuery(selectedLocation.address);
    }
  }, [selectedLocation]);

  const searchLocations = async (searchQuery: string) => {
    if (!searchQuery.trim() || !accessToken) {
      setSuggestions([]);
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(
        `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
          searchQuery
        )}.json?access_token=${accessToken}&limit=5&types=place,locality,neighborhood,address,poi`
      );

      if (!response.ok) {
        throw new Error('Failed to fetch suggestions');
      }

      const data = await response.json();
      setSuggestions(data.features || []);
    } catch (error) {
      console.error('Error fetching location suggestions:', error);
      setSuggestions([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (value: string) => {
    setQuery(value);
    setShowSuggestions(true);

    // Clear previous debounce
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    // Debounce search requests
    debounceRef.current = setTimeout(() => {
      searchLocations(value);
    }, 300);
  };

  const handleLocationSelect = (suggestion: MapboxSuggestion) => {
    // Extract city and country from context
    const city = suggestion.context?.find(c => c.id.includes('place'))?.text;
    const country = suggestion.context?.find(c => c.id.includes('country'))?.text;
    const postcode = suggestion.context?.find(c => c.id.includes('postcode'))?.text;

    const locationData: LocationData = {
      address: suggestion.place_name,
      coordinates: {
        lat: suggestion.center[1],
        lng: suggestion.center[0]
      },
      place_name: suggestion.place_name,
      city: city,
      country: country,
      postcode: postcode
    };

    onLocationSelect(locationData);
    setQuery(suggestion.place_name);
    setShowSuggestions(false);
    setSuggestions([]);
  };

  const handleClearLocation = () => {
    setQuery("");
    onLocationSelect(null);
    setSuggestions([]);
    setShowSuggestions(false);
  };

  const handleInputFocus = () => {
    if (suggestions.length > 0) {
      setShowSuggestions(true);
    }
  };

  const handleInputBlur = () => {
    // Delay hiding suggestions to allow for clicks
    setTimeout(() => setShowSuggestions(false), 150);
  };

  if (!accessToken) {
    return (
      <div className="text-red-500 text-sm">
        Mapbox access token not configured. Please add NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN to your environment variables.
      </div>
    );
  }

  return (
    <div className="relative">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            value={query}
            onChange={(e) => handleInputChange(e.target.value)}
            onFocus={handleInputFocus}
            onBlur={handleInputBlur}
            placeholder={placeholder}
            className="pl-10"
          />
        </div>
        {selectedLocation && (
          <Button
            type="button"
            variant="outline"
            onClick={handleClearLocation}
            className="px-3 h-9"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>

      {/* Suggestions dropdown */}
      {showSuggestions && (suggestions.length > 0 || isLoading) && (
        <Card className="absolute top-full left-0 right-0 z-50 mt-1 max-h-60 overflow-y-auto">
          {isLoading ? (
            <div className="p-3 text-sm text-gray-500">Searching...</div>
          ) : (
            suggestions.map((suggestion) => (
              <div
                key={suggestion.id}
                onClick={() => handleLocationSelect(suggestion)}
                className="p-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
              >
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-gray-400 mt-0.5 flex-shrink-0" />
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium truncate">
                      {suggestion.place_name}
                    </div>
                    {suggestion.properties?.category && (
                      <div className="text-xs text-gray-500 capitalize">
                        {suggestion.properties.category}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </Card>
      )}


    </div>
  );
} 