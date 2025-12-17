import { useState } from 'react';
import './RegisterForm.css';

function RegisterForm({ onRegister }) {
    const [username, setUsername] = useState('');

    function onChange(e) {
        setUsername(e.target.value);
    }

    function onSubmit(e) {
        e.preventDefault();
        if (username) {
            onRegister(username);
        }
    }

    return (
        <div className="register-container">
            <h2 className="register-title">Register</h2>
            <form className="register-form" onSubmit={onSubmit}>
                <label className="register-label">
                    <span>Username: </span>
                    <input className="register-input" value={username} onChange={onChange} />
                </label>
                <button className="register-button" type="submit">Register</button>
            </form>
        </div>
    );
}

export default RegisterForm;
