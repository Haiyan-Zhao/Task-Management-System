import {
    LOGIN_STATUS,
    CLIENT,
    ACTIONS,
} from './constants';

export const initialState = {
    error: '',
    username: '',
    loginStatus: LOGIN_STATUS.PENDING,
    assignments: {},
    isAssignmentPending: false,
    lastAddedAssignmentId: '',
    isStatsLoading: false,
    showStats: false,
    isRegistering: false,
};

function reducer(state, action) {
    switch (action.type) {

        case ACTIONS.LOG_IN:
            return {
                ...state,
                error: state.error === CLIENT.REGISTER_SUCCESSFULLY ? state.error : '',
                loginStatus: LOGIN_STATUS.IS_LOGGED_IN,
                username: action.username,
            };

        case ACTIONS.START_LOADING_USER:
            return {
                ...state,
                error: '',
                loginStatus: LOGIN_STATUS.PENDING,
            };

        case ACTIONS.TOGGLE_REGISTER:
            return {
                ...state,
                isRegistering: !state.isRegistering,
                error: state.error === CLIENT.REGISTER_SUCCESSFULLY ? state.error : '', 
            };

        case ACTIONS.START_LOADING_ASSIGNMENTS:
            return {
                ...state,
                error: '',
                isAssignmentPending: true,
            };

        case ACTIONS.START_LOADING_STATS:
            return {
                ...state,
                isStatsLoading: true,
                error: '',
            };

        case ACTIONS.LOG_OUT:
            return {
                ...state,
                loginStatus: LOGIN_STATUS.NOT_LOGGED_IN,
                username: '',
                assignments: {},
                isAssignmentPending: false,
                lastAddedAssignmentId: '',
                showStats: false,
                isRegistering: false,
            };


        case ACTIONS.REPLACE_ASSIGNMENTS:
            return {
                ...state,
                error: '',
                assignments: action.assignments || {},
                isAssignmentPending: false,
                lastAddedAssignmentId: '',
                isStatsLoading: false,
            };

        case ACTIONS.ADD_ASSIGNMENT:
            return {
                ...state,
                error: '',
                assignments: {
                    ...state.assignments,
                    [action.assignment.id]: action.assignment,
                },
                lastAddedAssignmentId: action.assignment.id,
                isAssignmentPending: false,
            };

        case ACTIONS.UPDATE_ASSIGNMENT:
            return {
                ...state,
                assignments: {
                    ...state.assignments,
                    [action.assignment.id]: action.assignment,
                },
                isAssignmentPending: false,
            };

        case ACTIONS.DELETE_ASSIGNMENT:
            const updatedAssignments = { ...state.assignments };
            delete updatedAssignments[action.id];
            return {
                ...state,
                assignments: updatedAssignments,
            };

        case ACTIONS.TOGGLE_STATS:  
            return {
                ...state,
                showStats: !state.showStats,
            };

        case ACTIONS.REPORT_ERROR:
            return {
                ...state,
                error: action.error || 'ERROR',
                isAssignmentPending: false,
                isStatsLoading: false,
            };

        default:
            throw new Error({ error: CLIENT.UNKNOWN_ACTION, detail: action });
    }
}

export default reducer;
