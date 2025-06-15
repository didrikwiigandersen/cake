/* Finds venue in the database */
'use client'
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { SearchIcon } from "lucide-react"

export default function FindVenue() {
    function handleSearch(search: string) {
        console.log(search)
    }
    
    return (
        <div>
            <div className="flex flex-col gap-2">
                <Label>Find Venue</Label>
                <div className="text-sm text-muted-foreground">Search for a venue</div>
                <div className="relative">
                    <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input 
                        className="w-full pl-10"
                        placeholder="Search for a venue..."
                        onChange={(e) => {
                            handleSearch(e.target.value)
                        }}
                        >                    
                    </Input>
                </div>

            </div>



           
        </div>
    )
}