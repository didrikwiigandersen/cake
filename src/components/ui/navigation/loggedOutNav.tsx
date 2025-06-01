/* Displayed when user is logged out */
// Made by Didrik

import { Button } from "@/components/ui/button";
import Link from 'next/link';

export default function LoggedOutNav() {
    return (
        <nav className="w-full border-b bg-white" aria-label="Navigation bar">
            <div className="container mx-auto flex h-12 items-center justify-between px-4">
                {/* Left: Logo */}
                <Link 
                    href="/"
                    className="text-3xl font-semibold text-zinc-900"
                    aria-label="Cake home page">
                        Cake
                </Link>

                {/* Right: Nav links and button */}
                <div className="flex items-center gap-12" role="navigation">
                    <Link href="/explore" className="text-sm text-zinc-900 hover:underline">Explore</Link>
                    <Button asChild className="h-8 px-4 text-sm">
                        <Link href="/login">Login</Link>
                    </Button>
                </div>
            </div>
        </nav>
    )
}