"use client";

import Navbar from "@/components/Navbar";
import { Briefcase, Building, MapPin, Calendar } from "lucide-react";

const JOBS = [
    {
        id: 1,
        role: "Software Engineer Intern",
        company: "Google",
        location: "Bangalore",
        type: "Internship",
        deadline: "Mar 01, 2024",
        stipend: "₹1,00,000/mo",
        logo: "G",
        color: "bg-blue-600",
    },
    {
        id: 2,
        role: "Frontend Developer",
        company: "Zomato",
        location: "Gurgaon",
        type: "Full-Time",
        deadline: "Feb 28, 2024",
        stipend: "₹18 LPA",
        logo: "Z",
        color: "bg-red-600",
    },
    {
        id: 3,
        role: "Data Analyst Intern",
        company: "Microsoft",
        location: "Hyderabad",
        type: "Internship",
        deadline: "Mar 10, 2024",
        stipend: "₹80,000/mo",
        logo: "M",
        color: "bg-blue-500",
    },
];

export default function PlacementPage() {
    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Placement & Internship Hub</h1>
                    <p className="mt-2 text-gray-500">Launch your career with top opportunities.</p>
                </div>

                <div className="grid gap-6">
                    {JOBS.map((job) => (
                        <div
                            key={job.id}
                            className="flex flex-col rounded-lg bg-white p-6 shadow-sm transition-shadow hover:shadow-md sm:flex-row sm:items-center sm:justify-between"
                        >
                            <div className="flex items-start space-x-4 sm:items-center">
                                <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${job.color} text-xl font-bold text-white`}>
                                    {job.logo}
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold text-gray-900">{job.role}</h3>
                                    <div className="mt-1 flex flex-wrap gap-2 text-sm text-gray-500 sm:gap-4">
                                        <span className="flex items-center">
                                            <Building className="mr-1.5 h-4 w-4" />
                                            {job.company}
                                        </span>
                                        <span className="flex items-center">
                                            <MapPin className="mr-1.5 h-4 w-4" />
                                            {job.location}
                                        </span>
                                        <span className="flex items-center">
                                            <Briefcase className="mr-1.5 h-4 w-4" />
                                            {job.type}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-4 flex flex-col items-start gap-3 sm:mt-0 sm:items-end">
                                <div className="text-right">
                                    <p className="font-bold text-green-600">{job.stipend}</p>
                                    <p className="flex items-center text-xs text-gray-500">
                                        <Calendar className="mr-1 h-3 w-3" />
                                        Apply by {job.deadline}
                                    </p>
                                </div>
                                <button className="w-full rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 sm:w-auto">
                                    Apply Now
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}
