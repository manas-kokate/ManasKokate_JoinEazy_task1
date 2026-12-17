import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";
import AssignmentForm from "../components/admin/AssignmentForm";
import AssignmentRow from "../components/admin/AssignmentRow";
import Modal from "../components/common/Modal";
import Button from "../components/common/Button";
import Spinner from "../components/common/Spinner";
import EmptyState from "../components/common/EmptyState";

export default function AdminDashboard() {
    const { currentUser } = useAuth();
    const {
        loading,
        students,
        getAdminAssignments,
        createAssignment,
        updateAssignment,
        deleteAssignment,
    } = useData();

    const [formOpen, setFormOpen] = useState(false);
    const [editing, setEditing] = useState(null); // assignment or null (= create)
    const [toDelete, setToDelete] = useState(null);

    if (loading) return <Spinner label="Loading assignments..." />;

    const assignments = getAdminAssignments(currentUser.id);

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
                <ul className="space-y-4">
                    {assignments.map((a) => (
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