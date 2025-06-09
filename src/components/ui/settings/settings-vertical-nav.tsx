/* Renders the left navigation bar used in the settings pane */

'use client'

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { User, Settings, CreditCard, Bell, Shield, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { createClient } from "@/utils/supabase/client";

interface VerticalNavProps {
    className?: string;
}

export default function VerticalNav({ className }: VerticalNavProps) {
    const pathname = usePathname();
    const router = useRouter();
    const supabase = createClient();

    // Sign out function
    async function signOut() {
      const { error } = await supabase.auth.signOut();
      if (error) {
        console.error('Error signing out:', error);
      } else {
        // Redirect to home page after successful logout
        router.push('/');
      }
    }

    return (
        <div className={cn("flex flex-col h-full bg-muted/40 border-r border-border", className)}>

          <div className="my-6 mx-4">
            <p className="text-xs text-muted-foreground px-3">Settings</p>

            <div className="flex flex-col gap-2 mt-3">
              <Link 
                href="/settings/profile"
                className={`rounded-lg px-3 py-2 hover:bg-muted/90 transition-colors ${
                  pathname === '/settings/profile' ? 'bg-muted/90' : ''
                }`}
              >
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  <p className="text-sm text-foreground">Profile</p>
                </div>
              </Link>
              <Link 
                href="/settings/account"
                className={`rounded-lg px-3 py-2 hover:bg-muted/90 transition-colors ${
                  pathname === '/settings/account' ? 'bg-muted/90' : ''
                }`}
              >
                <div className="flex items-center gap-2">
                  <Settings className="w-4 h-4" />
                  <p className="text-sm text-foreground">Account</p>
                </div>
              </Link>
              <Link 
                href="/settings/payments"
                className={`rounded-lg py-2 px-3 hover:bg-muted/90 transition-colors ${
                  pathname === '/settings/payments' ? 'bg-muted/90' : ''
                }`}
              >
                <div className="flex items-center gap-2">
                  <CreditCard className="w-4 h-4" />
                  <p className="text-sm text-foreground">Payments</p>
                </div>
              </Link>
              <Link 
                href="/settings/notifications"
                className={`rounded-lg px-3 py-2 hover:bg-muted/90 transition-colors ${
                  pathname === '/settings/notifications' ? 'bg-muted/90' : ''
                }`}
              >
                <div className="flex items-center gap-2">
                  <Bell className="w-4 h-4" />
                  <p className="text-sm text-foreground">Notifications</p>
                </div>
              </Link>
              <Link 
                href="/settings/privacy"
                className={`rounded-lg px-3 py-2 hover:bg-muted/90 transition-colors ${
                  pathname === '/settings/privacy' ? 'bg-muted/90' : ''
                }`}
              >
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  <p className="text-sm text-foreground">Privacy</p>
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
                
                {/* Log out button */}
                <div className="flex items-center gap-2 px-3 hover:opacity-70 transition-opacity cursor-pointer" onClick={signOut}>
                  <LogOut className="w-4 h-4" />
                  <p className="text-sm text-foreground">Log out</p>
               </div>
            </div>
          </div>
        </div>
    )
}