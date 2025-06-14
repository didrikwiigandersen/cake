// Importing components
export default function TicketsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-row w-full h-full">
        <div className="flex-1 relative overflow-hidden">
        {children}
        </div>
    </div>

  );
} 