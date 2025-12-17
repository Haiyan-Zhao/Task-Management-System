export function sortAssignments(assignments) {
    return Object.values(assignments).sort((a, b) =>
        new Date(a.dueDate) - new Date(b.dueDate)
    );
}