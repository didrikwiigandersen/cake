/* Renders the left navigation bar used in the settings pane */
import Link from "next/link";
import { User, Settings, CreditCard, Bell, Shield } from "lucide-react";

export default function VerticalNav() {
    return (
        <div className="absolute flex flex-col h-full w-xs bg-muted/40 border-r border-border">

          <div className="m-6">
            <p className="text-sm text-muted-foreground font-semibold">Settings</p>

            <div className="flex flex-col gap-4 mt-6">
              <Link href="/settings/profile">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  <p className="text-sm text-foreground">Profile</p>
                </div>
              </Link>
              <Link href="/settings/account">
                <div className="flex items-center gap-2">
                  <Settings className="w-4 h-4" />
                  <p className="text-sm text-foreground">Account</p>
                </div>
              </Link>
              <Link href="/settings/payments">
                <div className="flex items-center gap-2">
                  <CreditCard className="w-4 h-4" />
                  <p className="text-sm text-foreground">Payments</p>
                </div>
              </Link>
              <Link href="/settings/notifications">
                <div className="flex items-center gap-2">
                  <Bell className="w-4 h-4" />
                  <p className="text-sm text-foreground">Notifications</p>
                </div>
              </Link>
              <Link href="/settings/privacy">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  <p className="text-sm text-foreground">Privacy</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
    )
}