"use client";

import Navbar from "@/components/Navbar";
import { Calendar, MapPin, Clock, Loader2 } from "lucide-react";
import { useEvents } from "@/components/hooks/useEvents";

export default function EventsPage() {
    const { events, loading, error } = useEvents();

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex min-h-screen items-center justify-center text-red-600">
                {error}
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50" >
            <Navbar />
            <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                <div className="mb-6 flex items-center justify-between">
                    <h1 className="text-3xl font-bold text-gray-900">Campus Events</h1>
                    <button className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
                        Add Event
                    </button>
                </div>

                {events.length === 0 ? (
                    <div className="text-center py-12">
                        <Calendar className="mx-auto h-12 w-12 text-gray-400" />
                        <h3 className="mt-2 text-sm font-medium text-gray-900">No events</h3>
                        <p className="mt-1 text-sm text-gray-500">Check back later for upcoming events.</p>
                    </div>
                ) : (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {events.map((event) => (
                            <div
                                key={event.id}
                                className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm border border-gray-100 transition-all hover:shadow-md hover:border-primary/20"
                            >
                                <div className="flex-1 p-6">
                                    <div className="mb-2 flex items-center justify-between">
                                        <span className="inline-flex items-center rounded-full bg-secondary-container px-3 py-1 text-xs font-medium text-on-primary-container">
                                            {event.category}
                                        </span>
                                        <span className="text-sm text-gray-500">{event.date}</span>
                                    </div>
                                    <h3 className="mt-2 text-xl font-medium text-gray-900 line-clamp-1">
                                        {event.title}
                                    </h3>
                                    <p className="mt-2 text-sm text-gray-600 line-clamp-3">
                                        {event.description}
                                    </p>
                                    <div className="mt-4 space-y-2">
                                        <div className="flex items-center text-sm text-gray-500">
                                            <Clock className="mr-2 h-4 w-4 text-primary" />
                                            {event.time}
                                        </div>
                                        <div className="flex items-center text-sm text-gray-500">
                                            <MapPin className="mr-2 h-4 w-4 text-primary" />
                                            {event.location}
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-gray-50/50 px-6 py-4 border-t border-gray-100">
                                    <button className="w-full rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-primary hover:bg-primary-container hover:border-primary-container transition-colors shadow-sm">
                                        View Details
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div >
    );
}
