// Dates are relative to "today" so overdue / upcoming always show nicely.
const DAY = 24 * 60 * 60 * 1000;
const dateFromNow = (offsetDays) =>
    new Date(Date.now() + offsetDays * DAY).toISOString().slice(0, 10);

export const SEED_USERS = [
    { id: "a1", name: "Prof. Meera Kulkarni", email: "meera@college.edu", role: "admin" },
    { id: "a2", name: "Prof. Rohan Deshmukh", email: "rohan@college.edu", role: "admin" },
    { id: "s1", name: "Aarav Sharma", email: "aarav@college.edu", role: "student" },
    { id: "s2", name: "Isha Patil", email: "isha@college.edu", role: "student" },
    { id: "s3", name: "Kabir Joshi", email: "kabir@college.edu", role: "student" },
    { id: "s4", name: "Sneha Nair", email: "sneha@college.edu", role: "student" },
    { id: "s5", name: "Vihaan Rao", email: "vihaan@college.edu", role: "student" },
];

export const SEED_ASSIGNMENTS = [
    {
        id: "as1",
        title: "Data Structures: Linked List Report",
        description: "Write a report comparing singly and doubly linked lists with code samples.",
        dueDate: dateFromNow(-2), // overdue
        driveLink: "https://drive.google.com/drive/folders/linked-list",
        createdBy: "a1",
        assignedTo: "all",
        createdAt: new Date().toISOString(),
    },
    {
        id: "as2",
        title: "DBMS: ER Diagram",
        description: "Design an ER diagram for a library management system.",
        dueDate: dateFromNow(3),
        driveLink: "https://drive.google.com/drive/folders/er-diagram",
        createdBy: "a1",
        assignedTo: "all",
        createdAt: new Date().toISOString(),
    },
    {
        id: "as3",
        title: "OS: Process Scheduling Essay",
        description: "Explain Round Robin and Priority scheduling with examples.",
        dueDate: dateFromNow(7),
        driveLink: "https://drive.google.com/drive/folders/os-essay",
        createdBy: "a1",
        assignedTo: ["s1", "s2", "s3"],
        createdAt: new Date().toISOString(),
    },
    {
        id: "as4",
        title: "Networks: Subnetting Worksheet",
        description: "Solve the 10 subnetting problems in the attached worksheet.",
        dueDate: dateFromNow(5),
        driveLink: "https://drive.google.com/drive/folders/subnetting",
        createdBy: "a2",
        assignedTo: "all",
        createdAt: new Date().toISOString(),
    },
    {
        id: "as5",
        title: "AI: Search Algorithms Notebook",
        description: "Implement BFS, DFS and A* in a Jupyter notebook.",
        dueDate: dateFromNow(10),
        driveLink: "https://drive.google.com/drive/folders/ai-search",
        createdBy: "a2",
        assignedTo: ["s1", "s4", "s5"],
        createdAt: new Date().toISOString(),
    },
];

export const SEED_SUBMISSIONS = [
    { assignmentId: "as1", studentId: "s1", submittedAt: new Date(Date.now() - 3 * DAY).toISOString() },
    { assignmentId: "as1", studentId: "s2", submittedAt: new Date(Date.now() - 2.5 * DAY).toISOString() },
    { assignmentId: "as2", studentId: "s1", submittedAt: new Date(Date.now() - 1 * DAY).toISOString() },
    { assignmentId: "as4", studentId: "s3", submittedAt: new Date(Date.now() - 1 * DAY).toISOString() },
];