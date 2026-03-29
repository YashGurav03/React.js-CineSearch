import { useState, useCallback } from 'react';

const API_KEY = 'trilogy'; // Free demo key — replace with your own from omdbapi.com
const BASE_URL = `https://www.omdbapi.com/?apikey=${API_KEY}`;

export function useMovies() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Search movies by title
  const searchMovies = useCallback(async (query) => {
    if (!query.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${BASE_URL}&s=${encodeURIComponent(query)}`);
      const data = await res.json();
      if (data.Response === 'True') {
        setMovies(data.Search);
      } else {
        setMovies([]);
        setError(data.Error || 'No results found');
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
      setMovies([]);
    } finally {
      setLoading(false);
    }
  }, []);

  return { movies, loading, error, searchMovies, setMovies };
}

export async function fetchMovieDetail(imdbID) {
  const res = await fetch(`${BASE_URL}&i=${imdbID}&plot=full`);
  const data = await res.json();
  if (data.Response === 'True') return data;
  throw new Error(data.Error || 'Failed to load movie');
}
