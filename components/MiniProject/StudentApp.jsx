import React, { useState } from 'react';

function StudentCard({ student, onDelete }) {
    const getGrade = (score) => {
        if (score >= 90) return { label: 'Excellent', color: '#2e7d32' };
        if (score >= 80) return { label: 'Very Good', color: '#1565c0' };
        if (score >= 70) return { label: 'Good', color: '#f57c00' };
        if (score >= 60) return { label: 'Pass', color: '#7b1fa2' };
        return { label: 'Fail', color: '#c62828' };
    };

    const gradeInfo = getGrade(student.score);

    return (
        <div style={{
            border: '1px solid #e0e0e0',
            borderRadius: '8px',
            padding: '12px 16px',
            marginBottom: '10px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            backgroundColor: '#fff',
            boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
        }}>
            <div>
                <h4 style={{ margin: '0 0 4px 0', fontSize: '16px' }}>{student.name}</h4>
                <span style={{ fontSize: '14px', color: '#555' }}>
          Score: <strong>{student.score}</strong> | Grade: <span style={{ color: gradeInfo.color, fontWeight: 'bold' }}>{gradeInfo.label}</span>
        </span>
            </div>
            <button
                onClick={() => onDelete(student.id)}
                style={{
                    backgroundColor: '#ff4d4f',
                    color: '#fff',
                    border: 'none',
                    padding: '6px 12px',
                    borderRadius: '4px',
                    cursor: 'pointer'
                }}
            >
                Delete
            </button>
        </div>
    );
}

function StudentApp() {
    const [students, setStudents] = useState([
        { id: 1, name: "Omar", score: 85 },
        { id: 2, name: "Sarah", score: 92 },
        { id: 3, name: "Ahmed", score: 55 }
    ]);

    const [nameInput, setNameInput] = useState('');
    const [scoreInput, setScoreInput] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [error, setError] = useState('');

    const handleAddStudent = (e) => {
        e.preventDefault();
        if (!nameInput.trim() || scoreInput === '') {
            setError('Please fill in both name and score.');
            return;
        }
        const scoreNum = Number(scoreInput);
        if (isNaN(scoreNum) || scoreNum < 0 || scoreNum > 100) {
            setError('Score must be a number between 0 and 100.');
            return;
        }

        const newStudent = {
            id: Date.now(),
            name: nameInput.trim(),
            score: scoreNum
        };

        setStudents([...students, newStudent]);
        setNameInput('');
        setScoreInput('');
        setError('');
    };

    const handleDeleteStudent = (id) => {
        setStudents(students.filter(student => student.id !== id));
    };

    const filteredStudents = students.filter(student =>
        student.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const totalStudents = students.length;
    const passedStudents = students.filter(s => s.score >= 60).length;
    const failedStudents = totalStudents - passedStudents;
    const avgScore = totalStudents > 0
        ? (students.reduce((sum, s) => sum + s.score, 0) / totalStudents).toFixed(1)
        : 0;

    return (
        <div style={{ maxWidth: '650px', margin: '0 auto', fontFamily: 'Arial, sans-serif' }}>
            <h2 style={{ textAlign: 'center', color: '#1a1a1a', marginBottom: '20px' }}>
                 Student Management App
            </h2>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: '10px',
                marginBottom: '20px',
                textAlign: 'center'
            }}>
                <div style={statBoxStyle}>
                    <div style={statNumberStyle}>{totalStudents}</div>
                    <div style={statLabelStyle}>Total</div>
                </div>
                <div style={{ ...statBoxStyle, borderTop: '4px solid #2e7d32' }}>
                    <div style={statNumberStyle}>{passedStudents}</div>
                    <div style={statLabelStyle}>Passed</div>
                </div>
                <div style={{ ...statBoxStyle, borderTop: '4px solid #c62828' }}>
                    <div style={statNumberStyle}>{failedStudents}</div>
                    <div style={statLabelStyle}>Failed</div>
                </div>
                <div style={{ ...statBoxStyle, borderTop: '4px solid #1565c0' }}>
                    <div style={statNumberStyle}>{avgScore}</div>
                    <div style={statLabelStyle}>Avg Score</div>
                </div>
            </div>

            <form onSubmit={handleAddStudent} style={{
                backgroundColor: '#f9f9f9',
                padding: '16px',
                borderRadius: '8px',
                marginBottom: '20px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px'
            }}>
                <h4 style={{ margin: '0 0 6px 0' }}>Add New Student</h4>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <input
                        type="text"
                        placeholder="Student Name"
                        value={nameInput}
                        onChange={(e) => setNameInput(e.target.value)}
                        style={{ flex: 2, padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
                    />
                    <input
                        type="number"
                        placeholder="Score (0-100)"
                        value={scoreInput}
                        onChange={(e) => setScoreInput(e.target.value)}
                        style={{ flex: 1, padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
                    />
                    <button type="submit" style={{
                        padding: '8px 16px',
                        backgroundColor: '#007bff',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}>
                        Add
                    </button>
                </div>
                {error && <p style={{ color: '#d32f2f', margin: '4px 0 0 0', fontSize: '13px' }}>{error}</p>}
            </form>

            <div style={{ marginBottom: '16px' }}>
                <input
                    type="text"
                    placeholder=" Search students by name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc', boxSizing: 'border-box' }}
                />
            </div>

            <div>
                {filteredStudents.length > 0 ? (
                    filteredStudents.map(student => (
                        <StudentCard
                            key={student.id}
                            student={student}
                            onDelete={handleDeleteStudent}
                        />
                    ))
                ) : (
                    <p style={{ textAlign: 'center', color: '#888', marginTop: '20px' }}>No students found.</p>
                )}
            </div>
        </div>
    );
}

const statBoxStyle = {
    backgroundColor: '#f5f5f5',
    padding: '12px',
    borderRadius: '6px',
    borderTop: '4px solid #757575'
};

const statNumberStyle = {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#333'
};

const statLabelStyle = {
    fontSize: '12px',
    color: '#666',
    marginTop: '2px'
};

export default StudentApp;