import StatusBadge from "../common/StatusBadge";
import { formatDate } from "../../utils/date";

export default function StudentStatusList({ rows }) {
    if (rows.length === 0) {
        return (
            <p className="text-sm text-slate-500">
                No students are assigned to this assignment.
            </p>
        );
    }

    return (
        <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200">
            {rows.map(({ student, submitted, submittedAt }) => (
                <li
                    key={student.id}
                    className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                >
                    <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-slate-900">
                            {student.name}
                        </p>
                        <p className="truncate text-xs text-slate-500">{student.email}</p>
                    </div>

                    <div className="flex items-center gap-3">
                        {submitted && (
                            <span className="text-xs text-slate-500">
                                {formatDate(submittedAt)}
                            </span>
                        )}
                        <StatusBadge
                            status={submitted ? "submitted" : "pending"}
                            label={submitted ? "Submitted" : "Not submitted"}
                        />
                    </div>
                </li>
            ))}
        </ul>
    );
}