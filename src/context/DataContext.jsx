import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
} from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import { useAuth } from "./AuthContext";
import { SEED_ASSIGNMENTS, SEED_SUBMISSIONS } from "../data/seed";
import { STORAGE_KEYS } from "../utils/storage";
import { getAssignedStudents, isAssignedTo, makeId } from "../utils/assignment";

const DataContext = createContext(null);

function storageWorks() {
    try {
        const k = "sas:__test__";
        localStorage.setItem(k, "1");
        localStorage.removeItem(k);
        return true;
    } catch {
        return false;
    }
}

export function DataProvider({ children }) {
    const { users } = useAuth();
    const [assignments, setAssignments] = useLocalStorage(
        STORAGE_KEYS.ASSIGNMENTS,
        SEED_ASSIGNMENTS
    );
    const [submissions, setSubmissions] = useLocalStorage(
        STORAGE_KEYS.SUBMISSIONS,
        SEED_SUBMISSIONS
    );

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [attempt, setAttempt] = useState(0);

    // Fake "API" delay so loading + error states are real
    useEffect(() => {
        setLoading(true);
        setError(null);
        const timer = setTimeout(() => {
            if (!storageWorks()) {
                setError("Cannot access browser storage. Your data may not be saved.");
            }
            setLoading(false);
        }, 500);
        return () => clearTimeout(timer);
    }, [attempt]);

    const retry = useCallback(() => setAttempt((n) => n + 1), []);

    const students = useMemo(
        () => users.filter((u) => u.role === "student"),
        [users]
    );

    /* ---------- Selectors ---------- */

    const getStudentAssignments = useCallback(
        (studentId) =>
            assignments.filter((a) => isAssignedTo(a, studentId)),
        [assignments]
    );

    const getAdminAssignments = useCallback(
        (adminId) => assignments.filter((a) => a.createdBy === adminId),
        [assignments]
    );

    const isSubmitted = useCallback(
        (assignmentId, studentId) =>
            submissions.some(
                (s) => s.assignmentId === assignmentId && s.studentId === studentId
            ),
        [submissions]
    );

    // Per-assignment stats for admin: each student status + completion rate
    const getAssignmentStats = useCallback(
        (assignment) => {
            const rows = getAssignedStudents(assignment, students).map((student) => {
                const sub = submissions.find(
                    (s) =>
                        s.assignmentId === assignment.id && s.studentId === student.id
                );
                return {
                    student,
                    submitted: Boolean(sub),
                    submittedAt: sub?.submittedAt ?? null,
                };
            });
            const submittedCount = rows.filter((r) => r.submitted).length;
            const total = rows.length;
            const percent = total === 0 ? 0 : Math.round((submittedCount / total) * 100);
            return { rows, submittedCount, total, percent };
        },
        [students, submissions]
    );

    /* ---------- Actions ---------- */

    const createAssignment = useCallback(
        (data, adminId) => {
            const newAssignment = {
                ...data,
                id: makeId("as"),
                createdBy: adminId,
                createdAt: new Date().toISOString(),
            };
            setAssignments((prev) => [newAssignment, ...prev]);
            return newAssignment;
        },
        [setAssignments]
    );

    const updateAssignment = useCallback(
        (id, changes) => {
            setAssignments((prev) =>
                prev.map((a) => (a.id === id ? { ...a, ...changes } : a))
            );
        },
        [setAssignments]
    );

    const deleteAssignment = useCallback(
        (id) => {
            setAssignments((prev) => prev.filter((a) => a.id !== id));
            // remove orphan submissions too
            setSubmissions((prev) => prev.filter((s) => s.assignmentId !== id));
        },
        [setAssignments, setSubmissions]
    );

    const submitAssignment = useCallback(
        (assignmentId, studentId) => {
            setSubmissions((prev) => {
                const already = prev.some(
                    (s) => s.assignmentId === assignmentId && s.studentId === studentId
                );
                if (already) return prev; // no double submit
                return [
                    ...prev,
                    { assignmentId, studentId, submittedAt: new Date().toISOString() },
                ];
            });
        },
        [setSubmissions]
    );

    const value = useMemo(
        () => ({
            assignments,
            submissions,
            students,
            loading,
            error,
            retry,
            getStudentAssignments,
            getAdminAssignments,
            isSubmitted,
            getAssignmentStats,
            createAssignment,
            updateAssignment,
            deleteAssignment,
            submitAssignment,
        }),
        [
            assignments,
            submissions,
            students,
            loading,
            error,
            retry,
            getStudentAssignments,
            getAdminAssignments,
            isSubmitted,
            getAssignmentStats,
            createAssignment,
            updateAssignment,
            deleteAssignment,
            submitAssignment,
        ]
    );

    return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
    const ctx = useContext(DataContext);
    if (!ctx) throw new Error("useData must be used inside <DataProvider>");
    return ctx;
}