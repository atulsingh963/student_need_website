"use client";

import Navbar from "@/components/Navbar";
import { Users, Calendar, ArrowRight } from "lucide-react";
import { useClubs } from "@/components/hooks/useClubs";

export default function ClubsPage() {
    const { clubs, loading } = useClubs();

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-bold text-gray-900">Student Clubs & Societies</h1>
                    <p className="mt-2 text-gray-500">Find your tribe and pursue your passions.</p>
                </div>

                {loading ? (
                    <div className="flex justify-center py-12">
                        <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-blue-600"></div>
                    </div>
                ) : (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
                        {clubs.length === 0 ? (
                            <div className="col-span-2 text-center text-gray-500">
                                No clubs found. Go to Admin to seed data.
                            </div>
                        ) : (
                            clubs.map((club) => (
                                <div
                                    key={club.id}
                                    className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm border border-gray-100 transition-all hover:scale-[1.01] hover:border-primary/20"
                                >
                                    <div className="p-6">
                                        <div className="flex items-center justify-between">
                                            <h3 className="text-xl font-medium text-gray-900">{club.name}</h3>
                                            <span className={`rounded-full px-3 py-1 text-xs font-medium ${club.category === 'Technical' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'
                                                }`}>
                                                {club.category}
                                            </span>
                                        </div>
                                        <p className="mt-3 text-base text-gray-600 line-clamp-2">{club.description}</p>

                                        <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-4">
                                            <div className="flex space-x-4 text-sm text-gray-500">
                                                <div className="flex items-center">
                                                    <Users className="mr-1.5 h-4 w-4 text-primary" />
                                                    {club.members} Members
                                                </div>
                                                <div className="flex items-center">
                                                    <Calendar className="mr-1.5 h-4 w-4 text-primary" />
                                                    {club.nextEvent}
                                                </div>
                                            </div>
                                            <button className="flex items-center text-sm font-medium text-primary hover:text-blue-700 hover:bg-primary-container/20 px-3 py-1.5 rounded-full transition-colors">
                                                Join Now <ArrowRight className="ml-1 h-4 w-4" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                )}
            </main>
        </div>
    );
}
