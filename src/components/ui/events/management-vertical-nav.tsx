/* Renders the left navigation bar used in the settings pane */

'use client'

import Link from "next/link";
import { usePathname } from "next/navigation";
import { User, Settings, CreditCard, Bell, Shield, LogOut, DollarSign, ChartArea, UserPlus, Mail, Trash, Pencil, TicketCheck } from "lucide-react";
import { cn } from "@/lib/utils";

interface VerticalNavProps {
    className?: string;
}

export default function ManagementVerticalNav({ className }: VerticalNavProps) {
    const pathname = usePathname();

    return (
        <div className={cn("flex flex-col h-full bg-muted/40 border-r border-border", className)}>

          <div className="my-6 mx-4">
            <p className="text-xs text-muted-foreground px-3">Ferreck Dawn at The Warehouse Project</p>
            <div className="flex flex-col gap-2 mt-3">

              {/* Finance */}
              <Link 
                href="/events/1/finance"
                className={`rounded-lg px-3 py-2 hover:bg-muted/90 transition-colors ${
                  pathname === '/events/1/finance' ? 'bg-muted/90' : ''
                }`}
              >
                <div className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4" />
                  <p className="text-sm text-foreground">Finance</p>
                </div>
              </Link>

              {/* Transactions */}
              <Link 
                href="/events/1/transactions"
                className={`rounded-lg px-3 py-2 hover:bg-muted/90 transition-colors ${
                  pathname === '/events/1/transactions' ? 'bg-muted/90' : ''
                }`}
              >
                <div className="flex items-center gap-2">
                  <TicketCheck className="w-4 h-4" />
                  <p className="text-sm text-foreground">Transactions</p>
                </div>
              </Link>

              {/* Analytics */}
              <Link 
                href="/events/1/analytics"
                className={`rounded-lg px-3 py-2 hover:bg-muted/90 transition-colors ${
                  pathname === '/events/1/analytics' ? 'bg-muted/90' : ''
                }`}
              >
                <div className="flex items-center gap-2">
                  <ChartArea className="w-4 h-4" />
                  <p className="text-sm text-foreground">Analytics</p>
                </div>
              </Link>

              {/* Team */}
              <Link 
                href="/events/1/team"
                className={`rounded-lg py-2 px-3 hover:bg-muted/90 transition-colors ${
                  pathname === '/events/1/team' ? 'bg-muted/90' : ''
                }`}
              >
                <div className="flex items-center gap-2">
                  <UserPlus className="w-4 h-4" />
                  <p className="text-sm text-foreground">Team</p>
                </div>
              </Link>

              {/* Communication */}
              <Link 
                href="/events/1/communication"
                className={`rounded-lg px-3 py-2 hover:bg-muted/90 transition-colors ${
                  pathname === '/events/1/communication' ? 'bg-muted/90' : ''
                }`}
              >
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <p className="text-sm text-foreground">Communication</p>
                </div>
              </Link>

              {/* Edit Event */}
              <Link 
                href="/events/1/edit"
                className={`rounded-lg px-3 py-2 hover:bg-muted/90 transition-colors ${
                  pathname === '/events/1/edit' ? 'bg-muted/90' : ''
                }`}
              >
                <div className="flex items-center gap-2">
                  <Pencil className="w-4 h-4" />
                  <p className="text-sm text-foreground">Edit Event</p>
                </div>
              </Link>

              {/* Divider */}
              <div className="h-px w-full bg-muted my-4" />
            </div>
          </div>

          {/* Action Buttons at Bottom */}
          <div className="mt-auto m-6">
            <div className="flex flex-col gap-4">
                {/* Divider */}
                <div className="h-px w-full bg-muted" />
                
                <div className="flex items-center gap-2 px-3 hover:opacity-70 transition-opacity cursor-pointer">
                  <Trash className="w-4 h-4 text-destructive" />
                  <p className="text-sm text-destructive">Delete Event</p>
               </div>
            </div>
          </div>

        </div>
    )
}