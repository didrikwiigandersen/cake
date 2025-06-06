/* Renders the laft-hand menu once and slots panes on the right */

export default function SettingsLayout({
    children,
  }: {
    children: React.ReactNode;
  }) {
    return (
        <div className="flex min-h-svh w-full justify-center p-6 md:p-10 bg-muted/40">
            <div className="w-full max-w-7xl">
                {children}
            </div>
        </div>
    );
  } 