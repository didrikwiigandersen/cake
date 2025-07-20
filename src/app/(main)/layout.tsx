// Importing components
import LoggedOutNav from "@/components/ui/navigation/loggedOutNav";
import LoggedInNav from "@/components/ui/navigation/loggedInNav";
import { Toaster } from "sonner";
import { createClient } from "@/utils/supabase/server";
import { getNavbarUserData } from "@/lib/data";

export default async function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Check if user is authenticated
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // Fetch navbar user data if user is logged in
  let navbarUserData = null;
  if (user) {
    try {
      navbarUserData = await getNavbarUserData();
    } catch (error) {
      console.error('Failed to fetch navbar user data:', error);
      // If we can't fetch user data but user is authenticated, 
      // we'll let LoggedInNav handle the fallback
    }
  }

  return (
    <div className="grid grid-rows-[1fr_18fr] h-screen">
      {user ? <LoggedInNav user={navbarUserData} /> : <LoggedOutNav />}
      <div className="relative overflow-auto">
        {children}
      </div>
      <Toaster position="top-center" />
    </div>
  );
} 