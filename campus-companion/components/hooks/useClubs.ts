"use client";

import { useState, useEffect } from "react";
import { getFromStorage, STORAGE_KEYS } from "@/lib/storage";

export interface Club {
    id: string;
    name: string;
    category: string;
    members: number;
    description: string;
    nextEvent: string;
}

export function useClubs() {
    const [clubs, setClubs] = useState<Club[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchClubs() {
            await new Promise(resolve => setTimeout(resolve, 500));
            const storedClubs = getFromStorage<Club[]>(STORAGE_KEYS.CLUBS, []);
            setClubs(storedClubs);
            setLoading(false);
        }
        fetchClubs();
    }, []);

    return { clubs, loading };
}
