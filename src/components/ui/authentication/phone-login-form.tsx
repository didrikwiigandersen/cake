"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { PhoneInput } from "@/components/ui/authentication/phone-input"
import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"

// Form validation schema
const loginSchema = z.object({
  phone: z.string()
    .min(3, "Phone number is required")
    .refine((value) => {
      // Basic phone validation - at least 10 digits for most countries
      const digitsOnly = value.replace(/\D/g, '')
      return digitsOnly.length >= 4
    }, "Please enter a valid phone number")
})

type LoginFormData = z.infer<typeof loginSchema>

export default function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      phone: "",
    },
  })

  const onSubmit = (data: LoginFormData) => {
    console.log("Login form submitted:", data)
    // Handle login logic here - send OTP, etc.
    alert(`Sending verification code to ${data.phone}`)
  }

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
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone number</FormLabel>
                    <FormControl>
                      <PhoneInput
                        placeholder="Enter your phone number"
                        value={field.value}
                        onChange={field.onChange}
                        defaultCountry="US"
                        disabled={field.disabled}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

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

              <Button 
                type="submit" 
                className="w-full"
                disabled={form.formState.isSubmitting}
              >
                {form.formState.isSubmitting ? "Sending..." : "Login"}
              </Button>
            </form>
          </Form>

          <div className="mt-4 text-center text-sm">
            Don&apos;t have your phone?{" "}
            <a href="#" className="underline underline-offset-4">
              Log in with email
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
