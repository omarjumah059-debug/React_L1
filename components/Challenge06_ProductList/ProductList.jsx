import React from 'react';

const products = [
    { id: 1, name: "Laptop", price: 1200 },
    { id: 2, name: "Mouse", price: 40 },
    { id: 3, name: "Keyboard", price: 90 }
];

function ProductList() {
    return (
        <div>
            <h3>Dynamic Product List</h3>
            <ul style={{ listStyleType: 'none', padding: 0 }}>
                {products.map((product) => (
                    <li key={product.id} style={{
                        padding: '10px',
                        borderBottom: '1px solid #eee',
                        display: 'flex',
                        justify: 'space-between',
                        maxWidth: '300px'
                    }}>
                        <span>{product.name}</span>
                        <strong>${product.price}</strong>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default ProductList;