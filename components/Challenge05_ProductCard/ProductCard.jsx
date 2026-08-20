import React from 'react';

function ProductCard({ name, price, category, inStock, image }) {
    return (
        <div style={{
            border: '1px solid #ccc',
            borderRadius: '8px',
            padding: '16px',
            maxWidth: '220px',
            margin: '10px',
            display: 'inline-block',
            verticalAlign: 'top'
        }}>
            {image && <img src={image} alt={name} style={{ width: '100%', borderRadius: '4px' }} />}
            <h3 style={{ margin: '8px 0' }}>{name}</h3>
            <p style={{ margin: '4px 0', color: '#666' }}>Category: {category}</p>
            <p style={{ margin: '4px 0', fontWeight: 'bold' }}>Price: ${price}</p>
            <span style={{
                color: inStock ? 'green' : 'red',
                fontWeight: 'bold',
                fontSize: '14px'
            }}>
        {inStock ? 'In Stock' : 'Out of Stock'}
      </span>
        </div>
    );
}

export default ProductCard;