import { useState } from 'react';
import './LoginForm.css';

function LoginForm({ onLogin }) {
    const [username, setUsername] = useState('');

    function onChange(e) {
        setUsername(e.target.value);
    }

    function onSubmit(e) {
        e.preventDefault();
        if (username) {
            onLogin(username);
        }
    }

    return (
        <div className="login-container">
            <h2 className="login-title">Login</h2>
            <form className="login-form" action="#/login" onSubmit={onSubmit}>
                <label className="login-label">
                    <span>Username: </span>
                    <input className="login-input" value={username} onChange={onChange} />
                </label>
                <button className="login-button" type="submit">Login</button>
            </form>
        </div>
    );

}

export default LoginForm;
