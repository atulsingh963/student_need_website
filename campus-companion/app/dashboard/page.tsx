"use client";

import { useAuth } from "@/components/hooks/useAuth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import { Loader2, Calendar, BookOpen, ShoppingBag, Bell } from "lucide-react";
import Link from "next/link";

export default function Dashboard() {
    const { user, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && !user) {
            router.push("/login");
        }
    }, [user, loading, router]);

    if (loading || !user) {
        return (
            <div className="flex h-screen items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                <div className="mb-8">
                    <h1 className="text-2xl font-bold text-gray-900">
                        Welcome back, {user.displayName?.split(" ")[0] || "Student"}!
                    </h1>
                    <p className="mt-1 text-sm text-gray-500">
                        Here&apos;s what&apos;s happening on campus today.
                    </p>
                </div>

                {/* Quick Actions Grid */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <DashboardCard
                        href="/events"
                        icon={<Calendar className="h-6 w-6 text-white" />}
                        title="Upcoming Events"
                        bgColor="bg-blue-500"
                    />
                    <DashboardCard
                        href="/notes"
                        icon={<BookOpen className="h-6 w-6 text-white" />}
                        title="Study Notes"
                        bgColor="bg-green-500"
                    />
                    <DashboardCard
                        href="/marketplace"
                        icon={<ShoppingBag className="h-6 w-6 text-white" />}
                        title="Marketplace"
                        bgColor="bg-purple-500"
                    />
                    <DashboardCard
                        href="/notifications"
                        icon={<Bell className="h-6 w-6 text-white" />}
                        title="Notifications"
                        bgColor="bg-orange-500"
                    />
                </div>

                {/* Recent Activity/Feed Placeholder */}
                <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
                    <div className="rounded-lg bg-white p-6 shadow">
                        <h2 className="mb-4 text-lg font-medium text-gray-900">
                            Recent Announcements
                        </h2>
                        <div className="space-y-4">
                            <div className="border-l-4 border-blue-500 bg-blue-50 p-4">
                                <p className="text-sm font-medium text-blue-900">
                                    Mid-seem exams schedule released
                                </p>
                                <p className="text-xs text-blue-700">2 hours ago</p>
                            </div>
                            <div className="border-l-4 border-green-500 bg-green-50 p-4">
                                <p className="text-sm font-medium text-green-900">
                                    Coding Club hackathon registration open
                                </p>
                                <p className="text-xs text-green-700">Yesterday</p>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-lg bg-white p-6 shadow">
                        <h2 className="mb-4 text-lg font-medium text-gray-900">
                            My Schedule
                        </h2>
                        <div className="flex h-48 items-center justify-center rounded border-2 border-dashed border-gray-200">
                            <p className="text-gray-500">No classes scheduled for today</p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

function DashboardCard({
    href,
    icon,
    title,
    bgColor,
}: {
    href: string;
    icon: React.ReactNode;
    title: string;
    bgColor: string;
}) {
    // Map bg-colors to border/text colors for a cohesive look
    const borderColor = bgColor.replace('bg-', 'border-').replace('500', '200');
    // const textColor = bgColor.replace('bg-', 'text-').replace('500', '700'); // Keep if needed later

    return (
        <Link
            href={href}
            className={`group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm border ${borderColor} transition-all hover:scale-[1.02] hover:shadow-md`}
        >
            <div className={`h-24 ${bgColor} flex items-center justify-center`}>
                <div className="rounded-full bg-white/20 p-3 backdrop-blur-sm">
                    {icon}
                </div>
            </div>
            <div className="p-4">
                <h3 className="text-lg font-medium text-gray-800 group-hover:text-primary transition-colors">{title}</h3>
                <p className="text-sm text-gray-500 mt-1">View details</p>
            </div>
        </Link>
    );
}
