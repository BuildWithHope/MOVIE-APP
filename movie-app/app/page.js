"use client";
import { useEffect, useState } from "react";
import { getTrending, getPopular, getTopRated, getNowPlaying, getUpcoming, getByGenre, searchMovies } from "./services/api";
import MovieRow from "./components/MovieRow";
import SearchBar from "./components/SearchBar";
import HeroBanner from "./components/HeroBanner";
import MovieCard from "./components/MovieCard";

export default function Home() {
  const [trending, setTrending] = useState([]);
  const [popular, setPopular] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [nowPlaying, setNowPlaying] = useState([]);
  const [upcoming, setUpcoming] = useState([]);
  const [action, setAction] = useState([]);
  const [comedy, setComedy] = useState([]);
  const [horror, setHorror] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
 





  useEffect(() => {
    async function loadAll() {
      const [t, p, tr, n, u, a, c, h] = await Promise.all([
        getTrending(),
        getPopular(),
        getTopRated(),
        getNowPlaying(),
        getUpcoming(),
        getByGenre(28),   // Action
        getByGenre(35),   // Comedy
        getByGenre(27),   // Horror
      ]);
      setTrending(t);
      setPopular(p);
      setTopRated(tr);
      setNowPlaying(n);
      setUpcoming(u);
      setAction(a);
      setComedy(c);
      setHorror(h);
      setLoading(false);
    }
    loadAll();
  }, []);

  const handleSearch = (value) => {
    setQuery(value);
    if (!value.trim()) {
      setSearchResults([]);
    }
  };

  useEffect(() => {
    if (!query.trim()) return;
    const timeout = setTimeout(() => {
      searchMovies(query).then(setSearchResults);
    }, 400);
    return () => clearTimeout(timeout);
  }, [query]);

  const isSearching = query.trim().length > 0;

  return (
    <main style={{ minHeight: "100vh", background: "#07070e", color: "#f0e8d5", fontFamily: "sans-serif" }}>

      {/* Header */}
      {/* Header */}
<div style={{ position: "sticky", top: 0, zIndex: 100, background: "#1e1b4b", backdropFilter: "blur(20px)", borderBottom: "1px solid #1e1b4b", padding: "14px 16px", display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
  <div style={{ fontSize: 20, fontWeight: 900, color: "#c8a96e", letterSpacing: -1, flexShrink: 0 }}>HOPINONO</div>
  <div style={{ flex: 1, minWidth: 200 }}>
    <SearchBar query={query} onChange={setQuery} />
   
  </div>
</div>
      {loading && (
        <div style={{ textAlign: "center", padding: 80, color: "#c8a96e" }}>Loading movies...</div>
      )}

      {!loading && !isSearching && (
        <>
          {trending[0] && <HeroBanner movie={trending[0]} />}
          <div style={{ paddingTop: 40 }}>
            <MovieRow title="🔥 Trending Today" movies={trending} />
            <MovieRow title="🎬 Now Playing in Cinemas" movies={nowPlaying} />
            <MovieRow title="⭐ Top Rated All Time" movies={topRated} />
            <MovieRow title="🍿 Popular Right Now" movies={popular} />
            <MovieRow title="📅 Upcoming Movies" movies={upcoming} />
            <MovieRow title="💥 Action" movies={action} />
            <MovieRow title="😂 Comedy" movies={comedy} />
            <MovieRow title="😱 Horror" movies={horror} />
          </div>
        </>
      )}

      {isSearching && (
        <div style={{ padding: "32px 24px" }}>
          <h2 style={{ fontSize: 20, marginBottom: 24, color: "#f0e8d5" }}>Results for “{query}”</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: 16 }}>
            {searchResults.map((movie) => (
              <div key={movie.id}>
                <MovieCard movie={movie} />
              </div>
            ))}
          </div>
        </div>
      )}

    </main>
  );
}