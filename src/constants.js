export const POLLING_DELAY = 5000;

export const SHOW = {
  PENDING: 'pending',
  EMPTY: 'empty',
  ASSIGNMENTS: 'assignments',
};

export const LOGIN_STATUS = {
  PENDING: 'pending',
  NOT_LOGGED_IN: 'notLoggedIn',
  IS_LOGGED_IN: 'loggedIn',
};


export const SERVER = {
  AUTH_MISSING: 'auth-missing',
  AUTH_INSUFFICIENT: 'auth-insufficient',
  REQUIRED_USERNAME: 'required-username',
  REQUIRED_TITLE: 'required-title',
  REQUIRED_DUEDATE: 'required-duedate',
  REQUIRED_COURSE: 'required-course',
  REQUIRED_PRIORITY: 'required-priority',
  ASSIGNMENT_MISSING: 'noSuchId',
  USER_ALREADY_EXISTS: 'user-already-exists',
  UNREGISTERED_USERNAME: 'unregistered-username',
};


export const CLIENT = {
  NETWORK_ERROR: 'networkError',
  NO_SESSION: 'noSession',
  NO_ASSIGNMENTS: 'noAssignments',
  REGISTER_SUCCESSFULLY: 'registerSuccessfully',
  UNKNOWN_ACTION: 'unknownAction',
};


export const MESSAGES = {
  [CLIENT.NETWORK_ERROR]: 'Trouble connecting to the network.  Please try again.',
  [CLIENT.NO_SESSION]: 'No login session. Please login again.',
  [CLIENT.NO_ASSIGNMENTS]: 'Please add at least one assignments to view statistics.',
  [CLIENT.REGISTER_SUCCESSFULLY]: 'Registration successful! Please log in.',
  [SERVER.AUTH_MISSING]: 'No login session. Please login again.',
  [SERVER.AUTH_INSUFFICIENT]: 'Your username/password combination does not match any records, please try again.',
  [SERVER.REQUIRED_USERNAME]: 'Username cannot be empty and must contain only letters, numbers, and underscores.',
  [SERVER.REQUIRED_TITLE]: 'The title of the assignment cannot be empty.',
  [SERVER.REQUIRED_DUEDATE]: 'The due date of the assignment cannot be empty.',
  [SERVER.REQUIRED_COURSE]: 'Which course the assignment belongs to cannot be empty.',
  [SERVER.REQUIRED_PRIORITY]: 'The priority of one assignment cannot be empty.',
  [SERVER.USER_ALREADY_EXISTS]: 'This username already exists.',
  [SERVER.UNREGISTERED_USERNAME]: 'This username is not registered. Please register first.',

  default: 'Something went wrong. Please try again',
};


export const ACTIONS = {
  LOG_IN: 'logIn',
  LOG_OUT: 'logOut',
  START_LOADING_USER: 'startLoadingUser',
  START_LOADING_ASSIGNMENTS: 'startLoadingAssignments',
  START_LOADING_STATS: 'startLoadingStats',
  REPLACE_ASSIGNMENTS: 'replaceAssignments',
  REPORT_ERROR: 'reportError',
  UPDATE_ASSIGNMENT: 'updateAssignment',
  DELETE_ASSIGNMENT: 'deleteAssignment',
  ADD_ASSIGNMENT: 'addAssignment',
  TOGGLE_STATS: 'toggleStats',
  TOGGLE_REGISTER: 'toggleRegister',
};


export const CHART_COLORS = {
  PRIMARY: '#4a90e2',
  COMPLETED: '#4caf50',
  PENDING: '#ff9800',
  HIGH: '#f44336',
  MEDIUM: '#ff9800',
  LOW: '#4caf50'
};

