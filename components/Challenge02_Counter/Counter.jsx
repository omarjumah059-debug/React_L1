import React, { useState } from 'react';

function Counter() {
    const [count, setCount] = useState(0);

    const increment = () => setCount(count + 1);
    const decrement = () => {
        if (count > 0) {
            setCount(count - 1);
        }
    };
    const reset = () => setCount(0);

    return (
        <div style={{ textAlign: 'center', padding: '10px' }}>
            <h2>Counter Application</h2>
            <h1 style={{ fontSize: '48px', margin: '15px 0', color: '#2c3e50' }}>{count}</h1>

            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                <button onClick={increment} style={btnStyle}>Increment (+1)</button>
                <button onClick={decrement} style={btnStyle}>Decrement (-1)</button>
                <button onClick={reset} style={{ ...btnStyle, backgroundColor: '#dc3545' }}>Reset</button>
            </div>
        </div>
    );
}

const btnStyle = {
    padding: '8px 16px',
    fontSize: '14px',
    borderRadius: '4px',
    border: 'none',
    backgroundColor: '#007bff',
    color: '#fff',
    cursor: 'pointer'
};

export default Counter;

