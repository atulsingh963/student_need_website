"use client";

import Navbar from "@/components/Navbar";
import { Car, Clock, User } from "lucide-react";
import { useRides } from "@/components/hooks/useRides";

export default function RideSharePage() {
    const { rides, loading } = useRides();

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Ride Share</h1>
                        <p className="mt-1 text-sm text-gray-500">Find a ride or offer one.</p>
                    </div>
                    <button className="flex items-center rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-white hover:bg-blue-700 shadow-sm transition-all">
                        <Car className="mr-2 h-4 w-4" />
                        Offer Ride
                    </button>
                </div>

                {loading ? (
                    <div className="flex justify-center py-12">
                        <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-blue-600"></div>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {rides.length === 0 ? (
                            <div className="text-center text-gray-500 py-12">
                                No rides available. Go to Admin to seed data.
                            </div>
                        ) : (
                            rides.map((ride) => (
                                <div
                                    key={ride.id}
                                    className="flex flex-col justify-between rounded-2xl bg-white p-6 shadow-sm border border-gray-100 transition-all hover:shadow-md sm:flex-row sm:items-center"
                                >
                                    <div className="flex-1">
                                        <div className="flex items-center space-x-4">
                                            <div className="flex flex-col items-center">
                                                <div className="h-2 w-2 rounded-full bg-green-500"></div>
                                                <div className="h-8 w-0.5 bg-gray-200"></div>
                                                <div className="h-2 w-2 rounded-full bg-red-500"></div>
                                            </div>
                                            <div className="space-y-4">
                                                <div>
                                                    <p className="text-xs text-gray-500 uppercase tracking-widest">From</p>
                                                    <p className="font-medium text-gray-900">{ride.from}</p>
                                                </div>
                                                <div>
                                                    <p className="text-xs text-gray-500 uppercase tracking-widest">To</p>
                                                    <p className="font-medium text-gray-900">{ride.to}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-4 flex flex-1 items-center justify-between sm:mt-0 sm:justify-end sm:space-x-8">
                                        <div className="flex flex-col space-y-1 text-sm text-gray-600">
                                            <div className="flex items-center">
                                                <Clock className="mr-2 h-4 w-4 text-gray-400" />
                                                {ride.date} • {ride.time}
                                            </div>
                                            <div className="flex items-center">
                                                <User className="mr-2 h-4 w-4 text-gray-400" />
                                                {ride.driver} ({ride.vehicle})
                                            </div>
                                        </div>

                                        <div className="text-right">
                                            <p className="text-xl font-bold text-primary">{ride.price}</p>
                                            <p className="text-xs text-gray-500">{ride.seats} seats left</p>
                                            <button className="mt-2 rounded-full bg-surface-variant px-4 py-1.5 text-xs font-medium text-on-surface-variant hover:bg-gray-200 transition-colors">
                                                Request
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
