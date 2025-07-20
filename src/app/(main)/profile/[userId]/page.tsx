"use client";

import Image from "next/image";
import EventCard from "@/components/ui/eventcard/eventCard";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Link2 } from "lucide-react";
import HorizontalEvent from "@/components/ui/profile/horizontal-event";
import { useState, useEffect } from "react";

import { getProfileData, getActiveEvents, getPastEvents, getTotalEventCount } from "@/lib/profile/actions";
import { formatUrlsForDisplay } from "@/utils/profile/user-profile";
import { ProfileEventData } from "@/lib/types";

interface ProfileData {
    id: string;
    name: string;
    profile_img: string;
    type: string;
    urls: string[];
}

export default function ProfilePage({ params }: { params: Promise<{ userId: string }> }) {
    const [activeTab, setActiveTab] = useState<"current" | "past">("current");
    const [profileData, setProfileData] = useState<ProfileData | null>(null);
    const [activeEvents, setActiveEvents] = useState<ProfileEventData[]>([]);
    const [pastEvents, setPastEvents] = useState<ProfileEventData[]>([]);
    const [totalEventCount, setTotalEventCount] = useState<number>(0);
    const [loading, setLoading] = useState(true);
    const [eventsLoading, setEventsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [userId, setUserId] = useState<string | null>(null);

    useEffect(() => {
        async function initializeAndFetchData() {
            try {
                setLoading(true);
                
                // Await params to get userId
                const resolvedParams = await params;
                const currentUserId = resolvedParams.userId;
                setUserId(currentUserId);
                
                // Fetch profile data
                const result = await getProfileData(currentUserId);
                
                if (result.error) {
                    setError(result.error);
                } else {
                    setProfileData(result.data);
                }

                // Fetch active events and total event count
                await fetchActiveEvents(currentUserId);
                await fetchTotalEventCount(currentUserId);
                
            } catch (err) {
                setError('Failed to fetch profile data');
            } finally {
                setLoading(false);
            }
        }

        initializeAndFetchData();
    }, [params]);

    const fetchActiveEvents = async (userId: string) => {
        try {
            setEventsLoading(true);
            const result = await getActiveEvents(userId, 5, 0);
            if (result.error) {
                console.error('Error fetching active events:', result.error);
            } else {
                setActiveEvents(result.data || []);
            }
        } catch (error) {
            console.error('Failed to fetch active events:', error);
        } finally {
            setEventsLoading(false);
        }
    };

    const fetchPastEvents = async (userId: string) => {
        try {
            setEventsLoading(true);
            const result = await getPastEvents(userId, 5, 0);
            if (result.error) {
                console.error('Error fetching past events:', result.error);
            } else {
                setPastEvents(result.data || []);
            }
        } catch (error) {
            console.error('Failed to fetch past events:', error);
        } finally {
            setEventsLoading(false);
        }
    };

    const fetchTotalEventCount = async (userId: string) => {
        try {
            const result = await getTotalEventCount(userId);
            if (result.error) {
                console.error('Error fetching total event count:', result.error);
            } else {
                setTotalEventCount(result.data);
            }
        } catch (error) {
            console.error('Failed to fetch total event count:', error);
        }
    };

    const handleTabChange = async (tab: "current" | "past") => {
        setActiveTab(tab);
        
        if (tab === "past" && pastEvents.length === 0 && userId) {
            await fetchPastEvents(userId);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[400px]">
                <div>Loading...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex justify-center items-center min-h-[400px]">
                <div className="text-red-500">Error: {error}</div>
            </div>
        );
    }

    if (!profileData) {
        return (
            <div className="flex justify-center items-center min-h-[400px]">
                <div>Profile not found</div>
            </div>
        );
    }

    return (
        <div>
            <div className="border-solid border-1 border-gray-200 w-full flex justify-end rounded-md relative">
                
                {profileData.profile_img ? (
                    <Image 
                    src={profileData.profile_img}
                    alt="Profile" 
                    width={400} 
                    height={400}
                    className="rounded-4xl w-120 min-w-96 h-auto min-h-135 object-cover relative top-24 right-16 border-gray-200"
                    />
                ) : (
                    <div className="rounded-4xl w-96 h-80 bg-gray-300 relative top-24 right-16 border border-gray-200" />
                )}


                <div className="absolute bottom-4 left-6 text-lg flex flex-col gap-2 m-4">
                    <div className="flex gap-6">
                        <h1 className="text-5xl font-bold">{profileData.name}</h1>
                        <Button className="max-w-fit mt-2">Follow</Button>
                    </div>
                    <h3 className="text-gray-500 text-2xl">{profileData.type?.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(' ')}</h3>
                    <div className="flex gap-4">
                        <Label className="max-w-fit mt-2">0 Followers</Label>
                        <Label className="max-w-fit mt-2">0 Attendees</Label>
                        <Label className="max-w-fit mt-2">{totalEventCount} Events</Label>
                    </div>
                    <div className="flex gap-4 mt-4 flex-wrap">
                        {profileData.urls && formatUrlsForDisplay(profileData.urls, 5).map((urlData, index) => (
                            <a 
                                key={index} 
                                href={urlData.cleanUrl} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="inline-block"
                            >
                                <Badge variant="secondary" className="hover:bg-gray-300 transition-colors cursor-pointer">
                                    <Link2 className="w-4 h-4 mr-1" /> {urlData.displayName}
                                </Badge>
                            </a>
                        ))}
                        {(!profileData.urls || profileData.urls.length === 0) && (
                            <>
                                <Badge variant="secondary"><Link2 className="w-4 h-4" /> Instagram</Badge>
                                <Badge variant="secondary"><Link2 className="w-4 h-4" /> YouTube</Badge>
                                <Badge variant="secondary"><Link2 className="w-4 h-4" /> Spotify</Badge>
                            </>
                        )}
                    </div>
                </div>
            </div>

            {/* Events section with toggle */}
            <div className="mt-40">
                {/* Tab headers */}
                <div className="flex gap-8 mb-12">
                    <button
                        onClick={() => handleTabChange("current")}
                        className={`text-3xl transition-opacity duration-200 ${
                            activeTab === "current" ? "opacity-100" : "opacity-50"
                        }`}
                    >
                        My events
                    </button>
                    <button
                        onClick={() => handleTabChange("past")}
                        className={`text-3xl transition-opacity duration-200 ${
                            activeTab === "past" ? "opacity-100" : "opacity-50"
                        }`}
                    >
                        Past events
                    </button>
                </div>

                {/* Events content */}
                <div className="flex flex-col gap-8">
                    {eventsLoading ? (
                        <div className="flex justify-center py-8">
                            <div>Loading events...</div>
                        </div>
                    ) : (
                        <>
                            {activeTab === "current" ? (
                                activeEvents.length > 0 ? (
                                    activeEvents.map((event) => {
                                        // Check if event is actually past (fallback check)
                                        const isPast = new Date() > new Date(event.end);
                                        return (
                                            <HorizontalEvent 
                                                key={event.id} 
                                                event={event} 
                                                isPast={isPast}
                                            />
                                        );
                                    })
                                ) : (
                                    <div className="text-center py-8 text-muted-foreground">
                                        No active events found
                                    </div>
                                )
                            ) : (
                                pastEvents.length > 0 ? (
                                    pastEvents.map((event) => {
                                        // Past events should always have isPast = true
                                        const isPast = true;
                                        return (
                                            <div key={event.id} className="opacity-75">
                                                <HorizontalEvent 
                                                    event={event} 
                                                    isPast={isPast}
                                                />
                                            </div>
                                        );
                                    })
                                ) : (
                                    <div className="text-center py-8 text-muted-foreground">
                                        No past events found
                                    </div>
                                )
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    )
}

