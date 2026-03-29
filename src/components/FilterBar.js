import React from 'react';
import { FILTER_OPTIONS } from '../utils/helpers';
import styles from './FilterBar.module.css';

function FilterBar({ activeFilter, onFilterChange }) {
  return (
    <div className={styles.bar}>
      {FILTER_OPTIONS.map((opt) => (
        <button
          key={opt.value}
          className={`${styles.btn} ${activeFilter === opt.value ? styles.active : ''}`}
          onClick={() => onFilterChange(opt.value)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

export default FilterBar;
