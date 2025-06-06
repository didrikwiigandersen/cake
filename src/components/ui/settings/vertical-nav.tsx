/* Renders the left navigation bar used in the settings pane */
import Link from "next/link";

export default function VerticalNav() {
    return (
        <div className="flex">
                    {/* Settings Header */}
        <aside className="absolute h-full bottom-0 left-0 w-64 bg-sidebar border-r border-border flex flex-col">
        <div className="p-4 border-b border-border">
          <div className="flex items-center gap-2 text-sidebar-foreground">
            <h2 className="font-semibold">Settings</h2>
          </div>
        </div>

        </aside>


            








        </div>
    )
}