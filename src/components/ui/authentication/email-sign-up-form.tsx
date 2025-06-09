'use client'

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useRouter } from "next/navigation"

import { signup } from "@/app/(auth)/login/actions"


export function EmailSignUpForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const router = useRouter();
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
       {/* Card Header */}
       <CardHeader>
         <CardTitle>Create an account</CardTitle>
         <CardDescription>
           Enter your details below to create an account
         </CardDescription>
       </CardHeader>


        <CardContent>
          <form>
            <div className="flex flex-col gap-6">


              {/* Name Field */}
              <div className="grid gap-3">
                <Label htmlFor="name">Name</Label>
                <CardDescription>This will appear on your profile. It can be changed later.</CardDescription>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                />
              </div>

              {/* Date of birth field */}
              <div className="grid gap-3">
                <Label htmlFor="date-of-birth">Date of Birth</Label>
                <Input
                  id="date-of-birth"
                  name="dob"
                  type="date"
                  placeholder="Enter your date of birth"
                  required
                />
              </div>

              {/* Email Field */}
              <div className="grid gap-3">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email address"
                  required
                />
              </div>

              {/* Password Field */}
              <div className="grid gap-3">
                <div className="flex items-center">
                  <Label htmlFor="password">Password</Label>
                </div>
                <Input 
                id="password" 
                name="password" 
                type="password" 
                placeholder="Enter your password"
                required />
              </div>

              {/* Confirm Password Field */}
              <div className="grid gap-3">
                <div className="flex items-center">
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                </div>
                <Input 
                id="confirmPassword" 
                type="password" 
                placeholder="Confirm your password"
                 />        
              </div>

            {/* Sign up button */}
              <div className="flex flex-col gap-3">
                <Button type="submit" className="w-full" formAction={signup}>
                  Sign up
                </Button>
              </div>
            </div>




            {/* Navigate to login page */}
            <div className="mt-4 text-center text-sm">
              Already have an account?{" "}
              <a className="underline underline-offset-4 cursor-pointer" onClick={() => router.push('/login')}>
                Login
              </a>
            </div>
            



          </form>
        </CardContent>
      </Card>
    </div>
  )
}
