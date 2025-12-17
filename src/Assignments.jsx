import Loading from './Loading';
import AssignmentItem from './AssignmentItem';
import { sortAssignments } from './assignmentSorting';
import { SHOW } from './constants';
import "./Assignments.css";


function Assignments({
    assignments,
    isAssignmentPending,
    lastAddedAssignmentId,
    onUpdateAssignment,
    onDeleteAssignment,
}) {

    let show;
    if (isAssignmentPending) {
        show = SHOW.PENDING;
    } else if (!Object.keys(assignments).length) {
        show = SHOW.EMPTY;
    } else {
        show = SHOW.ASSIGNMENTS;
    }

    const sortedAssignments = sortAssignments(assignments);

    return (
        <div className="assignments">
            <h2 className="assignments-title">Assignment List</h2>
            {show === SHOW.PENDING && <Loading>Loading Assignments...</Loading>}
            {show === SHOW.EMPTY && <p>No Assignments yet, add one!</p>}
            {show === SHOW.ASSIGNMENTS && (
                <div className="assignments-list">
                    {sortedAssignments.map(assignment => (
                        <AssignmentItem
                            key={assignment.id}
                            assignment={assignment}
                            isLastAdded={assignment.id === lastAddedAssignmentId}
                            onUpdateAssignment={onUpdateAssignment}
                            onDeleteAssignment={onDeleteAssignment}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

export default Assignments;
