const PREFIX = "sas:";

export const STORAGE_KEYS = {
    USERS: "users",
    ASSIGNMENTS: "assignments",
    SUBMISSIONS: "submissions",
    SESSION: "session",
    THEME: "theme",
};

export function loadFromStorage(key, fallback) {
    try {
        const raw = localStorage.getItem(PREFIX + key);
        return raw === null ? fallback : JSON.parse(raw);
    } catch {
        return fallback;
    }
}

export function saveToStorage(key, value) {
    try {
        localStorage.setItem(PREFIX + key, JSON.stringify(value));
        return true;
    } catch {
        return false;
    }
}

export function removeFromStorage(key) {
    try {
        localStorage.removeItem(PREFIX + key);
    } catch {

    }
}