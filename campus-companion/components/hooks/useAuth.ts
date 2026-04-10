"use client";
import { useState, useEffect } from 'react';
import { STORAGE_KEYS, getFromStorage, saveToStorage } from '@/lib/storage';

export interface User {
    uid: string;
    email: string | null;
    displayName: string | null;
    photoURL: string | null;
}

export function useAuth() {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate initial load check
        const storedUser = getFromStorage<User | null>(STORAGE_KEYS.CURRENT_USER, null);
        // eslint-disable-next-line
        setUser(storedUser); // Initial load check: sync state
        setLoading(false);
    }, []);

    const signInWithGoogle = async () => {
        setLoading(true);
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 800));

        const mockUser: User = {
            uid: 'mock-user-123',
            email: 'student@example.com',
            displayName: 'Test Student',
            photoURL: 'https://ui-avatars.com/api/?name=Test+Student&background=random'
        };

        saveToStorage(STORAGE_KEYS.CURRENT_USER, mockUser);
        setUser(mockUser);
        setLoading(false);
        return mockUser;
    };

    const signOut = async () => {
        setLoading(true);
        await new Promise(resolve => setTimeout(resolve, 500));
        saveToStorage(STORAGE_KEYS.CURRENT_USER, null);
        setUser(null);
        setLoading(false);
    };

    return { user, loading, signInWithGoogle, signOut };
}
