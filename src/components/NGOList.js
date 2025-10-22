 import React, { useState } from 'react';
import NGOs from '../data/ngos.json';
import NGOCard from './NGOCard';

export default function NGOList() {
  const [category, setCategory] = useState('All');

  const filtered = category === 'All'
    ? NGOs
    : NGOs.filter(n => n.category === category);

  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <h2>🌍 Explore NGOs by Category</h2>
      <div>
        {['All', 'Education', 'Health', 'Environment'].map(cat => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            style={{
              margin: 5,
              padding: '8px 15px',
              backgroundColor: '#4169E1',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
        {filtered.map((ngo, i) => <NGOCard key={i} ngo={ngo} />)}
      </div>
    </div>
  );
}
