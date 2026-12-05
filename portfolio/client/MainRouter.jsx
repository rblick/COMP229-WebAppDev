import { useEffect, useState } from "react";
import { Route, Routes, useNavigate } from "react-router-dom";
import Home from "./components/Home";
import About from "./src/about";
import Projects from "./src/project";
import Service from "./src/service";
import References from "./src/references";
import Contact from "./src/contact";
import Layout from "./components/Layout";
import ManageServices from "./admin/ManageServices";
import ManageProjects from "./admin/ManageProjects";
import ManageReferences from "./admin/ManageReferences";
import ManageUsers from "./admin/ManageUsers";
import AdminDashboard from "./admin/AdminDashboard";
import PrivateRoute from "./auth/PrivateRoute.jsx";
import Signin from "./auth/Signin.jsx";
import Signup from "./auth/Signup.jsx";
import { clearSession, getSession, saveSession } from "./lib/auth-helper.js";


const MainRouter = () => {
  const navigate = useNavigate();
  const [session, setSession] = useState(getSession);

  useEffect(() => {
    if (!session) return;

    const timer = window.setTimeout(() => {
      clearSession();
      setSession(null);
    }, session.expiresAt - Date.now());

    return () => window.clearTimeout(timer);
  }, [session]);

  function handleSignin(nextSession) {
    saveSession(nextSession);
    setSession(nextSession);
  }

  function handleSignout() {
    clearSession();
    setSession(null);
    navigate("/signin", { replace: true });
  }

  return (
    <div>
      <Layout session={session} onSignout={handleSignout} />
      <Routes>
        <Route exact path="/" element={<Home />} />
        <Route exact path="/about" element={<About />} />
        <Route exact path="/project" element={<Projects />} />
        <Route exact path="/service" element={<Service />} />
        <Route exact path="/references" element={<References />} />
        <Route exact path="/contact" element={<Contact />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/signin" element={<Signin onSignin={handleSignin} />} />
        <Route element={<PrivateRoute session={session} />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/services" element={<ManageServices />} />
          <Route path="/admin/projects" element={<ManageProjects />} />
          <Route path="/admin/references" element={<ManageReferences />} />
          <Route path="/admin/users" element={<ManageUsers />} />
        </Route>
      </Routes>
    </div>
  );
};
export default MainRouter;
