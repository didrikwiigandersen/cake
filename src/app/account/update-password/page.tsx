/* The user gets redirectd to this page from the email sent by supabase. They update their password using this page. */

import UpdatePasswordForm from "@/components/ui/authentication/update-password-form";

export default function UpdatePasswordPage() {
    return (
        <div className="flex h-screen w-screen items-center justify-center">
            <div className="w-full max-w-sm">
                <UpdatePasswordForm />
            </div>
        </div>
    );
}

