export default function CreateEventLayout({
    children,
  }: {
    children: React.ReactNode;
  }) {
    return (
        <div className="flex w-full justify-center p-10">
            <div className="w-full max-w-5xl">
                {children}
            </div>
        </div>
    );
  } 