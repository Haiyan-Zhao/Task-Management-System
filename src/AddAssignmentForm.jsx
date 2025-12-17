import { useState } from 'react';
import "./AddAssignmentForm.css";

function AddAssignmentForm({ onAddAssignment }) {

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [course, setCourse] = useState('');
    const [priority, setPriority] = useState('');

    function onSubmit(e) {
        e.preventDefault();
        onAddAssignment({ title, description, dueDate, course, priority });
        setTitle('');
        setDescription('');
        setDueDate('');
        setCourse('');
        setPriority('');
    }


    return (
        <div>
            <h2 className="form-title">Add Your Assignment</h2>
            <p className="notice">Notice: * means required</p>
            <form className="add-form" action="#/add" onSubmit={onSubmit}>
                <div className="form-group">
                    <label htmlFor="title" className="form-label">Assignment Title:</label>
                    <input
                        id="title"
                        className="add-input"
                        value={title}
                        onChange={e => setTitle(e.target.value)}
                        placeholder="Enter assignment title"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="dueDate" className="form-label">Due Date:</label>
                    <input
                        id="dueDate"
                        className="add-input"
                        type="date"
                        value={dueDate}
                        onChange={e => setDueDate(e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="course" className="form-label">Course:</label>
                    <input
                        id="course"
                        className="add-input"
                        value={course}
                        onChange={e => setCourse(e.target.value)}
                        placeholder="Enter course name"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="priority" className="form-label">Priority Level:</label>
                    <select id="priority" className="add-input" value={priority} onChange={e => setPriority(e.target.value)}>
                        <option value="">--Please choose an option--</option>
                        <option value="high">High</option>
                        <option value="medium">Medium</option>
                        <option value="low">Low</option>
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="description" className="form-label-opitonal">Description:</label>
                    <textarea
                        id="description"
                        className="add-input"
                        value={description}
                        onChange={e => setDescription(e.target.value)}
                    />
                </div>


                <button type="submit" className="add-button">Add</button>
            </form>

        </div>

    );
}

export default AddAssignmentForm;
