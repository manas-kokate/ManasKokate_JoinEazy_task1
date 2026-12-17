import { useMemo, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";
import AssignmentCard from "../components/student/AssignmentCard";
import SubmitConfirmModal from "../components/student/SubmitConfirmModal.jsx";
import ProgressBar from "../components/common/ProgressBar";
import Spinner from "../components/common/Spinner";
import EmptyState from "../components/common/EmptyState";

export default function StudentDashboard() {
    const { currentUser } = useAuth();
    const { loading, getStudentAssignments, submissions, submitAssignment } =
        useData();

    // assignment waiting for final confirmation (null = dialog closed)
    const [pendingAssignment, setPendingAssignment] = useState(null);

    const assignments = getStudentAssignments(currentUser.id);

    // Map: assignmentId -> this student's submission
    const submissionMap = useMemo(() => {
        const map = {};
        submissions
            .filter((s) => s.studentId === currentUser.id)
            .forEach((s) => {
                map[s.assignmentId] = s;
            });
        return map;
    }, [submissions, currentUser.id]);

    if (loading) return <Spinner label="Loading your assignments..." />;

    const submittedCount = assignments.filter((a) => submissionMap[a.id]).length;

    const handleConfirm = () => {
        submitAssignment(pendingAssignment.id, currentUser.id);
        setPendingAssignment(null);
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-slate-900">My Assignments</h1>
                <p className="text-sm text-slate-500">
                    Hi {currentUser.name.split(" ")[0]}, here is what is assigned to you.
                </p>
            </div>

            {assignments.length === 0 ? (
                <EmptyState
                    title="No assignments yet"
                    message="Your professor has not assigned anything to you."
                />
            ) : (
                <>
                    <section
                        aria-label="Overall progress"
                        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                    >
                        <ProgressBar
                            value={submittedCount}
                            max={assignments.length}
                            label={`${submittedCount} of ${assignments.length} submitted`}
                        />
                    </section>

                    <ul className="grid gap-4 md:grid-cols-2">
                        {assignments.map((a) => (
                            <li key={a.id} className="flex">
                                <div className="flex w-full">
                                    <AssignmentCard
                                        assignment={a}
                                        submission={submissionMap[a.id]}
                                        onMarkSubmitted={setPendingAssignment}
                                    />
                                </div>
                            </li>
                        ))}
                    </ul>
                </>
            )}

            <SubmitConfirmModal
                assignment={pendingAssignment}
                onCancel={() => setPendingAssignment(null)}
                onConfirm={handleConfirm}
            />
        </div>
    );
}