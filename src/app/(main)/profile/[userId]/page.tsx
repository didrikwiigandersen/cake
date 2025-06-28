"use client";

import Image from "next/image";
import EventCard from "@/components/ui/eventcard/eventCard";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Link2 } from "lucide-react";
import HorizontalEvent from "@/components/ui/profile/horizontal-event";
import { useState, useEffect } from "react";

import { getProfileData } from "@/lib/profile/actions";
import { formatUrlsForDisplay } from "@/utils/profile/user-profile";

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
    const [loading, setLoading] = useState(true);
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
            } catch (err) {
                setError('Failed to fetch profile data');
            } finally {
                setLoading(false);
            }
        }

        initializeAndFetchData();
    }, [params]);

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
                        <Label className="max-w-fit mt-2">31.1K Followers</Label>
                        <Label className="max-w-fit mt-2">211.3K Attendees</Label>
                        <Label className="max-w-fit mt-2">26 Events</Label>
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
                        onClick={() => setActiveTab("current")}
                        className={`text-3xl transition-opacity duration-200 ${
                            activeTab === "current" ? "opacity-100" : "opacity-50"
                        }`}
                    >
                        My events
                    </button>
                    <button
                        onClick={() => setActiveTab("past")}
                        className={`text-3xl transition-opacity duration-200 ${
                            activeTab === "past" ? "opacity-100" : "opacity-50"
                        }`}
                    >
                        Past events
                    </button>
                </div>

                {/* Events content */}
                <div className="flex flex-col gap-8">
                    {activeTab === "current" ? (
                        <>
                            <HorizontalEvent />
                            <HorizontalEvent />
                            <HorizontalEvent />
                            <HorizontalEvent />
                        </>
                    ) : (
                        <>
                            {/* Past events - you can replace these with actual past event data */}
                            <div className="opacity-75">
                                <HorizontalEvent />
                            </div>
                            <div className="opacity-75">
                                <HorizontalEvent />
                            </div>
                            <div className="opacity-75">
                                <HorizontalEvent />
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    )
}

