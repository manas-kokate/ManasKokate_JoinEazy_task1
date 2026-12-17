const STYLES = {
    submitted: "bg-emerald-100 text-emerald-800",
    pending: "bg-amber-100 text-amber-800",
    overdue: "bg-red-100 text-red-800",
};

const LABELS = {
    submitted: "Submitted",
    pending: "Not submitted",
    overdue: "Overdue",
};

export default function StatusBadge({ status, label }) {
    return (
        <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${STYLES[status] ?? STYLES.pending
                }`}
        >
            {label ?? LABELS[status] ?? status}
        </span>
    );
}