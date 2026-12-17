export const DEFAULT_FILTERS = { query: "", status: "all", sort: "dueAsc" };

export function matchesQuery(assignment, query) {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
        assignment.title.toLowerCase().includes(q) ||
        assignment.description.toLowerCase().includes(q)
    );
}

// dueDate is YYYY-MM-DD, so plain string compare sorts correctly
export const SORTERS = {
    dueAsc: (a, b) => a.dueDate.localeCompare(b.dueDate),
    dueDesc: (a, b) => b.dueDate.localeCompare(a.dueDate),
    titleAsc: (a, b) => a.title.localeCompare(b.title),
};

export const BASE_SORT_OPTIONS = [
    { value: "dueAsc", label: "Due date: soonest" },
    { value: "dueDesc", label: "Due date: latest" },
    { value: "titleAsc", label: "Title: A to Z" },
];