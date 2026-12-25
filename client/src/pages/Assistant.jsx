import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import api from "../services/api";

const auth = () => ({
  headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
});
const field = "w-full rounded-lg border border-slate-300 bg-white p-3";

function Assistant() {
  const [items, setItems] = useState([]);
  const [type, setType] = useState("cover");
  const [opportunityId, setOpportunityId] = useState("");
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api
      .get("/opportunities", auth())
      .then(({ data }) => setItems(data.opportunities))
      .catch(() => setMessage("Unable to load opportunities"));
  }, []);

  const generate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setResult(null);
    try {
      const { data } = await api.post(
        "/ai/write",
        { type, opportunityId, text },
        auth(),
      );
      setResult(data);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to connect to the server",
      );
    } finally {
      setLoading(false);
    }
  };

  const copy = async () => {
    await navigator.clipboard.writeText(result.text);
    setMessage("Copied");
  };

  return (
    <Layout>
      <form
        onSubmit={generate}
        className="max-w-3xl space-y-3 rounded-2xl bg-white p-6 shadow"
      >
        <h2 className="text-xl font-bold text-slate-800">
          AI Application Assistant
        </h2>
        <select
          className={field}
          value={type}
          onChange={(e) => {
            setType(e.target.value);
            setResult(null);
          }}
        >
          <option value="cover">Cover letter</option>
          <option value="email">Application email</option>
          <option value="improve">Improve my description</option>
        </select>
        {type === "improve" ? (
          <textarea
            className={field}
            rows={6}
            maxLength={3000}
            required
            placeholder="Paste your description"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        ) : (
          <select
            className={field}
            required
            value={opportunityId}
            onChange={(e) => setOpportunityId(e.target.value)}
          >
            <option value="">Select opportunity</option>
            {items.map((o) => (
              <option key={o._id} value={o._id}>
                {o.title} - {o.organization}
              </option>
            ))}
          </select>
        )}
        <button
          disabled={loading}
          className="rounded-lg bg-indigo-600 px-5 py-3 text-white disabled:opacity-50"
        >
          {loading ? "Writing..." : "Generate"}
        </button>
        <p className="text-xs text-slate-500">
          Your text or resume is sent to Google Gemini. Review the draft before
          using it.
        </p>
        {message && <p className="text-slate-600">{message}</p>}
      </form>

      {result && (
        <div className="mt-4 max-w-3xl space-y-3 rounded-2xl bg-white p-6 shadow">
          <textarea
            className={field}
            rows={14}
            value={result.text}
            onChange={(e) => setResult({ ...result, text: e.target.value })}
          />
          <button
            onClick={copy}
            className="rounded-lg border border-indigo-600 px-4 py-2 text-indigo-600"
          >
            Copy
          </button>
          <ul className="list-disc pl-5 text-slate-600">
            {result.tips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </div>
      )}
    </Layout>
  );
}

export default Assistant;
