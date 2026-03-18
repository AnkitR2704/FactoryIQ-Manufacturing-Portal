import React, { useState } from 'react';
import { Search, X } from 'lucide-react';
import '../styles/Components.css';

const GlobalSearch = () => {
  const [query, setQuery] = useState('');
  
  return (
    <div className="search-bar">
      <Search size={18} />
      <input 
        type="text" 
        placeholder="Search programs, documents..." 
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {query && (
        <button className="clear-search" onClick={() => setQuery('')}>
          <X size={14} />
        </button>
      )}
    </div>
  );
};

export default GlobalSearch;
