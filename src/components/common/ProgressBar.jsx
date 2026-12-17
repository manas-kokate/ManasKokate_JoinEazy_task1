export default function ProgressBar({ value, max = 100, label, showText = true }) {
    const percent = max === 0 ? 0 : Math.min(100, Math.round((value / max) * 100));

    const color =
        percent === 100
            ? "bg-emerald-500"
            : percent >= 50
                ? "bg-indigo-500"
                : "bg-amber-500";

    return (
        <div>
            {(label || showText) && (
                <div className="mb-1 flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-700">{label}</span>
                    {showText && <span className="text-slate-500">{percent}%</span>}
                </div>
            )}
            <div
                role="progressbar"
                aria-valuenow={percent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={label || "Progress"}
                className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200"
            >
                <div
                    className={`h-full rounded-full transition-all duration-500 ${color}`}
                    style={{ width: `${percent}%` }}
                />
            </div>
        </div>
    );
}