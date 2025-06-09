/* Renders the laft-hand menu once and slots panes on the right */
import VerticalNav from "@/components/ui/settings/settings-vertical-nav";

export default function SettingsLayout({
    children,
  }: {
    children: React.ReactNode;
  }) {
    return (
        <div className="flex flex-row h-full w-full">
            <VerticalNav className="basis-xs" />
            <div className="flex-1 relative overflow-hidden">
                <div className="h-full overflow-auto">
                <div className="h-full w-full flex flex-col">
                    {children}
                </div>
              </div>
            </div>
          </div>
      );
    } 








