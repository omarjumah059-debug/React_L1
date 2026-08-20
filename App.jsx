import { useState } from 'react';

import Welcome from './components/Challenge01_Welcome/Welcome';
import Counter from './components/Challenge02_Counter/Counter';
import TogglePassword from './components/Challenge03_Password/TogglePassword';
import UserStatus from './components/Challenge04_UserStatus/UserStatus';
import ProductCard from './components/Challenge05_ProductCard/ProductCard';
import ProductList from './components/Challenge06_ProductList/ProductList';
import StudentGrade from './components/Challenge07_StudentGrade/StudentGrade';
import LoginForm from './components/Challenge08_LoginForm/LoginForm';
import TodoList from './components/Challenge09_TodoList/TodoList';
import SearchFilter from './components/Challenge10_SearchFilter/SearchFilter';
import StudentApp from './components/MiniProject/StudentApp';

function App() {
    const [activeTab, setActiveTab] = useState('project');

    return (
        <div style={{ maxWidth: '800px', margin: '30px auto', fontFamily: 'Arial, sans-serif', padding: '0 20px' }}>
            <h1 style={{ textAlign: 'center', color: '#2c3e50' }}>React Level 1 Challenges</h1>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '25px' }}>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                    <button
                        key={num}
                        onClick={() => setActiveTab(num)}
                        style={{
                            padding: '8px 14px',
                            backgroundColor: activeTab === num ? '#007bff' : '#f0f0f0',
                            color: activeTab === num ? '#fff' : '#333',
                            border: 'none',
                            borderRadius: '5px',
                            cursor: 'pointer',
                            fontWeight: 'bold'
                        }}
                    >
                        Ch {num}
                    </button>
                ))}

                <button
                    onClick={() => setActiveTab('project')}
                    style={{
                        padding: '8px 16px',
                        backgroundColor: activeTab === 'project' ? '#28a745' : '#e2f0d9',
                        color: activeTab === 'project' ? '#fff' : '#28a745',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer',
                        fontWeight: 'bold'
                    }}
                >
                     Mini Project
                </button>
            </div>

            <hr style={{ border: 'none', borderTop: '1px solid #ccc', marginBottom: '25px' }} />

            <div style={{ padding: '20px', border: '1px solid #e0e0e0', borderRadius: '8px', minHeight: '200px' }}>
                {activeTab === 1 && (
                    <div>
                        <h2>Challenge 1: Welcome Component</h2>
                        <Welcome name="Omar" role="Ai Engineer" />
                        <Welcome name="Sarah" role="UI UX Designer" />
                        <Welcome name="Ahmed" role="Product Manager" />
                    </div>
                )}

                {activeTab === 2 && <Counter />}
                {activeTab === 3 && <TogglePassword />}
                {activeTab === 4 && (
                    <div>
                        <h2>Challenge 4: User Status</h2>
                        <UserStatus name="Omar" isOnline={true} />
                        <UserStatus name="Sarah" isOnline={false} />
                    </div>
                )}                {activeTab === 5 && <ProductCard name="Laptop" price={1200} category="Electronics" inStock={true} />}
                {activeTab === 6 && <ProductList />}
                {activeTab === 7 && <StudentGrade name="Omar" score={82} />}
                {activeTab === 8 && <LoginForm />}
                {activeTab === 9 && <TodoList />}
                {activeTab === 10 && <SearchFilter />}
                {activeTab === 'project' && <StudentApp />}
            </div>
        </div>
    );
}

export default App;
