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


// Must be extended to take in the title (for resuasbility) and the phone number provided by the user
interface VerifyPhoneProps extends React.ComponentProps<"div"> {
  title?: string;
  phone?: string;
}

export default function VerifyPhone({
  className,
  title,
  phone,
  ...props
}: VerifyPhoneProps) {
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
          <form>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <div className="flex justify-center">
                  <VerifyOTP />
                </div>
              </div>
              <Button type="submit" className="w-full">
                Verify Code
              </Button>
            </div>
            <div className="mt-4 text-center text-sm">
              Didn&apos;t receive a code?{" "}
              <Button variant="link" className="h-auto p-0 text-sm underline-offset-4">
                Resend code
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
