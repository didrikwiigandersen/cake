// CHANGE!!

/* Renders the laft-hand menu once and slots panes on the right */
import MainVerticalNav from "@/components/ui/events/main-vertical-nav";

export default function EventsLayout({
    children,
  }: {
    children: React.ReactNode;
  }) {
    return (
        <div className="flex flex-row h-full w-full">
            <MainVerticalNav className="basis-xs" />
            <div className="flex-1 relative overflow-hidden">
                <div className="h-full overflow-auto">
                <div className="h-full w-full flex justify-center">
                    {children}
                </div>
              </div>
            </div>
          </div>
      );
    } 