import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import api from "../services/api";

const statuses = [
  "Interested",
  "Applied",
  "Shortlisted",
  "Rejected",
  "Selected",
];
const auth = () => ({
  headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
});
const field = "w-full rounded-lg border border-slate-300 p-2";

function Tracker() {
  const [items, setItems] = useState([]);
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    api
      .get("/applications", auth())
      .then(({ data }) => {
        setItems(data.applications);
        setMessage(data.applications.length ? "" : "Nothing saved yet");
      })
      .catch(() => setMessage("Unable to load applications"));
  }, []);

  const change = (id, key, value) =>
    setItems((old) =>
      old.map((a) => (a._id === id ? { ...a, [key]: value } : a)),
    );

  const save = async ({ _id, status, notes, deadline }) => {
    try {
      await api.patch(
        `/applications/${_id}`,
        { status, notes, deadline },
        auth(),
      );
      setMessage("Changes saved");
    } catch {
      setMessage("Unable to save changes");
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Remove this application?")) return;
    try {
      await api.delete(`/applications/${id}`, auth());
      setItems((old) => old.filter((a) => a._id !== id));
    } catch {
      setMessage("Unable to remove");
    }
  };

  return (
    <Layout>
      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-5">
        {statuses.map((s) => (
          <div key={s} className="rounded-2xl bg-white p-4 shadow">
            <p className="text-sm text-slate-500">{s}</p>
            <p className="text-2xl font-bold text-indigo-600">
              {items.filter((a) => a.status === s).length}
            </p>
          </div>
        ))}
      </div>

      {message && <p className="mb-4 text-slate-500">{message}</p>}

      <div className="grid gap-4 md:grid-cols-2">
        {items.map((a) => (
          <article
            key={a._id}
            className="space-y-3 rounded-2xl bg-white p-5 shadow"
          >
            <h2 className="font-bold text-slate-800">
              {a.opportunity?.title || "Opportunity removed"}
            </h2>
            <select
              className={field}
              value={a.status}
              onChange={(e) => change(a._id, "status", e.target.value)}
            >
              {statuses.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            <input
              type="date"
              className={field}
              value={(a.deadline || a.opportunity?.deadline || "").slice(0, 10)}
              onChange={(e) => change(a._id, "deadline", e.target.value)}
            />
            <textarea
              className={field}
              placeholder="Personal notes"
              maxLength={1000}
              value={a.notes}
              onChange={(e) => change(a._id, "notes", e.target.value)}
            />
            <div className="flex justify-between">
              <button
                onClick={() => save(a)}
                className="rounded-lg bg-indigo-600 px-4 py-2 text-white"
              >
                Update
              </button>
              <button onClick={() => remove(a._id)} className="text-red-600">
                Remove
              </button>
            </div>
          </article>
        ))}
      </div>
    </Layout>
  );
}

export default Tracker;
