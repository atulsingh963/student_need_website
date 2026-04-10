"use client";

import Navbar from "@/components/Navbar";
import { Shield, AlertTriangle, CheckCircle, XCircle, Database } from "lucide-react";
import { seedDatabase } from "@/lib/seed";
import { useState } from "react";

export default function AdminPage() {
    const [seeding, setSeeding] = useState(false);

    const handleSeed = async () => {
        if (!confirm("This will add dummy data to your Firestore database. Continue?")) return;
        setSeeding(true);
        try {
            await seedDatabase();
            alert("Database seeded successfully!");
        } catch (error) {
            console.error(error);
            alert("Failed to seed database. Check console for details.");
        } finally {
            setSeeding(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                <div className="mb-8 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        <Shield className="h-8 w-8 text-red-600" />
                        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
                    </div>
                    <button
                        onClick={handleSeed}
                        disabled={seeding}
                        className="flex items-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
                    >
                        <Database className="mr-2 h-4 w-4" />
                        {seeding ? "Seeding..." : "Seed Database"}
                    </button>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    {/* Moderation Queue */}
                    <div className="rounded-lg bg-white p-6 shadow">
                        <h2 className="mb-4 text-xl font-semibold text-gray-900">
                            Content Moderation Queue
                        </h2>
                        <div className="space-y-4">
                            {[1, 2, 3].map((item) => (
                                <div key={item} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                                    <div>
                                        <p className="font-medium text-gray-900">Inappropriate Comment</p>
                                        <p className="text-sm text-gray-500">Reported by 3 users</p>
                                    </div>
                                    <div className="flex space-x-2">
                                        <button className="rounded p-1 text-green-600 hover:bg-green-50">
                                            <CheckCircle className="h-6 w-6" />
                                        </button>
                                        <button className="rounded p-1 text-red-600 hover:bg-red-50">
                                            <XCircle className="h-6 w-6" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* System Status / Analytics */}
                    <div className="rounded-lg bg-white p-6 shadow">
                        <h2 className="mb-4 text-xl font-semibold text-gray-900">
                            System Health
                        </h2>
                        <div className="space-y-4">
                            <div>
                                <div className="flex justify-between text-sm font-medium text-gray-700">
                                    <span>Storage Usage</span>
                                    <span>65%</span>
                                </div>
                                <div className="mt-1 h-2 w-full rounded-full bg-gray-200">
                                    <div className="h-2 w-[65%] rounded-full bg-blue-600"></div>
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between text-sm font-medium text-gray-700">
                                    <span>API Limits</span>
                                    <span>24%</span>
                                </div>
                                <div className="mt-1 h-2 w-full rounded-full bg-gray-200">
                                    <div className="h-2 w-[24%] rounded-full bg-green-600"></div>
                                </div>
                            </div>
                            <div className="mt-4 rounded-md bg-yellow-50 p-4">
                                <div className="flex">
                                    <AlertTriangle className="h-5 w-5 text-yellow-400" />
                                    <div className="ml-3">
                                        <h3 className="text-sm font-medium text-yellow-800">Warning</h3>
                                        <div className="mt-2 text-sm text-yellow-700">
                                            <p>High traffic detected on Events page.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
