import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";

export default function StudentDashboard() {
    const { currentUser } = useAuth();
    const { getStudentAssignments, isSubmitted, loading } = useData();

    if (loading) return <p>Loading...</p>;

    const list = getStudentAssignments(currentUser.id);
    return (
        <ul className="list-disc pl-5">
            {list.map((a) => (
                <li key={a.id}>
                    {a.title}: {isSubmitted(a.id, currentUser.id) ? "Submitted" : "Pending"}
                </li>
            ))}
        </ul>
    );
}