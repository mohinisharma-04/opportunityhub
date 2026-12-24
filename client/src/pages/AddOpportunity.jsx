import { useState } from "react";
import Layout from "../components/Layout";
import api from "../services/api";

const empty = {
  title: "",
  organization: "",
  type: "internship",
  category: "General",
  location: "Remote",
  deadline: "",
  link: "",
  description: "",
};
const field = "w-full rounded-lg border border-slate-300 p-3";

function AddOpportunity() {
  const [form, setForm] = useState(empty);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      const token = localStorage.getItem("token");
      await api.post("/opportunities", form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setForm(empty);
      setMessage("Opportunity added");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to connect to the server",
      );
    } finally {
      setLoading(false);
    }
  };

  const input = (name, placeholder, type = "text", required = true) => (
    <input
      className={field}
      name={name}
      type={type}
      placeholder={placeholder}
      value={form[name]}
      onChange={change}
      required={required}
    />
  );

  return (
    <Layout>
      <form
        onSubmit={submit}
        className="max-w-2xl space-y-3 rounded-2xl bg-white p-6 shadow"
      >
        <h2 className="text-xl font-bold text-slate-800">Add Opportunity</h2>
        {input("title", "Title")}
        {input("organization", "Organization")}
        <select
          className={field}
          name="type"
          value={form.type}
          onChange={change}
        >
          {["internship", "scholarship", "hackathon", "research", "job"].map(
            (t) => (
              <option key={t}>{t}</option>
            ),
          )}
        </select>
        {input("category", "Category")}
        {input("location", "Location")}
        {input("deadline", "Deadline", "date")}
        {input("link", "Apply link (https://...)", "url", false)}
        <textarea
          className={field}
          name="description"
          rows={4}
          placeholder="Description"
          value={form.description}
          onChange={change}
          required
        />
        <button
          disabled={loading}
          className="rounded-lg bg-indigo-600 px-5 py-3 text-white disabled:opacity-50"
        >
          {loading ? "Adding..." : "Add Opportunity"}
        </button>
        {message && <p className="text-slate-600">{message}</p>}
      </form>
    </Layout>
  );
}

export default AddOpportunity;
