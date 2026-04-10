"use client";

import { WifiOff } from "lucide-react";

export default function OfflinePage() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4 text-center">
            <WifiOff className="h-16 w-16 text-gray-400" />
            <h1 className="mt-4 text-2xl font-bold text-gray-900">You are offline</h1>
            <p className="mt-2 text-gray-500">
                Please check your internet connection and try again.
            </p>
            <button
                onClick={() => window.location.reload()}
                className="mt-6 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
                Retry
            </button>
        </div>
    );
}
