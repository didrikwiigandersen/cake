import LoggedOutNav from "@/components/ui/navigation/loggedOutNav";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid grid-rows-[1fr_18fr] h-screen">
      <LoggedOutNav />
    <div className="flex h-full w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        {children}
      </div>
    </div>
    </div>
  );
} 
