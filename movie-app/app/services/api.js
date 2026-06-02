const TMDB_BASE = "https://api.themoviedb.org/3";
const TMDB_KEY = process.env.NEXT_PUBLIC_TMDB_KEY;
export const IMG_BASE = "https://image.tmdb.org/t/p";

export async function getTrending() {
  const res = await fetch(`${TMDB_BASE}/trending/movie/day?api_key=${TMDB_KEY}`);
  const data = await res.json();
  return data.results;
}

export async function getPopular() {
  const res = await fetch(`${TMDB_BASE}/movie/popular?api_key=${TMDB_KEY}`);
  const data = await res.json();
  return data.results;
}

export async function getTopRated() {
  const res = await fetch(`${TMDB_BASE}/movie/top_rated?api_key=${TMDB_KEY}`);
  const data = await res.json();
  return data.results;
}

export async function getNowPlaying() {
  const res = await fetch(`${TMDB_BASE}/movie/now_playing?api_key=${TMDB_KEY}`);
  const data = await res.json();
  return data.results;
}

export async function getUpcoming() {
  const res = await fetch(`${TMDB_BASE}/movie/upcoming?api_key=${TMDB_KEY}`);
  const data = await res.json();
  return data.results;
}

export async function getByGenre(genreId) {
  const res = await fetch(`${TMDB_BASE}/discover/movie?api_key=${TMDB_KEY}&with_genres=${genreId}&sort_by=popularity.desc`);
  const data = await res.json();
  return data.results;
}

export async function searchMovies(query) {
  const res = await fetch(`${TMDB_BASE}/search/movie?api_key=${TMDB_KEY}&query=${encodeURIComponent(query)}`);
  const data = await res.json();
  return data.results;
}

export async function getMovieDetails(id) {
  const res = await fetch(`${TMDB_BASE}/movie/${id}?api_key=${TMDB_KEY}&append_to_response=credits,videos`);
  return res.json();
}