import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import api from "../services/api";

const linkClass = ({ isActive }) =>
  `block rounded-lg p-3 ${isActive ? "bg-slate-800" : "text-slate-300"}`;

function Layout({ children }) {
  const navigate = useNavigate();
  const [role, setRole] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    api
      .get("/auth/me", { headers: { Authorization: `Bearer ${token}` } })
      .then(({ data }) => setRole(data.user.role))
      .catch(() => setRole(""));
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-100 md:flex">
      <aside className="space-y-2 bg-slate-900 p-6 text-white md:w-64">
        <h1 className="mb-6 text-xl font-bold text-indigo-400">
          OpportunityHub
        </h1>
        <NavLink to="/" className={linkClass}>
          Dashboard
        </NavLink>
        <NavLink to="/opportunities" className={linkClass}>
          Opportunities
        </NavLink>
        <NavLink to="/tracker" className={linkClass}>
          My Tracker
        </NavLink>
        <NavLink to="/resume" className={linkClass}>
          Resume
        </NavLink>
        {role === "admin" && (
          <NavLink to="/add" className={linkClass}>
            Add Opportunity
          </NavLink>
        )}
        <NavLink to="/assistant" className={linkClass}>AI Assistant</NavLink>
        <button onClick={logout} className="p-3 text-slate-300">
          Logout
        </button>
      </aside>
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}

export default Layout;
