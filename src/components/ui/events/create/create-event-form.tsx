"use client"

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { DateAndTimePicker } from "./date-and-time-picker";
import AddressFinder from "./address-finder";

export default function CreateEventForm() {
    const [title, setTitle] = useState("");
    const [startDate, setStartDate] = useState<Date | undefined>();
    const [endDate, setEndDate] = useState<Date | undefined>();
    const [startTime, setStartTime] = useState("09:00");
    const [endTime, setEndTime] = useState("17:00");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle form submission
        console.log({
            title,
            startDate,
            endDate,
            startTime,
            endTime,
        });
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="flex">
                {/* Left Side */}
                <div className=" flex flex-col gap-6">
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

                    {/* Venue */}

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