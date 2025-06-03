"use client"

import VerifyOTP from "@/components/ui/authentication/verify-otp"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form"

// Form validation schema
const verifySchema = z.object({
  otp: z.string()
    .min(6, "Please enter the 6-digit code")
    .max(6, "Code must be exactly 6 digits")
    .regex(/^\d{6}$/, "Code must contain only numbers")
})

type VerifyFormData = z.infer<typeof verifySchema>

// Must be extended to take in the title (for reusability) and the phone number provided by the user
interface VerifyPhoneProps extends React.ComponentProps<"div"> {
  title?: string;
  phone?: string;
}

export default function VerifyPhone({
  className,
  title = "Verify your phone",
  phone,
  ...props
}: VerifyPhoneProps) {
  const form = useForm<VerifyFormData>({
    resolver: zodResolver(verifySchema),
    defaultValues: {
      otp: "",
    },
  })

  const onSubmit = (data: VerifyFormData) => {
    console.log("OTP submitted:", data)
    // Handle OTP verification logic here
    alert(`Verifying code: ${data.otp}`)
  }

  const handleResendCode = () => {
    console.log("Resending code to:", phone)
    alert(`Resending code to ${phone || "your phone"}`)
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle>{title}</CardTitle>
          <CardDescription>
            {phone ? (
              <>Enter the 6-digit code sent to {phone}</>
            ) : (
              "Enter the verification code sent to your phone"
            )}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="otp"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <div className="flex justify-center">
                        <VerifyOTP 
                          value={field.value}
                          onChange={field.onChange}
                        />
                      </div>
                    </FormControl>
                    <FormMessage className="text-center" />
                  </FormItem>
                )}
              />

              <Button 
                type="submit" 
                className="w-full"
                disabled={form.formState.isSubmitting}
              >
                {form.formState.isSubmitting ? "Verifying..." : "Verify Code"}
              </Button>
            </form>
          </Form>

          <div className="mt-4 text-center text-sm">
            Didn&apos;t receive a code?{" "}
            <Button 
              variant="link" 
              className="h-auto p-0 text-sm underline-offset-4"
              onClick={handleResendCode}
              type="button"
            >
              Resend code
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
