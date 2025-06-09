'use client'

import { CommandSearch } from "@/components/ui/events/team/command-search";

export default function TeamPage() {
    return (
        <div className="h-full w-full bg-red-500">
            <div className=" h-full w-full flex flex-col items-center bg-blue-500">
                <div className="m-6">
                    <CommandSearch />
                </div>

            </div>
        </div>
    )
}