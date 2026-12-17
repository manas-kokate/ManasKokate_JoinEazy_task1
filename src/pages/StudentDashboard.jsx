import { useAuth } from "../context/AuthContext";

export default function StudentDashboard() {
    const { currentUser } = useAuth();
    return (
        <h1 className="text-2xl font-bold text-slate-900">
            Welcome, {currentUser.name}
        </h1>
    );
}