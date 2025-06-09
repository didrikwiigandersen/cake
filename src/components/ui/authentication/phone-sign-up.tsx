"use client"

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
import { BirthDatePicker } from "@/components/ui/date-picker"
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
const signUpSchema = z.object({
 name: z.string().min(1, "Name is required").min(2, "Name must be at least 2 characters"),
 email: z.string().min(1, "Email is required").email("Please enter a valid email address"),
 birthDate: z.date({
   required_error: "Birth date is required",
   invalid_type_error: "Please select a valid birth date",
 }),
})

type SignUpFormData = z.infer<typeof signUpSchema>

export default function SignUpForm({
 className,
 ...props
}: React.ComponentProps<"div">) {
 const form = useForm<SignUpFormData>({
   resolver: zodResolver(signUpSchema),
   defaultValues: {
     name: "",
     email: "",
     birthDate: undefined,
   },
 })

 // Handle form submission: change to use supabase auth
 const onSubmit = (data: SignUpFormData) => {
   console.log("Form submitted:", data)
   // Handle form submission here
   alert(`Account created for ${data.name} (${data.email}) born on ${data.birthDate.toLocaleDateString()}`)
 }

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


       {/* Card Content */}
       <CardContent>
         <Form {...form}>
           <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
             {/* Name Field */}
             <FormField
               control={form.control}
               name="name"
               render={({ field }) => (
                 <FormItem>
                   <FormLabel>Name</FormLabel>
                   <FormControl>
                     <Input
                       placeholder="John Doe"
                       {...field}
                     />
                   </FormControl>
                   <FormMessage />
                 </FormItem>
               )}
             />


             {/* Email Field */}
             <FormField
               control={form.control}
               name="email"
               render={({ field }) => (
                 <FormItem>
                   <FormLabel>Email</FormLabel>
                   <FormControl>
                     <Input
                       type="email"
                       placeholder="john.doe@example.com"
                       {...field}
                     />
                   </FormControl>
                   <FormMessage />
                 </FormItem>
               )}
             />
             
             {/* Birth Date Field */}
             <FormField
               control={form.control}
               name="birthDate"
               render={({ field }) => (
                 <FormItem className="flex flex-col">
                   <FormLabel>Birth Date</FormLabel>
                   <FormControl>
                     <BirthDatePicker
                       date={field.value}
                       onDateChange={field.onChange}
                       className="w-full"
                       disabled={field.disabled}
                     />
                   </FormControl>
                   <FormMessage />
                 </FormItem>
               )}
             />

             {/* Submit Button */}
             <Button
               type="submit"
               className="w-full"
               disabled={form.formState.isSubmitting}
             >
               {form.formState.isSubmitting ? "Creating Account..." : "Create Account"}
             </Button>
           </form>
         </Form>
       </CardContent>
     </Card>
   </div>
 )
}
