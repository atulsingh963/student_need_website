"use client";

import { useState, useEffect } from "react";
import { getFromStorage, STORAGE_KEYS } from "@/lib/storage";

export interface Ride {
    id: string;
    from: string;
    to: string;
    date: string;
    time: string;
    driver: string;
    seats: number;
    price: string;
    vehicle: string;
}

export function useRides() {
    const [rides, setRides] = useState<Ride[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchRides() {
            await new Promise(resolve => setTimeout(resolve, 500));
            const storedRides = getFromStorage<Ride[]>(STORAGE_KEYS.RIDES, []);
            setRides(storedRides);
            setLoading(false);
        }
        fetchRides();
    }, []);

    return { rides, loading };
}
