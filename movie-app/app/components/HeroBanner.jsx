import Link from "next/link";
import { IMG_BASE } from "../services/api";

export default function HeroBanner({ movie }) {
  return (
    <div style={{ position: "relative", height: 420, overflow: "hidden" }}>
      {movie.backdrop_path && (
        <img
          src={`${IMG_BASE}/w1280${movie.backdrop_path}`}
          alt={movie.title}
          style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.5 }}
        />
      )}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, #07070eee 40%, transparent 80%), linear-gradient(to top, #07070e 0%, transparent 60%)" }} />
      <div style={{ position: "absolute", bottom: 48, left: 48, maxWidth: 500 }}>
        <div style={{ fontSize: 11, color: "#c8a96e", letterSpacing: 3, textTransform: "uppercase", fontWeight: 600, marginBottom: 12 }}>🔥 Trending Now</div>
        <h1 style={{ fontSize: 40, fontWeight: 900, color: "#f0e8d5", margin: "0 0 12px" }}>{movie.title}</h1>
        <p style={{ fontSize: 14, color: "#aaa", lineHeight: 1.7, marginBottom: 20 }}>{movie.overview?.slice(0, 180)}...</p>
        <Link href={`/movie/${movie.id}`} style={{ background: "#c8a96e", color: "#0a0a0f", padding: "12px 28px", borderRadius: 8, fontSize: 14, fontWeight: 700, textDecoration: "none" }}>
          View Details →
        </Link>
      </div>
    </div>
  );
}