/* Login form component called in login page */

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"


export default function loginForm() {
    return (
        <Card className="w-full max-w-md">
            {/* Card header */}
            <CardHeader className="space-y-2">
                <CardTitle className="text-lg font-semibold tracking-tight">
                    Log in / Sign up
                </CardTitle>
                <CardDescription className="text-sm text-muted-foreground">
                    Enter your number to find or create your Cake account.
                </CardDescription>
            </CardHeader>

            {/* Card content */}
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="phone" className="text-sm font-medium">
                        Phone number
                    </Label>

                    {/* Country code selector */}
                    <div className="flex gap-2">

                    </div>
                </div>
            </CardContent>
        </Card>
    )
}