"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { PhoneInput } from "@/components/ui/authentication/phone-input"
import { useState } from "react"

export default function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const [phoneNumber, setPhoneNumber] = useState("")
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle>Log in / sign up</CardTitle>
          <CardDescription>
            Enter your phone number to find or create your Cake account.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <div className="flex flex-col gap-6">
              <div className="grid gap-3">
                <Label htmlFor="phone">Phone number</Label>
                <PhoneInput
                  id="phone"
                  placeholder="Enter your phone number"
                  value={phoneNumber}
                  onChange={setPhoneNumber}
                  defaultCountry="US"
                  required
                />
              </div>
              <div className="grid gap-3">
                <p className="text-sm text-muted-foreground">
                  By signing up you accept our{" "}
                  <a href="#" className="font-bold underline underline-offset-4">
                    terms of use
                  </a>{" "}
                  and{" "}
                  <a href="#" className="font-bold underline underline-offset-4">
                    privacy policy
                  </a>
                  . We'll text you a code to verify your account (usual rates may apply). For help, go to{" "}
                  <a href="#" className="font-bold underline underline-offset-4">
                    cake.com/help
                  </a>
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <Button type="submit" className="w-full">
                  Login
                </Button>
              </div>
            </div>
            <div className="mt-4 text-center text-sm">
              Don&apos;t have your phone?{" "}
              <a href="#" className="underline underline-offset-4">
                Log in with email
              </a>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
