import { Link } from "react-router-dom";

export default function Layout({ session, onSignout }) {
  return (
    <>
      <header>
        <img src="/images/logo2.png" alt="Logo" />
        <h1>Robert Blick Portfolio</h1>
      </header>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/project">Project</Link>
        <Link to="/service">Services</Link>
        <Link to="/references">References</Link>
        <Link to="/contact">Contact</Link>
        {session ? (
          <>
            <Link to="/admin">Admin Dashboard</Link>
            <button type="button" onClick={onSignout}>Sign out</button>
          </>
        ) : (
          <>
            <Link to="/signup">Sign up</Link>
            <Link to="/signin">Sign in</Link>
          </>
        )}
      </nav>
      <br />
      <hr />
    </>
  );
}
