"use client"

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { DateAndTimePicker } from "./date-and-time-picker";
import AddressFinder from "./find-address";
import { Label } from "@radix-ui/react-label";
import FindVenue from "./find-venue";
import { Venue } from "@/lib/types";
import { Info } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import TextEditor from "@/components/ui/events/create/editor/text-editor";
import TextEditor2 from "./editor/text-editor-2";
import { Button } from "@/components/ui/button";


import { createEvent } from "@/lib/event/actions";

export default function CreateEventForm() {
    const [title, setTitle] = useState("");
    const [startDate, setStartDate] = useState<Date | undefined>();
    const [endDate, setEndDate] = useState<Date | undefined>();
    const [startTime, setStartTime] = useState("09:00");
    const [endTime, setEndTime] = useState("17:00");
    const [selectedVenue, setSelectedVenue] = useState<Venue | null>(null);


    return (
        <form action={createEvent}>
            <div className="flex">
                {/* Left Side */}
                <div className=" flex flex-col gap-6">

                    <div className="flex flex-col gap-4">
                        <Label className="text-md">Event Details</Label>
                        <div className="border-t border-gray-200 w-full"></div>
                        
                        {/* Title */}
                        <Input 
                            type="text"
                            name="title"
                            placeholder="Event title"
                            className="w-full"
                            defaultValue={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />

                        {/* Date & Time */}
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
                        
                        {/* Address */}
                        {/* <AddressFinder /> */}
                    </div>
                    
                    
                    {/* Venue */}
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-2">
                            <Label className="text-md">Find Venue</Label>
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Info className="w-4 h-4 text-muted-foreground cursor-pointer" />
                                </PopoverTrigger>
                                <PopoverContent className="w-80 text-sm">
                                    <p>
                                        Specify where the event will be held. The event will only be published when the venue accepts the event. Adding a venue puts the event on the venue's profile, increasing spread and visibility.
                                    </p>
                                </PopoverContent>
                            </Popover>
                        </div>
                        <div className="border-t border-gray-200 w-full"></div>
                        
                        {/* Hidden inputs for venue and location */}
                        <input type="hidden" name="venue" value={selectedVenue?.id || ''} />
                        <input type="hidden" name="location" value="" />
                        
                        <FindVenue 
                            selectedVenue={selectedVenue}
                            onVenueSelect={setSelectedVenue}
                        />
                    </div>


                    {/* Description */}
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-2">
                            <Label className="text-md">Description</Label>
                        </div>
                        <div className="border-t border-gray-200 w-full"></div>
                        
                        {/* Hidden input for description */}
                        <input type="hidden" name="description" value="" />
                        
                        <TextEditor2/>
                    </div>


                    


                </div>

                {/* Right Side */}
                <div className="bg-blue-500 w-1/2">

                    {/* Image */}
                    <div className="bg-red-500">
                        <h1>Image</h1>
                    </div>
                </div>
            </div>

            {/* Submit event */}
            <div className="flex justify-end mt-4">
                <Button>Create Event</Button>
            </div>
        </form>
    );
}