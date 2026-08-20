import React, { useState } from 'react';

const students = ["Ahmed", "Omar", "Sarah", "Mohammed", "Ali"];

function SearchFilter() {
    const [search, setSearch] = useState('');

    const filteredStudents = students.filter(student =>
        student.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div style={{ maxWidth: '300px' }}>
            <h3>Student Search</h3>
            <input
                type="text"
                placeholder="Search student..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ width: '100%', padding: '8px', marginBottom: '12px' }}
            />

            <ul>
                {filteredStudents.length > 0 ? (
                    filteredStudents.map((name, index) => <li key={index}>{name}</li>)
                ) : (
                    <p style={{ color: '#888' }}>No matching students found.</p>
                )}
            </ul>
        </div>
    );
}

export default SearchFilter;