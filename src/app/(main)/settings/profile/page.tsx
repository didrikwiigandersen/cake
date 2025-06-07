import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function ProfilePage() {
    return (
        <div className="h-full w-full flex flex-col">
            <div className="my-6 mx-4 flex flex-col gap-5">
                {/* Update Phone Number */}
                <div className="w-full flex flex-col gap-4">
                    <Label className="text-md">Change your phone number</Label>
                    <div className="border-t border-gray-200 w-full"></div>
                    <p className="text-muted-foreground text-sm">You will be prompted to verify the new phone number when clicking save. We'll text you a code to verify your account (usual rates may apply).</p>
                    <Input type="text" placeholder="Enter your new phone number" className="w-96 mt-2"></Input>
                    <Button className="w-24 mt-2">Save</Button>
                </div>

                {/* Update Phone Number */}
                <div className="w-full flex flex-col gap-2">
                    <Label>Change your phone number</Label>
                    <p className="text-muted-foreground text-sm">You will be prompted to verify the new phone number when clicking save. We'll text you a code to verify your account (usual rates may apply).</p>
                </div>
            </div>
        </div>
    )
}

