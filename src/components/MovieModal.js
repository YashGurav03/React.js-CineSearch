import React, { useEffect, useState } from 'react';
import { fetchMovieDetail } from '../hooks/useMovies';
import { starsFromRating } from '../utils/helpers';
import styles from './MovieModal.module.css';

function MovieModal({ imdbID, onClose }) {
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!imdbID) return;
    setLoading(true);
    setError(null);
    fetchMovieDetail(imdbID)
      .then(setMovie)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [imdbID]);

  // Close on backdrop click
  function handleBackdropClick(e) {
    if (e.target === e.currentTarget) onClose();
  }

  // Close on Escape key
  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') onClose(); }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!imdbID) return null;

  const hasPoster = movie?.Poster && movie.Poster !== 'N/A';
  const genres = movie?.Genre?.split(',').slice(0, 3) || [];

  return (
    <div className={styles.backdrop} onClick={handleBackdropClick}>
      <div className={styles.modal}>
        <button className={styles.closeBtn} onClick={onClose}>✕</button>

        {loading && (
          <div className={styles.center}>
            <div className={styles.spinner} />
            <p>Loading...</p>
          </div>
        )}

        {error && (
          <div className={styles.center}>
            <p className={styles.errorMsg}>⚠ {error}</p>
          </div>
        )}

        {movie && !loading && (
          <div className={styles.inner}>
            <div className={styles.posterSide}>
              {hasPoster ? (
                <img src={movie.Poster} alt={movie.Title} />
              ) : (
                <div className={styles.noPoster}>🎬</div>
              )}
            </div>

            <div className={styles.body}>
              <h2 className={styles.title}>{movie.Title}</h2>

              <div className={styles.pills}>
                <span className={styles.pill}>{movie.Year}</span>
                <span className={styles.pill}>{movie.Type}</span>
                {movie.Rated && movie.Rated !== 'N/A' && (
                  <span className={styles.pill}>{movie.Rated}</span>
                )}
                {genres.map((g) => (
                  <span key={g} className={`${styles.pill} ${styles.genre}`}>{g.trim()}</span>
                ))}
              </div>

              {movie.imdbRating && movie.imdbRating !== 'N/A' && (
                <div className={styles.ratingRow}>
                  <span className={styles.stars}>{starsFromRating(movie.imdbRating)}</span>
                  <span className={styles.ratingNum}>{movie.imdbRating}/10</span>
                  {movie.imdbVotes !== 'N/A' && (
                    <span className={styles.votes}>({movie.imdbVotes} votes)</span>
                  )}
                </div>
              )}

              <div className={styles.metaGrid}>
                {movie.Runtime !== 'N/A' && (
                  <div className={styles.metaItem}>
                    <label>Runtime</label>
                    <span>{movie.Runtime}</span>
                  </div>
                )}
                {movie.Director !== 'N/A' && (
                  <div className={styles.metaItem}>
                    <label>Director</label>
                    <span>{movie.Director.split(',')[0]}</span>
                  </div>
                )}
                {movie.Language !== 'N/A' && (
                  <div className={styles.metaItem}>
                    <label>Language</label>
                    <span>{movie.Language.split(',')[0]}</span>
                  </div>
                )}
                {movie.Country !== 'N/A' && (
                  <div className={styles.metaItem}>
                    <label>Country</label>
                    <span>{movie.Country.split(',')[0]}</span>
                  </div>
                )}
                {movie.Actors !== 'N/A' && (
                  <div className={`${styles.metaItem} ${styles.fullWidth}`}>
                    <label>Cast</label>
                    <span>{movie.Actors}</span>
                  </div>
                )}
              </div>

              {movie.Plot && movie.Plot !== 'N/A' && (
                <>
                  <p className={styles.plotLabel}>Plot</p>
                  <p className={styles.plot}>{movie.Plot}</p>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default MovieModal;
