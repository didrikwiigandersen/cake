/* Account settings page */

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";


export default function AccountPage() {
    return (
        <div className="h-full w-full flex flex-col">
            <div className="m-8 flex flex-col gap-12">
                {/* Update Phone Number */}
                <div className="w-full flex flex-col gap-4">
                    <Label className="text-md">Change your phone number</Label>
                    <div className="border-t border-gray-200 w-full"></div>
                    <p className="text-muted-foreground text-sm">You will be prompted to verify the new phone number when clicking save. We'll text you a code to the new phone number (usual rates may apply).</p>
                    <div className="flex gap-4">
                        <Input type="text" placeholder="Enter your new phone number" className="w-96 mt-2"></Input>
                        <Button className="w-24 mt-2" variant="outline">Save</Button>
                    </div>
                </div>

                {/* Update Email Address */}
                <div className="w-full flex flex-col gap-4">
                    <Label className="text-md">Change your email address</Label>
                    <div className="border-t border-gray-200 w-full"></div>
                    <p className="text-muted-foreground text-sm">You will be prompted to verify the new email address when clicking save. We'll send you a code to the new email address.</p>
                    <div className="flex gap-4">
                        <Input type="text" placeholder="Enter your new email address" className="w-96 mt-2"></Input>
                        <Button className="w-24 mt-2" variant="outline">Save</Button>
                    </div>
                </div>

                {/* Delete account */}
                <div className="w-full flex flex-col gap-4">
                    <Label className="text-md text-destructive">Delete account</Label>
                    <div className="border-t border-gray-200 w-full"></div>
                    <p className="text-sm text-destructive">Once you delete your account, your account will be permanently deleted and you will not be able to recover it.</p>
                    <Button className="w-36 mt-2" variant="destructive">Delete Account</Button>
                </div>
            </div>
        </div>
    )
}

