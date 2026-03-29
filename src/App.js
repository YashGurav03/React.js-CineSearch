import React, { useState, useMemo } from 'react';
import { useMovies } from './hooks/useMovies';
import { DEFAULT_MOVIES } from './utils/helpers';
import SearchBar from './components/SearchBar';
import FilterBar from './components/FilterBar';
import MovieCard from './components/MovieCard';
import MovieModal from './components/MovieModal';
import styles from './App.module.css';

function App() {
  const { movies, loading, error, searchMovies, setMovies } = useMovies();
  const [filter, setFilter] = useState('all');
  const [selectedID, setSelectedID] = useState(null);
  const [searchLabel, setSearchLabel] = useState('Trending now');

  // Use default movies until user searches
  const allMovies = movies.length === 0 && !loading ? DEFAULT_MOVIES : movies;

  // Apply type filter in-memory
  const displayedMovies = useMemo(() => {
    if (filter === 'all') return allMovies;
    return allMovies.filter((m) => m.Type?.toLowerCase() === filter);
  }, [allMovies, filter]);

  async function handleSearch(query) {
    setSearchLabel(`Results for "${query}"`);
    await searchMovies(query);
    setFilter('all');
  }

  function handleFilterChange(value) {
    setFilter(value);
  }

  return (
    <div className={styles.app}>
      {/* ── Hero / Search ── */}
      <header className={styles.hero}>
        <div className={styles.glow} />
        <h1 className={styles.logo}>
          Cine<span className={styles.accent}>Search</span>
        </h1>
        <p className={styles.tagline}>Your personal movie discovery engine</p>
        <SearchBar onSearch={handleSearch} />
        <FilterBar activeFilter={filter} onFilterChange={handleFilterChange} />
      </header>

      {/* ── Main content ── */}
      <main className={styles.main}>
        <p className={styles.sectionLabel}>{searchLabel}</p>

        {loading && (
          <div className={styles.center}>
            <div className={styles.spinner} />
            <p>Searching...</p>
          </div>
        )}

        {error && !loading && (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>🎬</div>
            <h3>No results found</h3>
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && displayedMovies.length === 0 && (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>🎬</div>
            <h3>No results for this filter</h3>
            <p>Try switching to "All" or a different category</p>
          </div>
        )}

        {!loading && displayedMovies.length > 0 && (
          <div className={styles.grid}>
            {displayedMovies.map((movie) => (
              <MovieCard
                key={movie.imdbID}
                movie={movie}
                onClick={setSelectedID}
              />
            ))}
          </div>
        )}
      </main>

      {/* ── Detail Modal ── */}
      {selectedID && (
        <MovieModal
          imdbID={selectedID}
          onClose={() => setSelectedID(null)}
        />
      )}
    </div>
  );
}

export default App;
