"use client"

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { DateAndTimePicker } from "./date-and-time-picker";
import AddressFinder from "./find-address";
import { Label } from "@radix-ui/react-label";
import FindVenue from "./find-venue";
import { Venue } from "@/lib/types";

export default function CreateEventForm() {
    const [title, setTitle] = useState("");
    const [startDate, setStartDate] = useState<Date | undefined>();
    const [endDate, setEndDate] = useState<Date | undefined>();
    const [startTime, setStartTime] = useState("09:00");
    const [endTime, setEndTime] = useState("17:00");
    const [selectedVenue, setSelectedVenue] = useState<Venue | null>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle form submission
        console.log({
            title,
            startDate,
            endDate,
            startTime,
            endTime,
            venue: selectedVenue,
        });
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="flex">
                {/* Left Side */}
                <div className=" flex flex-col gap-6">

                    <div className="flex flex-col gap-4">
                        <Label className="text-md">Event Details</Label>
                        <div className="border-t border-gray-200 w-full"></div>
                    </div>

                    {/* Title */}
                    <Input 
                        type="text"
                        placeholder="Event title"
                        className="w-full"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />

                    {/* Date & Time */}
                    <div>
                        <DateAndTimePicker 
                            startDate={startDate}
                            endDate={endDate}
                            startTime={startTime}
                            endTime={endTime}
                            onStartDateChange={setStartDate}
                            onEndDateChange={setEndDate}
                            onStartTimeChange={setStartTime}
                            onEndTimeChange={setEndTime}
                        />
                    </div>

                    {/* Repeats */}

                    {/* Place */}
                    <div className="flex flex-col gap-4">
                        <Label className="text-md">Location</Label>
                        <div className="border-t border-gray-200 w-full"></div>
                    </div>
                    
                    
                    {/* Venue */}
                    <div>
                        <FindVenue 
                            selectedVenue={selectedVenue}
                            onVenueSelect={setSelectedVenue}
                        />
                    </div>

                    {/* Address */}
                    <div>
                        <AddressFinder />
                    </div>
                    


                </div>

                {/* Right Side */}
                <div className="bg-blue-500">

                    {/* Image */}





                </div>
            </div>
        </form>
    );
}