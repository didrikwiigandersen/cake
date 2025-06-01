// Importing components
import LoggedOutNav from "@/components/ui/navigation/loggedOutNav";
import LoggedINNav from "@/components/ui/navigation/loggedInNav";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <LoggedOutNav />
      {children}
    </>
  );
} 