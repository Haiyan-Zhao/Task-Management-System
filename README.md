# Final Project -- Classwork Tracking System


## Overview
This project demonstrates a React-based single-page application (SPA) integrated with an Express.js backend server. The app serves as a simplified classwork tracking system, allowing users to track, update, and organize their course assignments with real-time updates and statistics.


## Key Features

1. **User Authentication** 

    Simple username-based authentication system:
    - Login and registration functionality
    - Session management with secure cookie-based tokens

2. **Assignment Management**

    Create new assignments with course, title, due date, priority, and description:
    - Mark assignments as complete/incomplete
    - Delete assignments
    - Real-time updates through automatic polling
    - Sort assignments by due date

3. **Statistics View**

    - Toggle between assignments list and statistics view
    - View completion rates and other assignment metrics

4. **Loading states**
    Provide visual feedback during:

    - Initial user authentication
    - Assignment list loading
    - Statistics loading


## Installation

1. Clone the repository

2. Install dependencies:
   
   `npm install`

3. Build the application:
 
   `npm run build`

4. Start the server:

   `npm start`

    The application will be available at http://localhost:3000.


## Usage

1. **Login/Register:**

    - Enter a username to log in: If the username does not exist, an error message will be displayed.

    - Click "Need to Register?" to create a new account: Only usernames that meet certain rules can be successfully registered. If the name does not follow the rules, an error message will be displayed (indicating whether it's an invalid name or a banned name). Otherwise, the user will be redirected to the login page with a success message indicating that the registration was successful.

    Note: Usernames "dog", "fish", and "bird" are restricted and will be denied access.

    - In the register interface, users can choose to return to the login interface by clicking "Back to Login".

2. **Managing Assignments:**

    - Click "Add Assignment" to create a new assignment: Fill in the required fields (course, title, due date, priority) to create a new assignment, where the description is optional, and the others are mandatory. If any required field is left empty, clicking the "Add" button will trigger an error. If all fields are correctly filled, clicking the "Add" button will successfully create a new assignment in the assignment list. The assignments in the list will be automatically sorted by the due date.

    - Use checkboxes to mark assignments as complete.

    - Click the delete button (✖) to remove an assignment.


3. **Statistics View:**

    - Click "Toggle Statistics" button to view assignment statistics: The statistics module will display the total number of assignments, the completion rate of assignments, the categorization of assignments by course, and the categorization of assignments by priority, providing a more intuitive overview of the user's overall learning progress.

    - Click "Close Statistics" button to return to the assignment list.

4. **Loading indicator:**

    Loading indicators show when operations are in progress (Set the network to 3G):
    - when the user logs in, "Loading user..." will appear;

    - when the user clicks the refresh button, "Loading assignments..." will appear;

    - when the user clicks the "Toggle Statistics" button, "Loading statistics..." will appear.

5. **Other Features:**

    - Automatic polling keeps assignments up-to-date

    - "Refresh" button manually updates the assignment list

    - Error messages appear at the top of the screen when issues occur

    - After the user successfully logs in, if the session ID is manually deleted, clicking the "Refresh" button, the "Toggle Statistics" button, or the "Add" button to update assignments will redirect the user to the login page and display an error.

    - There is a logout button in the top left corner, allowing the user to log out directly.


## Technical Details

  - Frontend: React (Vite)
  - Backend: Express.js
  - State Management: React's useReducer
  - Authentication: Cookie-based session management
  - Real-time Updates: Polling mechanism
  - Data Visualization: Recharts (Granted by the Instructor)


## Error Handling

  - Invalid or forbidden usernames will trigger different error messages
  - Network errors are displayed to the user
  - Session timeouts trigger automatic logout
  - Input validation on both client and server side
  - The "Toggle Statistics" button can only be clicked when there is more than one assignment. Otherwise, an error message will appear.


## Security Features

  - XSS protection through React's built-in sanitization
  - Input sanitization on the server
  - Session-based authentication
  - Authorization checks on all protected endpoints


## Known Limitations

  - Back button navigation is not supported
  - Page refresh will reset the application state
  - No password authentication (by design)


