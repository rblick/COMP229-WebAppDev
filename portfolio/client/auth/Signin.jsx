import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signin } from "../lib/api-portfolio.js";

export default function Signin({ onSignin }) {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const credentials = Object.fromEntries(new FormData(event.currentTarget));
    setError("");
    setSaving(true);

    try {
      const session = await signin(credentials);
      onSignin(session);
      navigate("/admin", { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <main>
      <h2>Sign in</h2>
      <form onSubmit={handleSubmit}>
        <p><label>Email <input name="email" type="email" autoComplete="email" required /></label></p>
        <p><label>Password <input name="password" type="password" autoComplete="current-password" required /></label></p>
        <button type="submit" disabled={saving}>Sign in</button>
      </form>
      {error && <p role="alert">{error}</p>}
      <p><Link to="/signup">Sign up</Link></p>
    </main>
  );
}
