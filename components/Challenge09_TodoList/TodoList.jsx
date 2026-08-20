import React, { useState } from 'react';

function TodoList() {
    const [tasks, setTasks] = useState([]);
    const [text, setText] = useState('');

    const addTask = () => {
        if (!text.trim()) return;
        setTasks([...tasks, { id: Date.now(), text, completed: false }]);
        setText('');
    };

    const toggleTask = (id) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter(t => t.id !== id));
    };

    return (
        <div style={{ maxWidth: '350px' }}>
            <h3>Todo List</h3>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '15px' }}>
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="New task"
                    style={{ flex: 1, padding: '8px' }}
                />
                <button onClick={addTask} style={{ padding: '8px' }}>Add</button>
            </div>

            <ul style={{ listStyle: 'none', padding: 0 }}>
                {tasks.map((task) => (
                    <li key={task.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span
                onClick={() => toggleTask(task.id)}
                style={{ textDecoration: task.completed ? 'line-through' : 'none', cursor: 'pointer' }}
            >
              {task.text}
            </span>
                        <button onClick={() => deleteTask(task.id)} style={{ color: 'red', cursor: 'pointer' }}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default TodoList;