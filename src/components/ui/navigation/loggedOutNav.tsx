/* Displayed when user is logged out */
// Made by Didrik

'use client';

import { Button } from "@/components/ui/button";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';

const navLinks = [
    { name: 'Explore', label: 'Explore', href: '/explore' }
];

export default function LoggedOutNav() {
    const pathname = usePathname();
    return (
        <nav className="w-full border-b bg-white" aria-label="Navigation bar">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                {/* Left: Logo */}
                <Link 
                    href="/"
                    className="text-3xl font-semibold text-zinc-900"
                    aria-label="Cake home page">
                        Cake
                </Link>

                {/* Right: Nav links and button */}
                <div className="flex items-center gap-12" role="navigation">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={clsx(
                                "px-3 py-1.5 text-sm text-zinc-900 transition-all duration-200 ease-in-out rounded-md",
                                pathname === link.href 
                                    ? "bg-muted/50" 
                                    : "hover:bg-muted/90"
                            )}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <Button asChild className="h-8 px-4 text-sm">
                        <Link 
                        key="Login"
                        href="/login"
                        >Login</Link>
                    </Button>
                </div>
            </div>
        </nav>
    )
}