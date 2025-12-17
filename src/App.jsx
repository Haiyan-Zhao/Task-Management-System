import { useEffect, useReducer, useCallback, useRef } from 'react';

import './App.css';
import reducer, { initialState } from './reducer';
import {
  LOGIN_STATUS,
  CLIENT,
  SERVER,
  ACTIONS,
  POLLING_DELAY,
} from './constants';

import {
  fetchSession,
  fetchLogin,
  fetchLogout,
  fetchAssignments,
  fetchUpdateAssignment,
  fetchDeleteAssignment,
  fetchAddAssignment,
  fetchRegister,
} from './services';

import LoginForm from './LoginForm';
import Assignments from './Assignments';
import Loading from './Loading';
import Controls from './Controls';
import Status from './Status';
import AddAssignmentForm from './AddAssignmentForm';
import Statistics from './Statistics';
import RegisterForm from './RegisterForm';

function App() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const pollingRef = useRef();

  function onLogin(username) {
    dispatch({ type: ACTIONS.START_LOADING_USER });
    fetchLogin(username)
      .then(() => {
        dispatch({ type: ACTIONS.LOG_IN, username });
        return fetchAssignments();
      })
      .then(assignments => {
        dispatch({ type: ACTIONS.REPLACE_ASSIGNMENTS, assignments });
      })
      .catch(err => {
        dispatch({ type: ACTIONS.REPORT_ERROR, error: err?.error });
        dispatch({ type: ACTIONS.LOG_OUT });
      });
  }


  function onRegister(username) {
    fetchRegister(username)
      .then(() => {
        dispatch({ type: ACTIONS.REPORT_ERROR, error: CLIENT.REGISTER_SUCCESSFULLY });
        dispatch({ type: ACTIONS.TOGGLE_REGISTER });
      })
      .catch(err => {
        dispatch({ type: ACTIONS.REPORT_ERROR, error: err?.error });
      });
  }

  function onToggleRegister() {
    dispatch({ type: ACTIONS.TOGGLE_REGISTER });
  }

  function onLogout() {
    dispatch({ type: ACTIONS.LOG_OUT });
    fetchLogout()
      .catch(err => {
        dispatch({ type: ACTIONS.REPORT_ERROR, error: err?.error })
      });
  }

  function onRefresh() {
    dispatch({ type: ACTIONS.START_LOADING_ASSIGNMENTS });
    fetchAssignments()
      .then(assignments => {
        dispatch({ type: ACTIONS.REPLACE_ASSIGNMENTS, assignments });
      })
      .catch(err => {
        if (err?.error === SERVER.AUTH_MISSING) {
          dispatch({ type: ACTIONS.LOG_OUT });
          dispatch({ type: ACTIONS.REPORT_ERROR, error: CLIENT.NO_SESSION });
        } else {
          dispatch({ type: ACTIONS.REPORT_ERROR, error: err?.error });
        }
      });
  }


  function onToggleStats(isValid) {
    if (!isValid) {
      dispatch({ type: ACTIONS.REPORT_ERROR, error: CLIENT.NO_ASSIGNMENTS });
      return;
    }

    if (state.error === CLIENT.NO_ASSIGNMENTS) {
      dispatch({ type: ACTIONS.REPORT_ERROR, error: '' });
    }

    dispatch({ type: ACTIONS.TOGGLE_STATS });
    if (!state.showStats) {
      dispatch({ type: ACTIONS.START_LOADING_STATS });
      fetchAssignments()
        .then(assignments => {
          dispatch({ type: ACTIONS.REPLACE_ASSIGNMENTS, assignments });
        })
        .catch(err => {
          if (err?.error === SERVER.AUTH_MISSING) {
            dispatch({ type: ACTIONS.LOG_OUT });
            dispatch({ type: ACTIONS.REPORT_ERROR, error: CLIENT.NO_SESSION });
          } else {
            dispatch({ type: ACTIONS.REPORT_ERROR, error: err?.error });
          }
        });
    }
  }


  function onAddAssignment(assignment) {
    fetchAddAssignment(assignment)
      .then(newAssignment => {
        dispatch({ type: ACTIONS.ADD_ASSIGNMENT, assignment: newAssignment });
      })
      .catch(err => {
        if (err?.error === SERVER.AUTH_MISSING) {
          dispatch({ type: ACTIONS.LOG_OUT });
          dispatch({ type: ACTIONS.REPORT_ERROR, error: CLIENT.NO_SESSION });
        } else {
          dispatch({ type: ACTIONS.REPORT_ERROR, error: err?.error });
        }
      });
  }



  function onDeleteAssignment(id) {
    fetchDeleteAssignment(id)
      .then(() => {
        dispatch({ type: ACTIONS.DELETE_ASSIGNMENT, id });
      })
      .catch(err => {
        if (err?.error === SERVER.AUTH_MISSING) {
          dispatch({ type: ACTIONS.LOG_OUT });
          dispatch({ type: ACTIONS.REPORT_ERROR, error: CLIENT.NO_SESSION });
        } else {
          dispatch({ type: ACTIONS.REPORT_ERROR, error: err?.error });
        }
      });
  }

  function onUpdateAssignment(id, updates) {
    fetchUpdateAssignment(id, updates)
      .then(updatedAssignment => {
        dispatch({ type: ACTIONS.UPDATE_ASSIGNMENT, assignment: updatedAssignment });
      })
      .catch(err => {
        if (err?.error === SERVER.AUTH_MISSING) {
          dispatch({ type: ACTIONS.LOG_OUT });
          dispatch({ type: ACTIONS.REPORT_ERROR, error: CLIENT.NO_SESSION });
        } else {
          dispatch({ type: ACTIONS.REPORT_ERROR, error: err?.error });
        }
      });
  }

  function checkForSession() {
    fetchSession()
      .then(session => {
        dispatch({ type: ACTIONS.LOG_IN, username: session.username });
        return fetchAssignments();
      })
      .catch(err => {
        if (err?.error === SERVER.AUTH_MISSING) {
          return Promise.reject({ error: CLIENT.NO_SESSION })
        }
        return Promise.reject(err);
      })
      .then(assignments => {
        dispatch({ type: ACTIONS.REPLACE_ASSIGNMENTS, assignments });
      })
      .catch(err => {
        if (err?.error === CLIENT.NO_SESSION) {
          dispatch({ type: ACTIONS.LOG_OUT });
          return;
        }
        dispatch({ type: ACTIONS.REPORT_ERROR, error: err?.error })
      });
  }


  useEffect(
    () => {
      checkForSession();
    }, []
  );

  const pollAssignments = useCallback(() => {
    fetchAssignments()
      .then(assignments => {
        dispatch({ type: ACTIONS.REPLACE_ASSIGNMENTS, assignments });
      })
      .then(() => {
        pollingRef.current = setTimeout(pollAssignments, POLLING_DELAY);
      })
      .catch(err => {
        if (err?.error === SERVER.AUTH_MISSING) {
          dispatch({ type: ACTIONS.LOG_OUT });
          dispatch({ type: ACTIONS.REPORT_ERROR, error: CLIENT.NO_SESSION });
        } else {
          dispatch({ type: ACTIONS.REPORT_ERROR, error: err?.error });
        }
        pollingRef.current = setTimeout(pollAssignments, POLLING_DELAY);
      });
  }, []);


  useEffect(() => {
    if (state.loginStatus === LOGIN_STATUS.IS_LOGGED_IN) {
      pollingRef.current = setTimeout(pollAssignments, POLLING_DELAY);
    }

    return () => {
      clearTimeout(pollingRef.current);
    };
  }, [state.loginStatus, pollAssignments]);


  return (
    <div className="app">
      <h1>Classwork Tracking System</h1>
      <main className="main">
        {state.error && <Status error={state.error} />}
        {state.loginStatus === LOGIN_STATUS.PENDING && <Loading>Loading user...</Loading>}
        {state.loginStatus === LOGIN_STATUS.NOT_LOGGED_IN && (
          <>
            {state.isRegistering ? (
              <RegisterForm onRegister={onRegister} />
            ) : (
              <LoginForm onLogin={onLogin} />
            )}
            <button onClick={onToggleRegister} className="login-register-transfer">
              {state.isRegistering ? 'Back to Login' : 'Need to Register?'}
            </button>
          </>
        )}

        {state.loginStatus === LOGIN_STATUS.IS_LOGGED_IN && (
          <div className="content">
            <div className="login-header">
              <p className="login-title">Hello, {state.username}</p>
              <Controls
                onLogout={onLogout}
                onRefresh={onRefresh}
                onToggleStats={onToggleStats}
                showStats={state.showStats}
                hasAssignments={Object.keys(state.assignments).length >= 1}
              />
            </div>

            {state.showStats ? (
              <Statistics
                assignments={state.assignments}
                isStatsLoading={state.isStatsLoading}
              />
            ) : (
              <>
                <Assignments
                  assignments={state.assignments}
                  isAssignmentPending={state.isAssignmentPending}
                  lastAddedAssignmentId={state.lastAddedAssignmentId}
                  onDeleteAssignment={onDeleteAssignment}
                  onUpdateAssignment={onUpdateAssignment}
                />

                <AddAssignmentForm onAddAssignment={onAddAssignment} />
              </>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
