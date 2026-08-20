import React from 'react';

function UserStatus({ name, isOnline }) {
    return (
        <div style={{
            display: 'inline-block',
            padding: '8px 16px',
            borderRadius: '20px',
            backgroundColor: isOnline ? '#e6f4ea' : '#fce8e6',
            color: isOnline ? '#137333' : '#c5221f',
            fontWeight: 'bold',
            margin: '5px'
        }}>
            {isOnline ? `🟢 ${name} is Online` : `🔴 ${name} is Offline`}
        </div>
    );
}

export default UserStatus;