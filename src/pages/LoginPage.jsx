import { useAuth } from "../context/AuthContext";
import ThemeToggle from "../components/common/ThemToggle";

function UserCard({ user, onSelect }) {
    const initials = user.name
        .replace("Prof. ", "")
        .split(" ")
        .map((p) => p[0])
        .join("");

    return (
        <li>
            <button
                type="button"
                onClick={() => onSelect(user.id)}
                className="flex w-full items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 text-left shadow-sm transition hover:border-indigo-400 hover:shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
                <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-700"
                >
                    {initials}
                </span>
                <span className="min-w-0">
                    <span className="block truncate font-medium text-slate-900">
                        {user.name}
                    </span>
                    <span className="block truncate text-sm text-slate-500">
                        {user.email}
                    </span>
                </span>
            </button>
        </li>
    );
}

function UserGroup({ title, users, onSelect }) {
    return (
        <section aria-labelledby={`group-${title}`}>
            <h2
                id={`group-${title}`}
                className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500"
            >
                {title}
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2">
                {users.map((u) => (
                    <UserCard key={u.id} user={u} onSelect={onSelect} />
                ))}
            </ul>
        </section>
    );
}

export default function LoginPage() {
    const { users, login } = useAuth();
    const admins = users.filter((u) => u.role === "admin");
    const students = users.filter((u) => u.role === "student");

    return (
        <main className="min-h-screen bg-slate-50 px-4 py-10">
            <div className="mx-auto max-w-2xl">
                <div className="mb-4 flex justify-end">
                    <ThemeToggle />
                </div>
                <header className="mb-8 text-center">
                    <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                        Student Assignment System
                    </h1>
                    <p className="mt-2 text-slate-600">
                        Demo login. Pick a user to continue. No password needed.
                    </p>
                </header>

                <div className="space-y-8">
                    <UserGroup title="Professors (Admin)" users={admins} onSelect={login} />
                    <UserGroup title="Students" users={students} onSelect={login} />
                </div>
            </div>
        </main>
    );
}