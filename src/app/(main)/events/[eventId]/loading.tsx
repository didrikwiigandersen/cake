/**
 * Loading component for event page
 */

import { Badge } from '@/components/ui/badge'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Info, MapPin } from 'lucide-react'

export default function Loading() {
    return (
        <div className="container mx-auto px-4 mt-18 flex">
            {/* Left side */}
            <div className="w-1/3">
                {/* Image skeleton */}
                <div className="aspect-square w-full bg-gray-200 animate-pulse rounded-lg"></div>
            </div>

            {/* Right side */}
            <div className="w-2/3 flex flex-col pl-12">
                {/* Title and date skeleton */}
                <div className="flex flex-col gap-2">
                    {/* Title skeleton */}
                    <div className="h-12 bg-gray-200 animate-pulse rounded w-3/4"></div>

                    {/* Date skeleton */}
                    <div className="h-7 bg-gray-200 animate-pulse rounded w-1/2"></div>

                    {/* Time skeleton */}
                    <div className="h-6 bg-gray-200 animate-pulse rounded w-1/3"></div>

                    {/* Location skeleton */}
                    <div className="h-6 bg-gray-200 animate-pulse rounded w-1/4"></div>
                </div>

                {/* Tags skeleton */}
                <div className="flex flex-wrap gap-2 mt-4">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="h-6 w-16 bg-gray-200 animate-pulse rounded-full"></div>
                    ))}
                </div>

                {/* Ticket skeleton */}
                <div className="mt-6 flex flex-col gap-6">
                    <div className="h-7 bg-gray-200 animate-pulse rounded w-20"></div>
                    {[...Array(2)].map((_, i) => (
                        <Card key={i} className="w-full flex flex-row">
                            <div className="w-3/5">
                                <CardHeader>
                                    <div className="h-6 bg-gray-200 animate-pulse rounded w-3/4"></div>
                                    <div className="h-4 bg-gray-200 animate-pulse rounded w-full mt-2"></div>
                                    <div className="h-4 bg-gray-200 animate-pulse rounded w-5/6 mt-1"></div>
                                    
                                    {/* Extended info skeleton */}
                                    <div className="flex flex-col gap-2 mt-3">
                                        <div className="flex items-center gap-2">
                                            <div className="w-4 h-4 bg-gray-300 rounded"></div>
                                            <div className="h-4 bg-gray-200 animate-pulse rounded w-32"></div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <div className="w-4 h-4 bg-gray-300 rounded"></div>
                                            <div className="h-4 bg-gray-200 animate-pulse rounded w-28"></div>
                                        </div>
                                    </div>
                                </CardHeader>
                            </div>
                            <div className="w-2/5 flex justify-around items-center">
                                <div className="h-6 bg-gray-200 animate-pulse rounded w-16"></div>
                                <div className="h-10 bg-gray-200 animate-pulse rounded w-24"></div>
                            </div>
                        </Card>
                    ))}
                    
                    {/* Ticket description skeleton */}
                    <div className="mt-4 flex items-center gap-2 text-muted-foreground">
                        <Info className="w-4 h-4 text-gray-300" />
                        <div className="h-4 bg-gray-200 animate-pulse rounded w-96"></div>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-gray-200 mt-6"></div>

                {/* Venue box skeleton */}
                <div className="mt-6 w-full">
                    <div className="h-5 bg-gray-200 animate-pulse rounded w-16 mb-2"></div>
                    <div className="h-7 bg-gray-200 animate-pulse rounded w-48 mb-3"></div>
                    <div className="flex gap-2">
                        <div className="h-7 bg-gray-200 animate-pulse rounded w-28"></div>
                        <div className="h-7 bg-gray-200 animate-pulse rounded w-16"></div>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-gray-200 mt-6"></div>

                {/* Description skeleton */}
                <div className="mt-6 flex flex-col gap-2">
                    <div className="h-7 bg-gray-200 animate-pulse rounded w-32"></div>
                    <div className="h-4 bg-gray-200 animate-pulse rounded w-full mt-2"></div>
                    <div className="h-4 bg-gray-200 animate-pulse rounded w-5/6 mt-1"></div>
                    <div className="h-4 bg-gray-200 animate-pulse rounded w-4/5 mt-1"></div>

                    {/* Profile skeleton */}
                    <div className="flex justify-between mt-6 items-center">
                        <div className="flex items-center gap-2">
                            <div className="w-12 h-12 bg-gray-300 rounded-lg"></div>
                            <div className="h-5 bg-gray-200 animate-pulse rounded w-32"></div>
                            <div className="h-5 bg-gray-200 animate-pulse rounded w-20"></div>
                        </div>
                        <div className="h-7 bg-gray-200 animate-pulse rounded w-16"></div>
                    </div>
                </div>

                <div className="border-t border-gray-200 mt-6"></div>
            </div>
        </div>
    )
} 