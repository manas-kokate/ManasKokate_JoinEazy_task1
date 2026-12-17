export function formatDate(iso) {
    if (!iso) return "-";
    // Parse YYYY-MM-DD as local date (avoid timezone shift)
    const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
    return new Date(y, m - 1, d).toLocaleDateString(undefined, {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
}

export function isOverdue(dueDateIso) {
    if (!dueDateIso) return false;
    const [y, m, d] = dueDateIso.slice(0, 10).split("-").map(Number);
    const dueEnd = new Date(y, m - 1, d, 23, 59, 59);
    return dueEnd < new Date();
}

export function daysUntil(dueDateIso) {
    const [y, m, d] = dueDateIso.slice(0, 10).split("-").map(Number);
    const due = new Date(y, m - 1, d);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return Math.round((due - today) / (24 * 60 * 60 * 1000));
}