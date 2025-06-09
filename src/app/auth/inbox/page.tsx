import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'

export default async function InboxPage() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (user) {
        redirect('/')
    }
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-semibold mb-4">Check your inbox</h1>
        <p className="text-muted-foreground">
          We've sent you a confirmation email. Please check your inbox and click the link to activate your account.
        </p>
      </div>
    </div>
  );
}