import React, { useState } from 'react';

function TogglePassword() {
    const [showPassword, setShowPassword] = useState(false);
    const [password, setPassword] = useState('');

    return (
        <div style={{ maxWidth: '300px', margin: '10px 0' }}>
            <h3>Show / Hide Password</h3>
            <div style={{ display: 'flex', gap: '8px' }}>
                <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    style={{ padding: '8px', flex: 1 }}
                />
                <button
                    onClick={() => setShowPassword(!showPassword)}
                    style={{ padding: '8px 12px', cursor: 'pointer' }}
                >
                    {showPassword ? 'Hide Password' : 'Show Password'}
                </button>
            </div>
        </div>
    );
}

export default TogglePassword;