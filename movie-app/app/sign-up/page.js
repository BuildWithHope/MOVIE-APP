"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignUpPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSignUp = (e) => {
    e.preventDefault();
    // Save the user to the browser's local storage (simulating a database)
    localStorage.setItem("movieAppUser", username);
    localStorage.setItem("movieAppPass", password);
    
    // Redirect to login page after signing up
    alert("Account created! Please sign in.");
    router.push("/login");
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Sign Up</h1>
        <form onSubmit={handleSignUp} style={styles.form}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={styles.input}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
            required
          />
          <button type="submit" style={styles.button}>Sign Up</button>
        </form>
        <p style={styles.linkText}>
          Already have an account? <a href="/login" style={styles.link}>Sign In</a>
        </p>
      </div>
    </div>
  );
}

// Simple styles so it looks good immediately
const styles = {
  container: { display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", backgroundColor: "#111" },
  card: { backgroundColor: "#222", padding: "40px", borderRadius: "10px", width: "300px", textAlign: "center" },
  title: { color: "white", marginBottom: "20px" },
  form: { display: "flex", flexDirection: "column", gap: "15px" },
  input: { padding: "10px", borderRadius: "5px", border: "none" },
  button: { padding: "10px", backgroundColor: "#e50914", color: "white", border: "none", borderRadius: "5px", cursor: "pointer", fontWeight: "bold" },
  linkText: { color: "#aaa", marginTop: "15px", fontSize: "14px" },
  link: { color: "#e50914", textDecoration: "none" }
};