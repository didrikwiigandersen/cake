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
import { login, resetPassword } from "@/app/(auth)/login/actions"
import { useRouter } from "next/navigation"

export function EmailLoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const router = useRouter();
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>
            Enter your email below to login to your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <div className="flex flex-col gap-6">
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
              <div className="grid gap-3">
                <div className="flex items-center">
                  <Label htmlFor="password">Password</Label>

                  
                  {/* Reset password button */}
                  <a
                    onClick={() => router.push('/reset-password')}
                    className="ml-auto inline-block text-sm underline-offset-4 hover:underline cursor-pointer"
                  >
                    Forgot your password?
                  </a>


                </div>
                <Input 
                id="password" 
                name="password" 
                type="password" 
                placeholder="Enter your password"
                required /> 
              </div>
              <div className="flex flex-col gap-3">

                {/* Login button */}
                <Button 
                formAction={login} 
                type="submit" 
                className="w-full"
                >
                  Login
                </Button>
                
              </div>
            </div>
            <div className="mt-4 text-center text-sm">
              Don&apos;t have an account?{" "}

                {/* Sign up button */}
                <a className="underline underline-offset-4 cursor-pointer" onClick={() => router.push('/signup')}>
                Sign up
                </a>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
