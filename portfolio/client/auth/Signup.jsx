import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { create } from "../lib/api-portfolio.js";

export default function Signup() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const record = Object.fromEntries(new FormData(event.currentTarget));
    setError("");
    setSaving(true);

    try {
      await create("users", record);
      navigate("/signin", { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <main>
      <h2>Sign up</h2>
      <form onSubmit={handleSubmit}>
        <p><label>First name <input name="firstname" autoComplete="given-name" required /></label></p>
        <p><label>Last name <input name="lastname" autoComplete="family-name" required /></label></p>
        <p><label>Email <input name="email" type="email" autoComplete="email" required /></label></p>
        <p><label>Password <input name="password" type="password" autoComplete="new-password" required /></label></p>
        <button type="submit" disabled={saving}>Sign up</button>
      </form>
      {error && <p role="alert">{error}</p>}
      <p><Link to="/signin">Sign in</Link></p>
    </main>
  );
}
