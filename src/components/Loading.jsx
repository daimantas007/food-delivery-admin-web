import React from 'react';

function Loading() {
  const loadingStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    fontSize: '1.2rem',
    color: '#666',
    backgroundColor: '#f5f5f5',
    fontFamily: 'Arial, sans-serif',
  };

  return (
    <div style={loadingStyle}>
      <div>Kraunasi...</div>
    </div>
  );
}

export default Loading;
