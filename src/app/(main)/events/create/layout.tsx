export default function CreateEventLayout({
    children,
  }: {
    children: React.ReactNode;
  }) {
    return (
        <div className="flex w-full justify-center">
            <div className="w-full max-w-6xl">
                {children}
            </div>
        </div>
    );
  } 