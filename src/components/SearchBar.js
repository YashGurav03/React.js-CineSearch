import React, { useState } from 'react';
import styles from './SearchBar.module.css';

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('');

  function handleSearch() {
    if (query.trim()) onSearch(query.trim());
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') handleSearch();
  }

  return (
    <div className={styles.wrap}>
      <input
        type="text"
        className={styles.input}
        placeholder="Search movies, series, actors..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={handleKeyDown}
        autoComplete="off"
      />
      <button className={styles.btn} onClick={handleSearch}>
        Search
      </button>
    </div>
  );
}

export default SearchBar;
