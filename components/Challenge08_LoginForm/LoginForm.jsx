import React, { useState } from 'react';

function LoginForm() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [submittedEmail, setSubmittedEmail] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!email || !password) {
            setError('Please fill in all fields.');
            return;
        }
        setError('');
        setSubmittedEmail(email);
    };

    return (
        <div style={{ maxWidth: '300px' }}>
            <h3>Login</h3>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{ padding: '8px' }}
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{ padding: '8px' }}
                />
                <button type="submit" style={{ padding: '8px', cursor: 'pointer' }}>Submit</button>
            </form>

            {error && <p style={{ color: 'red', marginTop: '8px' }}>{error}</p>}
            {submittedEmail && <p style={{ color: 'green', marginTop: '8px' }}>Logged in as: {submittedEmail}</p>}
        </div>
    );
}

export default LoginForm;