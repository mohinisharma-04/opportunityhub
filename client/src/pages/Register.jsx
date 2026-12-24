import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

const inputClass = "w-full rounded-lg border border-slate-300 p-3";

function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      await api.post("/auth/register", form);
      navigate("/login");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to connect to the server",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm space-y-4 rounded-2xl bg-white p-8"
      >
        <h1 className="text-2xl font-bold text-indigo-600">Create your account</h1>
        <input
          className={inputClass}
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          className={inputClass}
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          className={inputClass}
          name="password"
          type="password"
          placeholder="Password (min 8)"
          minLength={8}
          value={form.password}
          onChange={handleChange}
          required
        />
        <button
          disabled={loading}
          className="w-full rounded-lg bg-indigo-600 p-3 font-semibold text-white disabled:opacity-50"
        >
          {loading ? "Creating account..." : "Register"}
        </button>
        {message && (
          <p className="text-center text-sm text-red-600">{message}</p>
        )}
        <p className="text-center text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-indigo-600">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Register;
