import express from 'express';
import cookieParser from 'cookie-parser';
import assignments from './assignments.js';
import sessions from './sessions.js';
import users from './users.js';

const app = express();
const PORT = process.env.PORT || 3000;


app.use(cookieParser());
app.use(express.static('./dist'));
app.use(express.json());


app.get('/api/session', (req, res) => {
    const sid = req.cookies.sid;
    const username = sid ? sessions.getSessionUser(sid) : '';
    if (!sid || !users.isValid(username)) {
        res.status(401).json({ error: 'auth-missing' });
        return;
    }
    res.json({ username });
});


app.post('/api/session', (req, res) => {
    const { username } = req.body;

    if (!users.isRegistered(username)) {
        res.status(400).json({ error: 'unregistered-username' });
        return;
    }

    if (!users.isPermitted(username)) {
        res.status(403).json({ error: 'auth-insufficient' });
        return;
    }

    const sid = sessions.addSession(username);
    const existingUserData = users.getUserData(username);

    if (!existingUserData) {
        users.addUserData(username, assignments.makeAssignmentList());
    }

    res.cookie('sid', sid);
    res.json(users.getUserData(username).getAssignments());
});

app.delete('/api/session', (req, res) => {
    const sid = req.cookies.sid;
    const username = sid ? sessions.getSessionUser(sid) : '';

    if (sid) {
        res.clearCookie('sid');
    }

    if (username) {
        sessions.deleteSession(sid);
    }

    res.json({ username });
});


app.post('/api/register', (req, res) => {
    const { username } = req.body;
    if (!users.isValid(username)) {
        res.status(400).json({ error: 'required-username' });
        return;
    }

    if (!users.isPermitted(username)) {
        res.status(403).json({ error: 'auth-insufficient' });
        return;
    }

    if (users.isRegistered(username)) {
        res.status(409).json({ error: 'user-already-exists' });
        return;
    }
    users.addUserData(username, assignments.makeAssignmentList());
    res.json({ username });
});


app.get('/api/assignments', (req, res) => {
    const sid = req.cookies.sid;
    const username = sid ? sessions.getSessionUser(sid) : '';
    if (!sid || !users.isValid(username)) {
        res.status(401).json({ error: 'auth-missing' });
        return;
    }
    res.json(users.getUserData(username).getAssignments());
});

app.post('/api/assignments', (req, res) => {
    const sid = req.cookies.sid;
    const username = sid ? sessions.getSessionUser(sid) : '';
    if (!sid || !users.isValid(username)) {
        res.status(401).json({ error: 'auth-missing' });
        return;
    }
    const { title, description, dueDate, course, priority } = req.body;
    if (!title) {
        res.status(400).json({ error: 'required-title' });
        return;
    }
    if (!dueDate) {
        res.status(400).json({ error: 'required-duedate' });
        return;
    }
    if (!course) {
        res.status(400).json({ error: 'required-course' });
        return;
    }
    if (!priority) {
        res.status(400).json({ error: 'required-priority' });
        return;
    }
    const assignmentList = users.getUserData(username);
    const id = assignmentList.addAssignment({ title, description, dueDate, course, priority });
    res.json(assignmentList.getAssignment(id));
});

app.get('/api/assignments/:id', (req, res) => {
    const sid = req.cookies.sid;
    const username = sid ? sessions.getSessionUser(sid) : '';
    if (!sid || !users.isValid(username)) {
        res.status(401).json({ error: 'auth-missing' });
        return;
    }
    const assignmentList = users.getUserData(username);
    const { id } = req.params;
    if (!assignmentList.contains(id)) {
        res.status(404).json({ error: `noSuchId`, message: `No assignment with id ${id}` });
        return;
    }
    res.json(assignmentList.getAssignment(id));
});

app.put('/api/assignments/:id', (req, res) => {
    const sid = req.cookies.sid;
    const username = sid ? sessions.getSessionUser(sid) : '';
    if (!sid || !users.isValid(username)) {
        res.status(401).json({ error: 'auth-missing' });
        return;
    }
    const assignmentList = users.getUserData(username);
    const { id } = req.params;
    const { title, description, dueDate, course, priority, completed } = req.body;

    if (!title) {
        res.status(400).json({ error: 'required-title' });
        return;
    }
    if (!dueDate) {
        res.status(400).json({ error: 'required-duedate' });
        return;
    }
    if (!course) {
        res.status(400).json({ error: 'required-course' });
        return;
    }
    if (!priority) {
        res.status(400).json({ error: 'required-priority' });
        return;
    }

    if (!assignmentList.contains(id)) {
        res.status(404).json({ error: `noSuchId`, message: `No assignment with id ${id}` });
        return;
    }
    assignmentList.updateAssignment(id, { title, description, dueDate, course, priority, completed });
    res.json(assignmentList.getAssignment(id));
});

app.patch('/api/assignments/:id', (req, res) => {
    const sid = req.cookies.sid;
    const username = sid ? sessions.getSessionUser(sid) : '';
    if (!sid || !users.isValid(username)) {
        res.status(401).json({ error: 'auth-missing' });
        return;
    }
    const { id } = req.params;
    const { title, description, dueDate, course, priority, completed } = req.body;
    const assignmentList = users.getUserData(username);
    if (!assignmentList.contains(id)) {
        res.status(404).json({ error: `noSuchId`, message: `No assignment with id ${id}` });
        return;
    }
    assignmentList.updateAssignment(id, { title, description, dueDate, course, priority, completed });
    res.json(assignmentList.getAssignment(id));
});

app.delete('/api/assignments/:id', (req, res) => {
    const sid = req.cookies.sid;
    const username = sid ? sessions.getSessionUser(sid) : '';
    if (!sid || !users.isValid(username)) {
        res.status(401).json({ error: 'auth-missing' });
        return;
    }
    const { id } = req.params;
    const assignmentList = users.getUserData(username);
    const exists = assignmentList.contains(id);
    if (exists) {
        assignmentList.deleteAssignment(id);
    }
    res.json({ message: exists ? `assignment ${id} deleted` : `assignment ${id} did not exist` });
});

app.listen(PORT, () => console.log(`http://localhost:${PORT}`));