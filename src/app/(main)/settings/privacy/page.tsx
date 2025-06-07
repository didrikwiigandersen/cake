/* Notifications settings page */

import { Label } from "@/components/ui/label";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export default function PrivacyPage() {
    return (
        <div className="h-full w-full flex flex-col">
            <div className="m-8 flex flex-col gap-12">
                {/* Change notification preferences */}
                <div className="w-full flex flex-col gap-4">
                    <Label className="text-md">Change privacy preferences</Label>
                    <div className="border-t border-gray-200 w-full"></div>
                    <p className="text-muted-foreground text-sm">When you buy a ticket, it is shared with your followers by default. You may turn this off below.</p>
                    
                    {/* Ticket sharing */}
                    <div className="flex flex-col gap-4 w-max-lg justify-between">
                    <div className="flex gap-8 items-center">
                        <p className="text-muted-foreground text-sm w-24">Ticket sharing</p>
                    <ToggleGroup type="single" defaultValue="bold">
                        <ToggleGroupItem value="bold" aria-label="Toggle bold">
                            <p>On</p>
                        </ToggleGroupItem>
                        <ToggleGroupItem value="italic" aria-label="Toggle italic">
                            <p>Off</p>
                        </ToggleGroupItem>
                        </ToggleGroup>  
                    </div>
                    </div>
                </div>
            </div>
        </div>
    )
}