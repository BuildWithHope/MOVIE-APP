export default function SearchBar({ query, onChange }) {
  return (
    <div style={{ position: "relative", maxWidth: 500 }}>
      <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "#666" }}>🔍</span>
      <input
        value={query}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search movies..."
        style={{
          width: "100%",
          background: "#0f0f17",
          border: "1px solid #ffffff11",
          borderRadius: 50,
          color: "#f0e8d5",
          padding: "10px 16px 10px 40px",
          fontSize: 14,
          outline: "none",
          boxSizing: "border-box",
        }}
      />
      {query && (
        <button
          onClick={() => onChange("")}
          style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "#666", cursor: "pointer", fontSize: 18 }}
        >×</button>
      )}
    </div>
  );
}