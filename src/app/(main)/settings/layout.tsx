/* Renders the laft-hand menu once and slots panes on the right */
import VerticalNav from "@/components/ui/settings/vertical-nav";

export default function SettingsLayout({
    children,
  }: {
    children: React.ReactNode;
  }) {
    return (
        <div>
            <div>
                <VerticalNav />
                {children}
            </div>
        </div>
    );
  } 