// Importing components
import LoggedOutNav from "@/components/ui/navigation/loggedOutNav";
import LoggedINNav from "@/components/ui/navigation/loggedInNav";
import { Toaster } from "sonner";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid grid-rows-[1fr_18fr] h-screen">
      <LoggedINNav />
      <div className="relative overflow-auto">
        {children}
      </div>
      <Toaster position="top-center" />
    </div>
  );
} 