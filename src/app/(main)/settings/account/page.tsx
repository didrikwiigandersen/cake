/* Account settings page */
'use client'

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { changePassword } from "@/app/(auth)/login/actions";

export default function AccountPage() {
    return (
        <div className="m-8 flex flex-col gap-12">
            {/* Change your email address */}
            <div className="w-full flex flex-col gap-4">
                <Label className="text-md">Change your email address</Label>
                <div className="border-t border-gray-200 w-full"></div>
                <p className="text-muted-foreground text-sm">You will be prompted to verify the new email address when clicking save. We'll send you a code to the new email address.</p>
                <div className="flex gap-4">
                    <Input type="text" placeholder="Enter your new email address" className="w-96 mt-2"></Input>
                    <Button className="w-24 mt-2" variant="outline">Save</Button>
                </div>
            </div>

            {/* Change your password */}
            <div className="w-full flex flex-col gap-4">
                <Label className="text-md">Change your password</Label>
                <div className="border-t border-gray-200 w-full"></div>
                    <form action={changePassword} className="flex flex-col gap-4">
                        <Input
                            name="password"
                            type="text" 
                            placeholder="Enter your new password" 
                            className="w-96"
                        ></Input>
                        <Input
                            name="confirmPassword"
                            type="text" 
                            placeholder="Confirm your new password" 
                            className="w-96"
                        ></Input>
                        <Button className="w-24" variant="outline">Save</Button>
                    </form>
                </div>

            {/* Delete account */}
            <div className="w-full flex flex-col gap-4">
                <Label className="text-md text-destructive">Delete account</Label>
                <div className="border-t border-gray-200 w-full"></div>
                <p className="text-sm text-destructive">Once you delete your account, your account will be permanently deleted and you will not be able to recover it.</p>
                <Button className="w-36 mt-2" variant="destructive">Delete Account</Button>
            </div>
        </div>
    )
}

