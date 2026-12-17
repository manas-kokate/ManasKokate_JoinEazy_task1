// assignedTo is either "all" or an array of student ids
export function isAssignedTo(assignment, studentId) {
    return (
        assignment.assignedTo === "all" ||
        (Array.isArray(assignment.assignedTo) &&
            assignment.assignedTo.includes(studentId))
    );
}

export function getAssignedStudents(assignment, students) {
    return students.filter((s) => isAssignedTo(assignment, s.id));
}

export function makeId(prefix = "id") {
    const rand =
        typeof crypto !== "undefined" && crypto.randomUUID
            ? crypto.randomUUID().slice(0, 8)
            : Math.random().toString(36).slice(2, 10);
    return `${prefix}_${rand}`;
}