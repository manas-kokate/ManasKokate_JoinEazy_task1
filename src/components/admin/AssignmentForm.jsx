import { useId, useState } from "react";
import Modal from "../common/Modal";
import Button from "../common/Button";

const FORM_ID = "assignment-form";

function isValidUrl(value) {
    try {
        const u = new URL(value);
        return u.protocol === "http:" || u.protocol === "https:";
    } catch {
        return false;
    }
}

function Field({ label, error, children, htmlFor }) {
    return (
        <div>
            <label htmlFor={htmlFor} className="mb-1 block text-sm font-medium text-slate-700">
                {label}
            </label>
            {children}
            {error && (
                <p className="mt-1 text-sm text-red-600" role="alert">
                    {error}
                </p>
            )}
        </div>
    );
}

const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500";

function FormFields({ assignment, students, onSave }) {
    const uid = useId();
    const [title, setTitle] = useState(assignment?.title ?? "");
    const [description, setDescription] = useState(assignment?.description ?? "");
    const [dueDate, setDueDate] = useState(assignment?.dueDate ?? "");
    const [driveLink, setDriveLink] = useState(assignment?.driveLink ?? "");
    const [assignToAll, setAssignToAll] = useState(
        assignment ? assignment.assignedTo === "all" : true
    );
    const [selected, setSelected] = useState(
        Array.isArray(assignment?.assignedTo) ? assignment.assignedTo : []
    );
    const [errors, setErrors] = useState({});

    const toggleStudent = (id) =>
        setSelected((prev) =>
            prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
        );

    const validate = () => {
        const e = {};
        if (!title.trim()) e.title = "Title is required.";
        if (!description.trim()) e.description = "Description is required.";
        if (!dueDate) e.dueDate = "Due date is required.";
        if (!driveLink.trim()) e.driveLink = "Drive link is required.";
        else if (!isValidUrl(driveLink.trim()))
            e.driveLink = "Enter a valid link starting with http:// or https://";
        if (!assignToAll && selected.length === 0)
            e.students = "Select at least one student.";
        return e;
    };

    const handleSubmit = (ev) => {
        ev.preventDefault();
        const e = validate();
        setErrors(e);
        if (Object.keys(e).length > 0) return;

        onSave({
            title: title.trim(),
            description: description.trim(),
            dueDate,
            driveLink: driveLink.trim(),
            assignedTo: assignToAll ? "all" : selected,
        });
    };

    return (
        <form id={FORM_ID} onSubmit={handleSubmit} noValidate className="space-y-4">
            <Field label="Title" htmlFor={`${uid}-title`} error={errors.title}>
                <input
                    id={`${uid}-title`}
                    className={inputClass}
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    maxLength={100}
                />
            </Field>

            <Field label="Description" htmlFor={`${uid}-desc`} error={errors.description}>
                <textarea
                    id={`${uid}-desc`}
                    rows={3}
                    className={inputClass}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
            </Field>

            <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Due date" htmlFor={`${uid}-due`} error={errors.dueDate}>
                    <input
                        id={`${uid}-due`}
                        type="date"
                        className={inputClass}
                        value={dueDate}
                        onChange={(e) => setDueDate(e.target.value)}
                    />
                </Field>

                <Field label="Drive link" htmlFor={`${uid}-drive`} error={errors.driveLink}>
                    <input
                        id={`${uid}-drive`}
                        type="url"
                        placeholder="https://drive.google.com/..."
                        className={inputClass}
                        value={driveLink}
                        onChange={(e) => setDriveLink(e.target.value)}
                    />
                </Field>
            </div>

            <fieldset>
                <legend className="mb-2 text-sm font-medium text-slate-700">
                    Assign to
                </legend>

                <div className="flex gap-4 text-sm">
                    <label className="flex items-center gap-2">
                        <input
                            type="radio"
                            name={`${uid}-assign`}
                            checked={assignToAll}
                            onChange={() => setAssignToAll(true)}
                        />
                        All students
                    </label>
                    <label className="flex items-center gap-2">
                        <input
                            type="radio"
                            name={`${uid}-assign`}
                            checked={!assignToAll}
                            onChange={() => setAssignToAll(false)}
                        />
                        Selected students
                    </label>
                </div>

                {!assignToAll && (
                    <div className="mt-3 grid gap-2 rounded-lg border border-slate-200 p-3 sm:grid-cols-2">
                        {students.map((s) => (
                            <label key={s.id} className="flex items-center gap-2 text-sm">
                                <input
                                    type="checkbox"
                                    checked={selected.includes(s.id)}
                                    onChange={() => toggleStudent(s.id)}
                                />
                                {s.name}
                            </label>
                        ))}
                    </div>
                )}
                {errors.students && (
                    <p className="mt-1 text-sm text-red-600" role="alert">
                        {errors.students}
                    </p>
                )}
            </fieldset>
        </form>
    );
}

export default function AssignmentForm({ open, assignment, students, onClose, onSave }) {
    return (
        <Modal
            open={open}
            onClose={onClose}
            title={assignment ? "Edit assignment" : "New assignment"}
            footer={
                <>
                    <Button variant="secondary" onClick={onClose}>
                        Cancel
                    </Button>
                    <Button type="submit" form={FORM_ID}>
                        {assignment ? "Save changes" : "Create assignment"}
                    </Button>
                </>
            }
        >
            {open && (
                <FormFields
                    key={assignment?.id ?? "new"}
                    assignment={assignment}
                    students={students}
                    onSave={onSave}
                />
            )}
        </Modal>
    );
}