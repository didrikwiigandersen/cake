export default function ExploreLayout({
    children,
  }: {
    children: React.ReactNode;
  }) {
    return (
        <div className="flex min-h-svh w-full justify-center p-6 md:p-10">
            <div className="w-full max-w-7xl">
                {children}
            </div>
        </div>
    );
  } 