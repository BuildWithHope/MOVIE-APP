import Link from "next/link";
import { IMG_BASE } from "../services/api";

export default function HeroBanner({ movie }) {
  return (
    <div style={{ position: "relative", height: "clamp(280px, 50vw, 420px)", overflow: "hidden" }}>
      {movie.backdrop_path && (
        <img
          src={`${IMG_BASE}/w1280${movie.backdrop_path}`}
          alt={movie.title}
          style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.5 }}
        />
      )}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, #07070eee 40%, transparent 80%), linear-gradient(to top, #1e1e81 0%, transparent 60%)" }} />
      <div style={{ position: "absolute", bottom: "clamp(16px, 4vw, 48px)", left: "clamp(16px, 4vw, 48px)", right: "clamp(16px, 4vw, 48px)", maxWidth: 500 }}>
        <div style={{ fontSize: 11, color: "#c8a96e", letterSpacing: 3, textTransform: "uppercase", fontWeight: 600, marginBottom: 8 }}>🔥 Trending Now</div>
        <h1 style={{ fontSize: "clamp(22px, 4vw, 40px)", fontWeight: 900, color: "#f0e8d5", margin: "0 0 8px", lineHeight: 1.2 }}>{movie.title}</h1>
        <p style={{ fontSize: "clamp(12px, 2vw, 14px)", color: "#aaa", lineHeight: 1.7, marginBottom: 16, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{movie.overview}</p>
        <Link href={`/movie/${movie.id}`} style={{ background: "#c8a96e", color: "#0a0a0f", padding: "10px 20px", borderRadius: 8, fontSize: 13, fontWeight: 700, textDecoration: "none", display: "inline-block" }}>
          View Details →
        </Link>
      </div>
    </div>
  );
}