// Importing components
import LoggedOutNav from "@/components/ui/navigation/loggedOutNav";
import LoggedInNav from "@/components/ui/navigation/loggedInNav";
import { Toaster } from "sonner";
import { createClient } from "@/utils/supabase/server";

export default async function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Check if user is authenticated
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <div className="grid grid-rows-[1fr_18fr] h-screen">
      {user ? <LoggedInNav /> : <LoggedOutNav />}
      <div className="relative overflow-auto">
        {children}
      </div>
      <Toaster position="top-center" />
    </div>
  );
} 