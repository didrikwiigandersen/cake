/* Renders the left navigation bar used in the events pane */

'use client'

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck, History, UserPlus, Coins, Info } from "lucide-react";

import { cn } from "@/lib/utils";

interface MainVerticalNavProps {
    className?: string;
}

export default function MainVerticalNav({ className }: MainVerticalNavProps) {
    const pathname = usePathname();

    return (
        <div className={cn("flex flex-col h-full bg-muted/40 border-r border-border", className)}>
          <div className="my-6 mx-4">
            <p className="text-xs text-muted-foreground px-3">Events</p>

            {/* Active events */}
            <div className="flex flex-col gap-2 mt-3">
              <Link 
                href="/events/active"
                className={`rounded-lg px-3 py-2 hover:bg-muted/90 transition-colors ${
                  pathname === '/events/active' ? 'bg-muted/90' : ''
                }`}
              >
                <div className="flex items-center gap-2">
                  <CalendarCheck className="w-4 h-4" />
                  <p className="text-sm text-foreground">Active</p>
                </div>
              </Link>

              {/* Past events */}
              <Link 
                href="/events/past"
                className={`rounded-lg px-3 py-2 hover:bg-muted/90 transition-colors ${
                  pathname === '/events/past' ? 'bg-muted/90' : ''
                }`}
              >
                <div className="flex items-center gap-2">
                  <History className="w-4 h-4" />
                  <p className="text-sm text-foreground">Past</p>
                </div>
              </Link>

              {/* Invites */}
              <Link 
                href="/events/invites"
                className={`rounded-lg py-2 px-3 hover:bg-muted/90 transition-colors ${
                  pathname === '/events/invites' ? 'bg-muted/90' : ''
                }`}
              >
                <div className="flex items-center gap-2">
                  <UserPlus className="w-4 h-4" />
                  <p className="text-sm text-foreground">Invites</p>
                </div>
              </Link>

              {/* Payouts */}
              <Link 
                href="/events/payouts"
                className={`rounded-lg px-3 py-2 hover:bg-muted/90 transition-colors ${
                  pathname === '/events/payouts' ? 'bg-muted/90' : ''
                }`}
              >
                <div className="flex items-center gap-2">
                  <Coins className="w-4 h-4" />
                  <p className="text-sm text-foreground">Payouts</p>
                </div>
              </Link>
            </div>
          </div>

          {/* Help/Support Button */}
          <div className="mt-auto m-6">
            <div className="flex flex-col gap-4">
                <div className="flex items-center gap-2 px-3 hover:opacity-70 transition-opacity cursor-pointer">
                  <Info className="w-4 h-4" />
                  <p className="text-sm text-foreground">Help</p>
               </div>
            </div>
          </div>
        </div>
    )
}
