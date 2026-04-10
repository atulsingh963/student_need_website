"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/components/hooks/useAuth";
import {
    Menu,
    X,
    LogOut,
} from "lucide-react";

export default function Navbar() {
    const { user, signOut } = useAuth();
    const router = useRouter();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navLinks = [
        { name: "Dashboard", href: "/dashboard" },
        { name: "Events", href: "/events" },
        { name: "Marketplace", href: "/marketplace" },
        { name: "Clubs", href: "/clubs" },
        { name: "Rides", href: "/rides" },
    ];

    const handleSignOut = async () => {
        await signOut();
        router.push("/login"); // Optional: redirect to login after sign out
    };

    return (
        <nav className="sticky top-0 z-50 bg-surface/90 backdrop-blur-md border-b border-gray-100/50 supports-[backdrop-filter]:bg-surface/60">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                    <div className="flex items-center">
                        <Link href="/" className="flex-shrink-0 flex items-center gap-2">
                            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-xl">
                                C
                            </div>
                            <span className="text-xl font-medium text-gray-800 tracking-tight">Campus<span className="text-primary">Companion</span></span>
                        </Link>
                        <div className="hidden md:block">
                            <div className="ml-10 flex items-baseline space-x-2">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.name}
                                        href={link.href}
                                        className="rounded-full px-4 py-2 text-sm font-medium text-gray-600 hover:bg-secondary-container hover:text-blue-900 transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="hidden md:block">
                        <div className="ml-4 flex items-center md:ml-6">
                            {user ? (
                                <div className="relative ml-3 group">
                                    <button
                                        type="button"
                                        className="relative flex max-w-xs items-center rounded-full bg-surface text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                                    >
                                        <Image className="h-9 w-9 rounded-full border border-gray-200 p-0.5" src={user.photoURL || ''} alt="" width={36} height={36} />
                                    </button>

                                    {/* Dropdown */}
                                    {isMenuOpen && (
                                        <div className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-2xl bg-white py-2 shadow-xl ring-1 ring-black ring-opacity-5 focus:outline-none animate-in fade-in zoom-in-95 duration-200">
                                            <div className="px-4 py-3 border-b border-gray-100">
                                                <p className="text-sm font-medium text-gray-900 truncate">{user.displayName}</p>
                                                <p className="text-xs text-gray-500 truncate">{user.email}</p>
                                            </div>
                                            <Link href="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-secondary-container">Your Profile</Link>
                                            <button
                                                onClick={handleSignOut}
                                                className="block w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50"
                                            >
                                                Sign out
                                            </button>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <Link
                                    href="/login"
                                    className="rounded-full bg-primary px-6 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 hover:shadow-md transition-all pt-2.5"
                                >
                                    Sign In
                                </Link>
                            )}
                        </div>
                    </div>

                    {/* Mobile menu button */}
                    <div className="-mr-2 flex md:hidden">
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-500 focus:outline-none"
                        >
                            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {isMenuOpen && (
                <div className="md:hidden border-t border-gray-100 bg-white">
                    <div className="space-y-1 px-2 pb-3 pt-2 sm:px-3">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="block rounded-full px-3 py-2 text-base font-medium text-gray-700 hover:bg-secondary-container hover:text-blue-900"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>
                    {user && (
                        <div className="border-t border-gray-200 pb-3 pt-4">
                            <div className="flex items-center px-5">
                                <div className="flex-shrink-0">
                                    <Image className="h-10 w-10 rounded-full" src={user.photoURL || ''} alt="" width={40} height={40} />
                                </div>
                                <div className="ml-3">
                                    <div className="text-base font-medium leading-none text-gray-800">{user.displayName}</div>
                                    <div className="text-sm font-medium leading-none text-gray-500">{user.email}</div>
                                </div>
                                <button
                                    onClick={handleSignOut}
                                    className="ml-auto flex-shrink-0 rounded-full bg-white p-1 text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                                >
                                    <LogOut className="h-6 w-6" />
                                </button>
                            </div>
                        </div>
                    )}
                    {!user && (
                        <div className="border-t border-gray-200 pb-3 pt-4 px-5">
                            <Link
                                href="/login"
                                className="block w-full text-center rounded-full bg-primary px-6 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700"
                            >
                                Sign In
                            </Link>
                        </div>
                    )}
                </div>
            )}
        </nav>
    );
}
