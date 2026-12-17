import { useMemo, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";
import AssignmentCard from "../components/student/AssignmentCard";
import SubmitConfirmModal from "../components/student/SubmitConfirmModal.jsx";
import FilterBar from "../components/common/FilterBar";
import ProgressBar from "../components/common/ProgressBar";
import Spinner from "../components/common/Spinner";
import EmptyState from "../components/common/EmptyState";
import Button from "../components/common/Button";
import { isOverdue } from "../utils/date";
import {
    BASE_SORT_OPTIONS,
    DEFAULT_FILTERS,
    SORTERS,
    matchesQuery,
} from "../utils/filters";

const STATUS_OPTIONS = [
    { value: "all", label: "All statuses" },
    { value: "pending", label: "Pending" },
    { value: "overdue", label: "Overdue" },
    { value: "submitted", label: "Submitted" },
];

export default function StudentDashboard() {
    const { currentUser } = useAuth();
    const { loading, getStudentAssignments, submissions, submitAssignment } =
        useData();

    const [pendingAssignment, setPendingAssignment] = useState(null);
    const [filters, setFilters] = useState(DEFAULT_FILTERS);

    const assignments = getStudentAssignments(currentUser.id);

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

    const statusOf = (a) =>
        submissionMap[a.id] ? "submitted" : isOverdue(a.dueDate) ? "overdue" : "pending";

    const visible = assignments
        .filter((a) => matchesQuery(a, filters.query))
        .filter((a) => filters.status === "all" || statusOf(a) === filters.status)
        .sort(SORTERS[filters.sort]);

    // Progress is overall, not affected by filters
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

                    <FilterBar
                        filters={filters}
                        onChange={setFilters}
                        statusOptions={STATUS_OPTIONS}
                        sortOptions={BASE_SORT_OPTIONS}
                        shown={visible.length}
                        total={assignments.length}
                    />

                    {visible.length === 0 ? (
                        <EmptyState
                            title="No matching assignments"
                            message="Try a different search or filter."
                            action={
                                <Button variant="secondary" onClick={() => setFilters(DEFAULT_FILTERS)}>
                                    Clear filters
                                </Button>
                            }
                        />
                    ) : (
                        <ul className="grid gap-4 md:grid-cols-2">
                            {visible.map((a) => (
                                <li key={a.id} className="flex">
                                    <AssignmentCard
                                        assignment={a}
                                        submission={submissionMap[a.id]}
                                        onMarkSubmitted={setPendingAssignment}
                                    />
                                </li>
                            ))}
                        </ul>
                    )}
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