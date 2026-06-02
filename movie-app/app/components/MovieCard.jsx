import Link from "next/link";
import { IMG_BASE } from "../services/api";

export default function MovieCard({ movie }) {
  return (
    <Link href={`/movie/${movie.id}`} style={{ textDecoration: "none" }}>
      <div style={{ borderRadius: 10, overflow: "hidden", cursor: "pointer", transition: "transform 0.3s", position: "relative" }}
        onMouseEnter={e => e.currentTarget.style.transform = "translateY(-6px)"}
        onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
      >
        {movie.poster_path
          ? <img src={`${IMG_BASE}/w500${movie.poster_path}`} alt={movie.title} style={{ width: "100%", aspectRatio: "2/3", objectFit: "cover", display: "block" }} />
          : <div style={{ width: "100%", aspectRatio: "2/3", background: "#1a1a2a", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40 }}>🎬</div>
        }
        <div style={{ padding: "10px 6px" }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: "#f0e8d5", marginBottom: 4, lineHeight: 1.3 }}>{movie.title}</div>
          <div style={{ fontSize: 11, color: "#c8a96e" }}>★ {movie.vote_average?.toFixed(1)}</div>
        </div>
      </div>
    </Link>
  );
}