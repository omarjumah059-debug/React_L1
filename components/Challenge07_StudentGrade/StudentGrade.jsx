import React from 'react';

function StudentGrade({ name, score }) {
    const getGrade = (score) => {
        if (score < 0 || score > 100) return 'Invalid Score';
        if (score >= 90) return 'Excellent';
        if (score >= 80) return 'Very Good';
        if (score >= 70) return 'Good';
        if (score >= 60) return 'Pass';
        return 'Fail';
    };

    return (
        <div style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '5px', marginBottom: '10px' }}>
            <p style={{ margin: 0 }}>
                Student Name: <strong>{name}</strong> | Score: <strong>{score}</strong> | Result: <strong>{getGrade(score)}</strong>
            </p>
        </div>
    );
}

export default StudentGrade;