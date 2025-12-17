import "./AssignmentItem.css";

function AssignmentItem({
  assignment,
  isLastAdded,
  onUpdateAssignment,
  onDeleteAssignment,
}) {

  const isCompletedClass = assignment.completed ? "assignment__text--complete" : "";
  const isAddedClass = isLastAdded ? "assignment__text--added" : "";

  const handleUpdate = (e) => {
    const id = e.target.dataset.id;
    onUpdateAssignment(id, {
      ...assignment,
      completed: !assignment.completed
    });
  };

  const handleDelete = (e) => {
    const id = e.target.dataset.id;
    onDeleteAssignment(id);
  };

  return (
    <>
      <label className="assignment__label">
        <input
          className="assignment__input"
          data-id={assignment.id}
          type="checkbox"
          checked={assignment.completed}
          onChange={handleUpdate}
        />
        <span
          data-id={assignment.id}
          className={`assignment__text ${isCompletedClass} ${isAddedClass}`}
        >
          {assignment.title}
        </span>

      </label>

      <div className="assignment__details">
        <span className="detail-name">Course: {assignment.course}</span>
        <span className="detail-name">Priority: {assignment.priority}</span>
        <span className="detail-name">Due: {assignment.dueDate}</span>
        <span className="detail-name">Description: {assignment.description}</span>

        <button
          data-id={assignment.id}
          className="assignment__delete"
          onClick={handleDelete}
        >
          &#10060;
        </button>
      </div>


    </>
  );
}

export default AssignmentItem;
