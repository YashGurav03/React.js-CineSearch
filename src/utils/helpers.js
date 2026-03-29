// Default movies shown on first load
export const DEFAULT_MOVIES = [
  { Title: 'Inception', Year: '2010', imdbID: 'tt1375666', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg', imdbRating: '8.8' },
  { Title: 'The Dark Knight', Year: '2008', imdbID: 'tt0468569', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_SX300.jpg', imdbRating: '9.0' },
  { Title: 'Interstellar', Year: '2014', imdbID: 'tt0816692', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg', imdbRating: '8.6' },
  { Title: 'Breaking Bad', Year: '2008', imdbID: 'tt0903747', Type: 'series', Poster: 'https://m.media-amazon.com/images/M/MV5BMjhiMzgxZTctNDc1Ni00OTIxLTlhMTYtZTA3ZWFkODRkNmE2XkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg', imdbRating: '9.5' },
  { Title: 'The Shawshank Redemption', Year: '1994', imdbID: 'tt0111161', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BNDE3ODcxYzMtY2YzZC00NiYyLTg3MzMtYjIzYzc1OWRmNTZhXkEyXkFqcGdeQXVyNjAwNDUxODI@._V1_SX300.jpg', imdbRating: '9.3' },
  { Title: 'Pulp Fiction', Year: '1994', imdbID: 'tt0110912', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BNGNhMDIzZTUtNTBlZi00MTRlLWFjM2ItYzViMjE3YzI5MjljXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg', imdbRating: '8.9' },
  { Title: 'Stranger Things', Year: '2016', imdbID: 'tt4574334', Type: 'series', Poster: 'https://m.media-amazon.com/images/M/MV5BN2ZmYjg1YmItNWQ4OC00YWM0LWE0ZDktYThjOTZiZjhhN2Q2XkEyXkFqcGdeQXVyNjgxNTQ3Mjk@._V1_SX300.jpg', imdbRating: '8.7' },
  { Title: 'The Godfather', Year: '1972', imdbID: 'tt0068646', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BM2MyNjYxNmUtYTAwNi00MTYxLWJmNWYtYzZlODY3ZTk3OTFlXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg', imdbRating: '9.2' },
];

// Convert IMDB rating (0–10) to star icons (out of 5)
export function starsFromRating(rating) {
  const num = parseFloat(rating);
  if (isNaN(num)) return '';
  const filled = Math.round(num / 2);
  return '★'.repeat(filled) + '☆'.repeat(5 - filled);
}

// Filter types for the filter bar
export const FILTER_OPTIONS = [
  { label: 'All', value: 'all' },
  { label: 'Movies', value: 'movie' },
  { label: 'Series', value: 'series' },
  { label: 'Games', value: 'game' },
];
