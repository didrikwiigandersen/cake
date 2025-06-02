import VerifyPhone from "@/components/ui/authentication/verify-phone";

// Change this to take in the phone number from the login page
export default function VerifyPage() {
    return <VerifyPhone title="Log into your account" phone="+1 (555) 123-4567" />;
}