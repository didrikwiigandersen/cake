/* Notifications settings page */

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export default function NotificationsPage() {
    return (
        <div className="h-full w-full flex flex-col">
            <div className="m-8 flex flex-col gap-12">
                {/* Change notification preferences */}
                <div className="w-full flex flex-col gap-4">
                    <Label className="text-md">Change notification preferences</Label>
                    <div className="border-t border-gray-200 w-full"></div>
                    <p className="text-muted-foreground text-sm">Notifications keep you in the loop whenever people you follow announce new events, invite you to collaborate, or send other important updates.</p>
                    
                    {/* Text notifications */}
                    <div className="flex flex-col gap-4 w-max-md justify-between">
                    <div className="flex gap-8 items-center">
                        <p className="text-muted-foreground text-sm w-16">Text</p>
                    <ToggleGroup type="single" defaultValue="bold">
                        <ToggleGroupItem value="bold" aria-label="Toggle bold">
                            <p>On</p>
                        </ToggleGroupItem>
                        <ToggleGroupItem value="italic" aria-label="Toggle italic">
                            <p>Off</p>
                        </ToggleGroupItem>
                        </ToggleGroup>  
                    </div>

                    {/* Email notifications */}
                    <div className="flex gap-8 items-center">
                        <p className="text-muted-foreground text-sm w-16">Email</p>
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


