import React, { useState } from 'react';

export default function FeedbackForm() {
  const [msg, setMsg] = useState('');

  const handleSubmit = e => {
    e.preventDefault();
    alert("✅ Thank you for your feedback!");
    setMsg('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: 20 }}>
      <h3>💡 Suggest a New NGO</h3>
      <textarea
        value={msg}
        onChange={e => setMsg(e.target.value)}
        placeholder="Enter NGO details or feedback"
        style={{ width: '300px', height: '80px' }}
      ></textarea>
      <br />
      <button type="submit" style={{
        backgroundColor: '#4169E1',
        color: 'white',
        padding: '8px 15px',
        border: 'none',
        borderRadius: '5px',
        marginTop: '10px',
        cursor: 'pointer'
      }}>
        Submit
      </button>
    </form>
  );
}
