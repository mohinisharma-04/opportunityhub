import { Link } from 'react-router-dom';
import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import api from "../services/api";

const types = ["internship", "scholarship", "hackathon", "research", "job"];
const auth = () => ({
  headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
});
const field = "w-full rounded-lg border border-slate-300 bg-white p-3";

function Opportunities() {
  const [items, setItems] = useState([]);
  const [saved, setSaved] = useState([]);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const [filters, setFilters] = useState({
    category: "",
    location: "",
    deadlineBefore: "",
  });
  const [status, setStatus] = useState("Loading...");

  useEffect(() => {
    api
      .get("/applications", auth())
      .then(({ data }) =>
        setSaved(data.applications.map((a) => a.opportunity?._id)),
      )
      .catch(() => setStatus("Unable to load saved items"));
  }, []);

  useEffect(() => {
    const timer = setTimeout(async () => {
      try {
        const { data } = await api.get("/opportunities", {
          ...auth(),
          params: { search, type, ...filters },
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
  }, [search, type, filters]);

  const save = async (id) => {
    try {
      await api.post("/applications", { opportunityId: id }, auth());
      setSaved((old) => [...old, id]);
    } catch (error) {
      setStatus(error.response?.data?.message || "Unable to save");
    }
  };

  const changeFilter = (e) =>
    setFilters({ ...filters, [e.target.name]: e.target.value });

  return (
    <Layout>
      <div className="mb-3 grid gap-3 sm:grid-cols-2">
        <input
          className={field}
          placeholder="Search title or organization"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className={field}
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

      <div className="mb-6 grid gap-3 sm:grid-cols-3">
        <input
          className={field}
          name="category"
          placeholder="Category"
          value={filters.category}
          onChange={changeFilter}
        />
        <input
          className={field}
          name="location"
          placeholder="Location"
          value={filters.location}
          onChange={changeFilter}
        />
        <label className="text-sm text-slate-600">
          Deadline before
          <input
            type="date"
            className={field}
            name="deadlineBefore"
            value={filters.deadlineBefore}
            onChange={changeFilter}
          />
        </label>
      </div>

      {status && <p className="mb-4 text-slate-500">{status}</p>}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => (
          <article key={item._id} className="rounded-2xl bg-white p-5 shadow">
            <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs text-indigo-700">
              {item.type}
            </span>
            <h2 className="mt-3 text-lg font-bold text-slate-800">
              <Link to={`/opportunities/${item._id}`}>{item.title}</Link>
            </h2>
            <p className="text-slate-600">
              {item.organization} · {item.location}
            </p>
            <p className="mt-2 text-sm text-slate-500">
              Deadline: {new Date(item.deadline).toLocaleDateString("en-IN")}
            </p>
            <div className="mt-4 flex items-center justify-between">
              <button
                onClick={() => save(item._id)}
                disabled={saved.includes(item._id)}
                className="rounded-lg bg-indigo-600 px-4 py-2 text-white disabled:bg-slate-400"
              >
                {saved.includes(item._id) ? "Saved" : "Save"}
              </button>
              {item.link && (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  className="text-indigo-600"
                >
                  Apply →
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </Layout>
  );
}

export default Opportunities;
