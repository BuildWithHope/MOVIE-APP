"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getMovieDetails, IMG_BASE } from "../../services/api";
import Link from "next/link";

export default function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [trailerKey, setTrailerKey] = useState(null);
  const [showTrailer, setShowTrailer] = useState(false);

  useEffect(() => {
    getMovieDetails(id).then((data) => {
      setMovie(data);
      const trailer = data.videos?.results?.find(
        (v) => v.type === "Trailer" && v.site === "YouTube"
      );
      if (trailer) setTrailerKey(trailer.key);
    });
  }, [id]);

  if (!movie) return (
    <div style={{ color: "#f0e8d5", padding: 48, background: "#07070e", minHeight: "100vh" }}>
      Loading...
    </div>
  );

  return (
    <main style={{ minHeight: "100vh", background: "#07070e", color: "#f0e8d5", fontFamily: "sans-serif" }}>

      {/* Back button */}
      <div style={{ padding: "20px 32px" }}>
        <Link href="/" style={{ color: "#c8a96e", textDecoration: "none", fontSize: 14 }}>← Back to Home</Link>
      </div>

      {/* Backdrop */}
      <div style={{ position: "relative", height: 350, overflow: "hidden" }}>
        {movie.backdrop_path && (
          <img src={`${IMG_BASE}/w1280${movie.backdrop_path}`} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.4 }} />
        )}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, #07070e 0%, transparent 60%)" }} />
      </div>

      {/* Main content */}
      {/* Main content */}
<div style={{ padding: "0 clamp(16px, 4vw, 48px) 48px", marginTop: -100, position: "relative", display: "flex", gap: "clamp(16px, 4vw, 40px)", flexWrap: "wrap" }}>

        {/* Poster */}
        {movie.poster_path && (
          <img src={`${IMG_BASE}/w300${movie.poster_path}`} alt={movie.title} style={{ width: "clamp(120px, 30vw, 200px)", borderRadius: 12, flexShrink: 0, boxShadow: "0 10px 40px #00000088" }} />
        )}

        {/* Info */}
        <div style={{ flex: 1, minWidth: "clamp(200px, 50vw, 280px)", paddingTop: "clamp(20px, 8vw, 80px)" }}>
          <h1 style={{ fontSize: "clamp(22px, 5vw, 36px)", fontWeight: 900, margin: "0 0 8px" }}>{movie.title}</h1>

          <div style={{ display: "flex", gap: 16, marginBottom: 16, color: "#888", fontSize: 14 }}>
            <span>★ {movie.vote_average?.toFixed(1)}</span>
            <span>{movie.release_date?.slice(0, 4)}</span>
            <span>{movie.runtime} min</span>
          </div>

          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
            {movie.genres?.map((g) => (
              <span key={g.id} style={{ fontSize: 11, padding: "4px 12px", borderRadius: 20, border: "1px solid #c8a96e44", color: "#c8a96e" }}>{g.name}</span>
            ))}
          </div>

          <p style={{ fontSize: 15, lineHeight: 1.8, color: "#aaa", marginBottom: 24 }}>{movie.overview}</p>

          {/* Cast */}
          {movie.credits?.cast?.length > 0 && (
            <div style={{ marginBottom: 24 }}>
              <div style={{ fontSize: 11, color: "#c8a96e", letterSpacing: 2, textTransform: "uppercase", marginBottom: 10 }}>Cast</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {movie.credits.cast.slice(0, 6).map((c) => (
                  <span key={c.id} style={{ fontSize: 12, color: "#ccc", background: "#ffffff0a", padding: "4px 12px", borderRadius: 20, border: "1px solid #ffffff11" }}>{c.name}</span>
                ))}
              </div>
            </div>
          )}

          {/* Buttons */}
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {trailerKey && (
              <button
                onClick={() => setShowTrailer(true)}
                style={{ background: "#c82929", border: "none", color: "#fff", padding: "12px 24px", borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: "pointer" }}
              >
                ▶ Play Trailer
              </button>
            )}
            <a href={`https://www.imdb.com/find?q=${encodeURIComponent(movie.title)}`} target="_blank" rel="noopener noreferrer"
              style={{ background: "#1a1a2a", border: "1px solid #f5c51844", color: "#f5c518", padding: "12px 24px", borderRadius: 8, fontSize: 14, fontWeight: 600, textDecoration: "none" }}>
              IMDb ↗
            </a>
          </div>
        </div>
      </div>

      {/* Trailer Modal */}
      {showTrailer && trailerKey && (
        <div
          onClick={() => setShowTrailer(false)}
          style={{ position: "fixed", inset: 0, background: "#000000cc", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}
        >
          <div onClick={(e) => e.stopPropagation()} style={{ position: "relative", width: "100%", maxWidth: 860 }}>
            <button
              onClick={() => setShowTrailer(false)}
              style={{ position: "absolute", top: -40, right: 0, background: "none", border: "none", color: "#fff", fontSize: 28, cursor: "pointer" }}
            >×</button>
            <div style={{ position: "relative", paddingBottom: "56.25%", height: 0 }}>
              <iframe
                src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1`}
                title="Trailer"
                allow="autoplay; encrypted-media"
                allowFullScreen
                style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", borderRadius: 12, border: "none" }}
              />
            </div>
          </div>
        </div>
      )}

    </main>
  );
}