import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const styles = {
  form: {
    width: 360,
    maxWidth: "100%",
    margin: "80px auto",
    padding: 32,
    boxSizing: "border-box",
    border: "1px solid var(--border)",
    borderRadius: 8,
    display: "flex",
    flexDirection: "column",
    gap: 12,
    textAlign: "left",
  },
  heading: {
    fontSize: 28,
    margin: "0 0 8px",
    textAlign: "center",
  },
  input: {
    font: "inherit",
    padding: "10px 12px",
    border: "1px solid var(--border)",
    borderRadius: 6,
    background: "var(--bg)",
    color: "var(--text-h)",
  },
  button: {
    font: "inherit",
    padding: "10px 12px",
    marginTop: 4,
    border: "none",
    borderRadius: 6,
    background: "var(--accent)",
    color: "#fff",
    cursor: "pointer",
  },
  error: {
    color: "#d92d20",
    fontSize: 14,
    textAlign: "center",
  },
  footer: {
    textAlign: "center",
    fontSize: 14,
  },
};

export default function Signup() {
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [checkEmail, setCheckEmail] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const { data, error } = await signUp(email, password);

    setSubmitting(false);

    if (error) {
      setError(error.message);
      return;
    }

    // If email confirmation is required, Supabase returns no session yet.
    if (data.session) {
      navigate("/dashboard");
    } else {
      setCheckEmail(true);
    }
  }

  if (checkEmail) {
    return (
      <div style={styles.form}>
        <p>Check your email to confirm your account, then log in.</p>
      </div>
    );
  }

  return (
    <form style={styles.form} onSubmit={handleSubmit}>
      <h1 style={styles.heading}>Sign up</h1>

      {error && <p role="alert" style={styles.error}>{error}</p>}

      <input
        style={styles.input}
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        autoComplete="email"
        required
      />
      <input
        style={styles.input}
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
        autoComplete="new-password"
        required
      />
      <button style={styles.button} type="submit" disabled={submitting}>
        {submitting ? "Signing up..." : "Sign up"}
      </button>

      <p style={styles.footer}>
        Already have an account? <Link to="/login">Log in</Link>
      </p>
      <p>
        back to Home page <Link to="/">Home Page</Link>
      </p>
    </form>
  );
}
