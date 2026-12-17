import { createContext, useCallback, useContext, useMemo } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import { SEED_USERS } from "../data/seed";
import { STORAGE_KEYS } from "../utils/storage";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [users] = useLocalStorage(STORAGE_KEYS.USERS, SEED_USERS);
    const [sessionUserId, setSessionUserId] = useLocalStorage(
        STORAGE_KEYS.SESSION,
        null
    );

    const currentUser = useMemo(
        () => users.find((u) => u.id === sessionUserId) ?? null,
        [users, sessionUserId]
    );

    const login = useCallback((userId) => setSessionUserId(userId), [setSessionUserId]);
    const logout = useCallback(() => setSessionUserId(null), [setSessionUserId]);

    const value = useMemo(
        () => ({ users, currentUser, login, logout }),
        [users, currentUser, login, logout]
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
    return ctx;
}