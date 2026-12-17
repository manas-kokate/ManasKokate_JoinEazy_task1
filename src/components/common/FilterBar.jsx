import { useId } from "react";

const controlClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500";

export default function FilterBar({
    filters,
    onChange,
    statusOptions,
    sortOptions,
    shown,
    total,
}) {
    const uid = useId();
    const set = (key) => (e) => onChange({ ...filters, [key]: e.target.value });

    return (
        <section aria-label="Search and filter" className="space-y-2">
            <div className="grid gap-2 sm:grid-cols-[1fr_auto_auto]">
                <div>
                    <label htmlFor={`${uid}-q`} className="sr-only">
                        Search assignments
                    </label>
                    <input
                        id={`${uid}-q`}
                        type="search"
                        placeholder="Search title or description..."
                        value={filters.query}
                        onChange={set("query")}
                        className={controlClass}
                    />
                </div>

                <div>
                    <label htmlFor={`${uid}-status`} className="sr-only">
                        Filter by status
                    </label>
                    <select
                        id={`${uid}-status`}
                        value={filters.status}
                        onChange={set("status")}
                        className={controlClass}
                    >
                        {statusOptions.map((o) => (
                            <option key={o.value} value={o.value}>
                                {o.label}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label htmlFor={`${uid}-sort`} className="sr-only">
                        Sort by
                    </label>
                    <select
                        id={`${uid}-sort`}
                        value={filters.sort}
                        onChange={set("sort")}
                        className={controlClass}
                    >
                        {sortOptions.map((o) => (
                            <option key={o.value} value={o.value}>
                                {o.label}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <p aria-live="polite" className="text-xs text-slate-500">
                Showing {shown} of {total}
            </p>
        </section>
    );
}