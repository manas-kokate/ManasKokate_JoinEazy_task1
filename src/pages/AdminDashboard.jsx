import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";
import AssignmentForm from "../components/admin/AssignmentForm";
import AssignmentRow from "../components/admin/AssignmentRow";
import FilterBar from "../components/common/FilterBar";
import Modal from "../components/common/Modal";
import Button from "../components/common/Button";
import Spinner from "../components/common/Spinner";
import EmptyState from "../components/common/EmptyState";
import { isOverdue } from "../utils/date";
import {
    BASE_SORT_OPTIONS,
    DEFAULT_FILTERS,
    SORTERS,
    matchesQuery,
} from "../utils/filters";

const STATUS_OPTIONS = [
    { value: "all", label: "All statuses" },
    { value: "active", label: "In progress" },
    { value: "overdue", label: "Overdue (incomplete)" },
    { value: "completed", label: "Completed (100%)" },
];

const SORT_OPTIONS = [
    ...BASE_SORT_OPTIONS,
    { value: "progressAsc", label: "Completion: lowest first" },
    { value: "progressDesc", label: "Completion: highest first" },
];

export default function AdminDashboard() {
    const { currentUser } = useAuth();
    const {
        loading,
        students,
        getAdminAssignments,
        getAssignmentStats,
        createAssignment,
        updateAssignment,
        deleteAssignment,
    } = useData();

    const [formOpen, setFormOpen] = useState(false);
    const [editing, setEditing] = useState(null);
    const [toDelete, setToDelete] = useState(null);
    const [filters, setFilters] = useState(DEFAULT_FILTERS);

    if (loading) return <Spinner label="Loading assignments..." />;

    const assignments = getAdminAssignments(currentUser.id);

    const statusOf = (a, stats) =>
        stats.total > 0 && stats.submittedCount === stats.total
            ? "completed"
            : isOverdue(a.dueDate)
                ? "overdue"
                : "active";

    const visible = assignments
        .map((a) => ({ a, stats: getAssignmentStats(a) }))
        .filter(({ a }) => matchesQuery(a, filters.query))
        .filter(
            ({ a, stats }) => filters.status === "all" || statusOf(a, stats) === filters.status
        )
        .sort((x, y) => {
            if (filters.sort === "progressAsc") return x.stats.percent - y.stats.percent;
            if (filters.sort === "progressDesc") return y.stats.percent - x.stats.percent;
            return SORTERS[filters.sort](x.a, y.a);
        });

    const openCreate = () => {
        setEditing(null);
        setFormOpen(true);
    };

    const openEdit = (assignment) => {
        setEditing(assignment);
        setFormOpen(true);
    };

    const closeForm = () => setFormOpen(false);

    const handleSave = (data) => {
        if (editing) updateAssignment(editing.id, data);
        else createAssignment(data, currentUser.id);
        closeForm();
    };

    const handleDelete = () => {
        deleteAssignment(toDelete.id);
        setToDelete(null);
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">My Assignments</h1>
                    <p className="text-sm text-slate-500">
                        Create and manage assignments for your students.
                    </p>
                </div>
                <Button onClick={openCreate}>+ New assignment</Button>
            </div>

            {assignments.length === 0 ? (
                <EmptyState
                    title="No assignments created"
                    message="Create your first assignment to get started."
                    action={<Button onClick={openCreate}>+ New assignment</Button>}
                />
            ) : (
                <>
                    <FilterBar
                        filters={filters}
                        onChange={setFilters}
                        statusOptions={STATUS_OPTIONS}
                        sortOptions={SORT_OPTIONS}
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
                        <ul className="space-y-4">
                            {visible.map(({ a }) => (
                                <li key={a.id}>
                                    <AssignmentRow
                                        assignment={a}
                                        onEdit={openEdit}
                                        onDelete={setToDelete}
                                    />
                                </li>
                            ))}
                        </ul>
                    )}
                </>
            )}

            <AssignmentForm
                open={formOpen}
                assignment={editing}
                students={students}
                onClose={closeForm}
                onSave={handleSave}
            />

            <Modal
                open={Boolean(toDelete)}
                onClose={() => setToDelete(null)}
                title="Delete assignment?"
                footer={
                    <>
                        <Button variant="secondary" onClick={() => setToDelete(null)}>
                            Cancel
                        </Button>
                        <Button variant="danger" onClick={handleDelete}>
                            Delete
                        </Button>
                    </>
                }
            >
                <p>
                    <strong className="text-slate-900">{toDelete?.title}</strong> and all
                    its submissions will be removed. This cannot be undone.
                </p>
            </Modal>
        </div>
    );
}