"use client";

import Navbar from "@/components/Navbar";
import { Upload, FileText } from "lucide-react";

export default function NotesPage() {
    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                <div className="mb-6 flex items-center justify-between">
                    <h1 className="text-3xl font-bold text-gray-900">Study Materials</h1>
                    <button className="flex items-center rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700">
                        <Upload className="mr-2 h-4 w-4" />
                        Upload Note
                    </button>
                </div>

                <div className="rounded-lg bg-white p-12 text-center shadow">
                    <FileText className="mx-auto h-12 w-12 text-gray-400" />
                    <h3 className="mt-2 text-sm font-medium text-gray-900">No notes yet</h3>
                    <p className="mt-1 text-sm text-gray-500">
                        Get started by uploading your first study material.
                    </p>
                </div>
            </main>
        </div>
    );
}
