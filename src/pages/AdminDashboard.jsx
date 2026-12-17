import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";

export default function AdminDashboard() {
    const { currentUser } = useAuth();
    const { getAdminAssignments, getAssignmentStats, loading } = useData();

    if (loading) return <p>Loading...</p>;

    return (
        <ul className="list-disc pl-5">
            {getAdminAssignments(currentUser.id).map((a) => {
                const s = getAssignmentStats(a);
                return (
                    <li key={a.id}>
                        {a.title}: {s.submittedCount}/{s.total} ({s.percent}%)
                    </li>
                );
            })}
        </ul>
    );
}