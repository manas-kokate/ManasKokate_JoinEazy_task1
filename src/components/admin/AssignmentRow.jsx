import { useId, useState } from "react";
import { useData } from "../../context/DataContext";
import Button from "../common/Button";
import ProgressBar from "../common/ProgressBar";
import StudentStatusList from "./StudentStatusList";
import { formatDate, isOverdue } from "../../utils/date";

export default function AssignmentRow({ assignment, onEdit, onDelete }) {
    const { getAssignmentStats } = useData();
    const [expanded, setExpanded] = useState(false);
    const panelId = useId();

    const stats = getAssignmentStats(assignment);
    const overdue = isOverdue(assignment.dueDate);
    const audience =
        assignment.assignedTo === "all"
            ? "All students"
            : `${assignment.assignedTo.length} selected student${assignment.assignedTo.length === 1 ? "" : "s"
            }`;

    return (
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                    <h3 className="font-semibold text-slate-900">{assignment.title}</h3>
                    <p className="mt-1 text-sm text-slate-600">{assignment.description}</p>
                </div>

                <div className="flex shrink-0 gap-2">
                    <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => onEdit(assignment)}
                        aria-label={`Edit ${assignment.title}`}
                    >
                        Edit
                    </Button>
                    <Button
                        variant="danger"
                        size="sm"
                        onClick={() => onDelete(assignment)}
                        aria-label={`Delete ${assignment.title}`}
                    >
                        Delete
                    </Button>
                </div>
            </div>

            <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm">
                <div className="flex gap-2">
                    <dt className="text-slate-500">Due:</dt>
                    <dd className={overdue ? "font-semibold text-red-700" : "text-slate-800"}>
                        {formatDate(assignment.dueDate)}
                        {overdue && " (overdue)"}
                    </dd>
                </div>
                <div className="flex gap-2">
                    <dt className="text-slate-500">Assigned to:</dt>
                    <dd className="text-slate-800">{audience}</dd>
                </div>
                <div className="flex gap-2">
                    <dt className="text-slate-500">Drive:</dt>
                    <dd>
                        <a
                            href={assignment.driveLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-indigo-600 underline hover:text-indigo-800"
                        >
                            Open link
                            <span className="sr-only"> (opens in new tab)</span>
                        </a>
                    </dd>
                </div>
            </dl>

            {/* Class completion */}
            <div className="mt-5">
                <ProgressBar
                    value={stats.submittedCount}
                    max={stats.total}
                    label={`${stats.submittedCount} of ${stats.total} submitted`}
                />
            </div>

            {/* Per-student statuses */}
            <div className="mt-4">
                <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    onClick={() => setExpanded((v) => !v)}
                    className="inline-flex items-center gap-1 rounded text-sm font-medium text-indigo-600 hover:text-indigo-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                    <span
                        aria-hidden="true"
                        className={`inline-block transition-transform ${expanded ? "rotate-90" : ""
                            }`}
                    >
                        ▶
                    </span>
                    {expanded ? "Hide student status" : "Show student status"}
                </button>

                <div id={panelId} hidden={!expanded} className="mt-3">
                    {expanded && <StudentStatusList rows={stats.rows} />}
                </div>
            </div>
        </article>
    );
}