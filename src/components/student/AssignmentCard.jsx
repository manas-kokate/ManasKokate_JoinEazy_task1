import Button from "../common/Button";
import StatusBadge from "../common/StatusBadge";
import { formatDate, isOverdue } from "../../utils/date";

export default function AssignmentCard({ assignment, submission, onMarkSubmitted }) {
    const submitted = Boolean(submission);
    const overdue = !submitted && isOverdue(assignment.dueDate);

    const status = submitted ? "submitted" : overdue ? "overdue" : "pending";

    return (
        <article
            className={`flex flex-col rounded-2xl border bg-white p-5 shadow-sm transition hover:shadow-md ${overdue ? "border-red-300 ring-1 ring-red-100" : "border-slate-200"
                }`}
        >
            <div className="flex items-start justify-between gap-3">
                <h3 className="font-semibold text-slate-900">{assignment.title}</h3>
                <StatusBadge status={status} />
            </div>

            <p className="mt-2 flex-1 text-sm text-slate-600">
                {assignment.description}
            </p>

            <dl className="mt-4 space-y-1 text-sm">
                <div className="flex gap-2">
                    <dt className="text-slate-500">Due:</dt>
                    <dd className={overdue ? "font-semibold text-red-700" : "text-slate-800"}>
                        {formatDate(assignment.dueDate)}
                        {overdue && " (overdue)"}
                    </dd>
                </div>
                {submitted && (
                    <div className="flex gap-2">
                        <dt className="text-slate-500">Submitted on:</dt>
                        <dd className="text-slate-800">{formatDate(submission.submittedAt)}</dd>
                    </div>
                )}
            </dl>

            <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                <a
                    href={assignment.driveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                >
                    Open Drive link
                    <span className="sr-only"> (opens in new tab)</span>
                    <span aria-hidden="true">↗</span>
                </a>

                {!submitted && (
                    <Button onClick={() => onMarkSubmitted(assignment)}>
                        Yes, I have submitted
                    </Button>
                )}
            </div>
        </article>
    );
}