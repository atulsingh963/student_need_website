export const STORAGE_KEYS = {
    EVENTS: 'campus-companion-events',
    MARKETPLACE: 'campus-companion-marketplace',
    CLUBS: 'campus-companion-clubs',
    RIDES: 'campus-companion-rides',
    USERS: 'campus-companion-users',
    CURRENT_USER: 'campus-companion-current-user',
};

export function getFromStorage<T>(key: string, defaultValue: T): T {
    if (typeof window === 'undefined') return defaultValue;
    try {
        const stored = localStorage.getItem(key);
        return stored ? JSON.parse(stored) : defaultValue;
    } catch (e) {
        console.error(`Error reading ${key} from storage`, e);
        return defaultValue;
    }
}

export function saveToStorage<T>(key: string, data: T): void {
    if (typeof window === 'undefined') return;
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch (e) {
        console.error(`Error saving ${key} to storage`, e);
    }
}
