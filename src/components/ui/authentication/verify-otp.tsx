/**
 * VerifyOTP component
 * 
 * This component is used to verify the OTP sent to the user's phone number.
 * It is a wrapper around the InputOTP component from the shadcn/ui library.
 * 
 * Source: https://ui.shadcn.com/docs/components/input-otp
 * 
 */

import {
    InputOTP,
    InputOTPGroup,
    InputOTPSeparator,
    InputOTPSlot,
  } from "@/components/ui/input-otp"
  
  interface VerifyOTPProps {
    value?: string
    onChange?: (value: string) => void
  }
  
  export default function VerifyOTP({ value, onChange }: VerifyOTPProps) {
    return (
      <InputOTP 
        maxLength={6} 
        value={value} 
        onChange={onChange}
      >
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>
    )
  }
  