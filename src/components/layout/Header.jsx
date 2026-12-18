import { useId } from "react";
import { useAuth } from "../../context/AuthContext";
import Button from "../common/Button";
import ThemeToggle from "../common/ThemToggle.jsx";

export default function Header() {
    const { users, currentUser, login, logout } = useAuth();
    const selectId = useId();

    const isAdmin = currentUser.role === "admin";

    return (
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
            <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
                {/* Brand + role */}
                <div className="flex items-center gap-3">
                    <span
                        aria-hidden="true"
                        className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-lg text-white"
                    >
                        📚
                    </span>
                    <div className="leading-tight">
                        <p className="font-semibold text-slate-900">JoinEazy Assignment Hub</p>
                        <p className="text-xs text-slate-500">{currentUser.name}</p>
                    </div>
                    <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${isAdmin
                            ? "bg-purple-100 text-purple-800"
                            : "bg-sky-100 text-sky-800"
                            }`}
                    >
                        {isAdmin ? "Admin" : "Student"}
                    </span>
                </div>

                {/* Switcher + logout */}
                <div className="flex items-center gap-2">
                    <ThemeToggle />
                    <label htmlFor={selectId} className="sr-only">
                        Switch user
                    </label>
                    <select
                        id={selectId}
                        value={currentUser.id}
                        onChange={(e) => login(e.target.value)}
                        className="max-w-[10rem] rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm text-slate-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 sm:max-w-none"
                    >
                        <optgroup label="Professors">
                            {users
                                .filter((u) => u.role === "admin")
                                .map((u) => (
                                    <option key={u.id} value={u.id}>
                                        {u.name}
                                    </option>
                                ))}
                        </optgroup>
                        <optgroup label="Students">
                            {users
                                .filter((u) => u.role === "student")
                                .map((u) => (
                                    <option key={u.id} value={u.id}>
                                        {u.name}
                                    </option>
                                ))}
                        </optgroup>
                    </select>
                    <Button variant="secondary" size="sm" onClick={logout}>
                        Logout
                    </Button>
                </div>
            </div>
        </header>
    );
}