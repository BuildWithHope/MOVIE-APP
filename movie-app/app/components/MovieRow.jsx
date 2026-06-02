import MovieCard from "./MovieCard";

export default function MovieRow({ title, movies }) {
  return (
    <div style={{ marginBottom: 40 }}>
      <h2 style={{
        fontSize: "clamp(16px, 3vw, 20px)",
        fontWeight: 700,
        color: "#f0e8d5",
        margin: "0 0 12px 16px",
        paddingLeft: 10,
        borderLeft: "3px solid #c8a96e"
      }}>
        {title}
      </h2>
      <div style={{
        display: "flex",
        gap: 12,
        overflowX: "auto",
        paddingLeft: 10,
        paddingRight: 10,
        paddingBottom: 10,
        scrollbarWidth: "none",
        msOverflowStyle: "none",
        WebkitOverflowScrolling: "touch",
      }}>
        {movies.map((movie) => (
          <div key={movie.id} style={{ flexShrink: 0, width: "clamp(120px, 30vw, 150px)" }}>
            <MovieCard movie={movie} />
          </div>
        ))}
      </div>
    </div>
  );
}