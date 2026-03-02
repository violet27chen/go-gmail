import { useState } from 'react';

export function useLocalStorage(key, initialValue) {
    const [storedValue, setStoredValue] = useState(() => {
        if (typeof window === "undefined") return initialValue;
        try {
            const item = window.localStorage.getItem(key);
            if (item === null) return initialValue;

            // Try to parse it as JSON
            try {
                return JSON.parse(item);
            } catch (e) {
                // If it fails to parse (like a raw string from old version), just return the raw string
                return item;
            }
        } catch (error) {
            console.warn(`Error reading localStorage key "${key}":`, error);
            return initialValue;
        }
    });

    const setValue = (value) => {
        try {
            const valueToStore = value instanceof Function ? value(storedValue) : value;
            setStoredValue(valueToStore);
            if (typeof window !== "undefined") {
                // If the value is a string, store it raw to maintain cross-compatibility with the legacy old version.
                // If it's an object or array, stringify it.
                if (typeof valueToStore === 'string') {
                    window.localStorage.setItem(key, valueToStore);
                } else {
                    window.localStorage.setItem(key, JSON.stringify(valueToStore));
                }
            }
        } catch (error) {
            console.warn(`Error setting localStorage key "${key}":`, error);
        }
    };

    return [storedValue, setValue];
}
