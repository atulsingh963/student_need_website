"use client";

import { useState, useEffect } from "react";
import { getFromStorage, STORAGE_KEYS } from "@/lib/storage";

export interface Event {
    id: string;
    title: string;
    date: string;
    time: string;
    location: string;
    category: string;
    description: string;
}

export function useEvents() {
    const [events, setEvents] = useState<Event[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchEvents() {
            try {
                await new Promise(resolve => setTimeout(resolve, 500)); // Simulate delay
                const storedEvents = getFromStorage<Event[]>(STORAGE_KEYS.EVENTS, []);
                setEvents(storedEvents);
            } catch (err) {
                console.error("Error fetching events:", err);
                setError("Failed to load events.");
            } finally {
                setLoading(false);
            }
        }

        fetchEvents();
    }, []);

    return { events, loading, error };
}
