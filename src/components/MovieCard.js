import React, { useState } from 'react';
import styles from './MovieCard.module.css';

function MovieCard({ movie, onClick }) {
  const { Title, Year, Type, Poster, imdbRating } = movie;
  const hasPoster = Poster && Poster !== 'N/A';
  const [imgError, setImgError] = useState(false);

  return (
    <div className={styles.card} onClick={() => onClick(movie.imdbID)}>
      <div className={styles.posterWrap}>
        {hasPoster && !imgError ? (
          <img
            src={Poster}
            alt={Title}
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className={styles.noPoster}>
            <span>🎬</span>
            <small>No image</small>
          </div>
        )}
        {imdbRating && imdbRating !== 'N/A' && (
          <div className={styles.ratingBadge}>★ {imdbRating}</div>
        )}
      </div>

      <div className={styles.info}>
        <p className={styles.title}>{Title}</p>
        <div className={styles.meta}>
          <span className={styles.year}>{Year}</span>
          <span className={styles.type}>{Type}</span>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;
