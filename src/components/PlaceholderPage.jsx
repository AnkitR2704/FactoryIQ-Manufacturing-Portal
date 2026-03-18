import React from 'react';
import { Construction } from 'lucide-react';

const PlaceholderPage = ({ title }) => {
  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      height: '60vh',
      color: 'var(--text-muted)',
      background: 'var(--white)',
      borderRadius: '12px',
      boxShadow: 'var(--shadow)'
    }}>
      <Construction size={64} strokeWidth={1} style={{ marginBottom: 20 }} />
      <h2>{title} Module</h2>
      <p>This module is currently under development.</p>
    </div>
  );
};

export default PlaceholderPage;
