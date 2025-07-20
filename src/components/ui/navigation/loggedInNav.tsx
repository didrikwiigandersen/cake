/* Displayed when user is logged in */
// Made by Didrik

'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import clsx from 'clsx';
import { Bell, Search } from 'lucide-react';
import { SearchPopup } from '../search/search-popup';
import { NavbarUser } from '@/lib/types';

const navLinks = [
    { name: 'Explore', label: 'Explore', href: '/explore' },
    { name: 'Events', label: 'Events', href: '/events/active' },
    { name: 'Tickets', label: 'Tickets', href: '/tickets' },
];

interface LoggedINNavProps {
    user: NavbarUser | null;
}

export default function LoggedINNav({ user }: LoggedINNavProps) {
    const pathname = usePathname();
    const [searchOpen, setSearchOpen] = useState(false);
    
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
                    {navLinks.map((link) => {
                        // Extract base path from href (e.g., '/events/active' -> '/events')
                        const basePath = '/' + link.href.split('/')[1];
                        const isActive = pathname.startsWith(basePath);
                        
                        return (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={clsx(
                                    "px-3 py-2 text-sm text-zinc-900 transition-all duration-200 ease-in-out rounded-md",
                                    isActive 
                                        ? "bg-muted/50" 
                                        : "hover:bg-muted/90"
                                )}
                            >
                                {link.label}
                            </Link>
                        );
                    })}

                    {/* Search */}
                    <button 
                        onClick={() => setSearchOpen(true)}
                        className="px-3 py-2 text-sm text-zinc-900 transition-all duration-200 ease-in-out rounded-md cursor-pointer"
                        aria-label="Search"
                    >
                        <Search className="w-4 h-4" />
                    </button>

                    {/* Notifications */}
                    <Link 
                    href="/notifications" 
                    className="px-3 py-2 text-sm text-zinc-900 transition-all duration-200 ease-in-out rounded-md">
                        <Bell className="w-4 h-4" />
                    </Link>

                    {/* Profile Section with Image and Name */}
                    <Link 
                        href="/settings/profile" 
                        className={clsx(
                            "px-3 py-2 text-sm text-zinc-900 transition-all duration-200 ease-in-out rounded-md",
                            pathname === "/settings/profile" 
                                ? "bg-muted/50" 
                                : "hover:bg-muted/90"
                        )}
                    >
                        <div className="flex items-center gap-2">
                            {/* Profile Image */}
                            <div className="w-6 h-6 rounded-full overflow-hidden flex-shrink-0 bg-white border border-gray-200">
                                {user?.profile_img ? (
                                    <Image 
                                        src={user.profile_img} 
                                        alt="Profile picture" 
                                        width={24} 
                                        height={24} 
                                        className="w-full h-full object-cover" 
                                    />
                                ) : (
                                    <div className="w-full h-full bg-white" />
                                )}
                            </div>
                            {/* Profile Name */}
                            <span className="text-sm text-zinc-900">
                                {user?.name || 'User'}
                            </span>
                        </div>
                    </Link>
                </div>
            </div>
            
            {/* Search Popup */}
            <SearchPopup open={searchOpen} onOpenChange={setSearchOpen} />
        </nav>
    )
}