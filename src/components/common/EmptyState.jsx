export default function EmptyState({ title, message, action }) {
    return (
        <div className="rounded-2xl border-2 border-dashed border-slate-300 px-6 py-12 text-center">
            <p className="text-3xl" aria-hidden="true">
                📭
            </p>
            <h3 className="mt-2 text-lg font-semibold text-slate-800">{title}</h3>
            {message && <p className="mt-1 text-sm text-slate-500">{message}</p>}
            {action && <div className="mt-4">{action}</div>}
        </div>
    );
}