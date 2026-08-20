import React from 'react';

function Welcome({ name, role }) {
    return (
        <div style={{
            border: '1px solid #ddd',
            padding: '12px 16px',
            borderRadius: '6px',
            marginBottom: '10px',
            backgroundColor: '#f9f9f9'
        }}>
            <h3 style={{ margin: 0, color: '#333' }}>
                Welcome {name} — <span style={{ color: '#007bff' }}>{role}</span>
            </h3>
        </div>
    );
}

export default Welcome;
