import { randomUUID as uuid } from 'crypto';

function makeAssignmentList() {

    const assignmentList = {};
    const assignments = {};

    assignmentList.contains = function contains(id) {
        return !!assignments[id];
    };

    assignmentList.getAssignments = function getAssignments() {
        return assignments;
    };

    assignmentList.addAssignment = function addAssignment({ title, description, dueDate, course, priority }) {
        const id = uuid();
        assignments[id] = {
            id,
            title,
            description,
            dueDate,
            course,
            completed: false,
            priority,
        };
        return id;
    };

    assignmentList.getAssignment = function getAssignment(id) {
        return assignments[id];
    };

    assignmentList.updateAssignment = function updateAssignment(id, assignment) {
        const now = new Date().toISOString();
        assignments[id] = {
            ...assignments[id],
            title: assignment.title || assignments[id].title,
            description: assignment.description || assignments[id].description,
            dueDate: assignment.dueDate || assignments[id].dueDate,
            course: assignment.course || assignments[id].course,
            priority: assignment.priority || assignments[id].priority,
            completed: assignment.completed ?? assignments[id].completed,
        };
    };


    assignmentList.deleteAssignment = function deleteAssignment(id) {
        delete assignments[id];
    };

    return assignmentList;
};

export default {
    makeAssignmentList,
};
