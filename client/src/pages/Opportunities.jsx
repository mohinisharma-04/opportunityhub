import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import api from "../services/api";

const types = ["internship", "scholarship", "hackathon", "research", "job"];

function Opportunities() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const [status, setStatus] = useState("Loading...");

  useEffect(() => {
    const timer = setTimeout(async () => {
      try {
        const token = localStorage.getItem("token");
        const { data } = await api.get("/opportunities", {
          params: { search, type },
          headers: { Authorization: `Bearer ${token}` },
        });
        setItems(data.opportunities);
        setStatus(data.opportunities.length ? "" : "No opportunities found");
      } catch (error) {
        setStatus(
          error.response?.data?.message || "Unable to connect to the server",
        );
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [search, type]);

  return (
    <Layout>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <input
          className="flex-1 rounded-lg border border-slate-300 bg-white p-3"
          placeholder="Search title or organization"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="rounded-lg border border-slate-300 bg-white p-3"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="">All types</option>
          {types.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      {status && <p className="text-slate-500">{status}</p>}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => (
          <article key={item._id} className="rounded-2xl bg-white p-5 shadow">
            <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs text-indigo-700">
              {item.type}
            </span>
            <h2 className="mt-3 text-lg font-bold text-slate-800">
              {item.title}
            </h2>
            <p className="text-slate-600">
              {item.organization} · {item.location}
            </p>
            <p className="mt-2 text-sm text-slate-500">
              Deadline: {new Date(item.deadline).toLocaleDateString("en-IN")}
            </p>
            {item.link && (
              <a
                href={item.link}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-block text-indigo-600"
              >
                Apply →
              </a>
            )}
          </article>
        ))}
      </div>
    </Layout>
  );
}

export default Opportunities;
