import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Layout from "../components/Layout";
import api from "../services/api";

const auth = () => ({
  headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
});
const sections = {
  matchingSkills: "Matching Skills",
  missingSkills: "Missing Skills",
  learningSuggestions: "What to Learn",
};

function OpportunityDetails() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [message, setMessage] = useState("Loading...");
  const [match, setMatch] = useState(null);
  const [matching, setMatching] = useState(false);
  const [matchError, setMatchError] = useState("");

  useEffect(() => {
    api
      .get(`/opportunities/${id}`, auth())
      .then(({ data }) => setItem(data.opportunity))
      .catch((error) =>
        setMessage(
          error.response?.data?.message || "Unable to connect to the server",
        ),
      );
  }, [id]);

  const checkMatch = async () => {
    setMatching(true);
    setMatchError("");
    try {
      const { data } = await api.post(`/ai/match/${id}`, {}, auth());
      setMatch(data.match);
    } catch (error) {
      setMatchError(
        error.response?.data?.message || "Unable to connect to the server",
      );
    } finally {
      setMatching(false);
    }
  };

  return (
    <Layout>
      <Link to="/opportunities" className="text-indigo-600">
        ← Back
      </Link>
      {!item ? (
        <p className="mt-4 text-slate-500">{message}</p>
      ) : (
        <article className="mt-4 max-w-3xl space-y-3 rounded-2xl bg-white p-6 shadow">
          <h2 className="text-2xl font-bold text-slate-800">{item.title}</h2>
          <p className="text-slate-600">
            {item.organization} · {item.location}
          </p>
          <p className="text-sm text-slate-500">
            {item.type} · {item.category} · Deadline:{" "}
            {new Date(item.deadline).toLocaleDateString("en-IN")}
          </p>
          <p className="whitespace-pre-line text-slate-700">
            {item.description}
          </p>
          <div className="flex flex-wrap gap-3">
            {item.link && (
              <a
                href={item.link}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-indigo-600 px-4 py-2 text-indigo-600"
              >
                Apply
              </a>
            )}
            <button
              onClick={checkMatch}
              disabled={matching}
              className="rounded-lg bg-indigo-600 px-4 py-2 text-white disabled:opacity-50"
            >
              {matching ? "Checking..." : "Check my match"}
            </button>
          </div>
          <p className="text-xs text-slate-500">
            This sends your resume text to Google Gemini.
          </p>
          {matchError && <p className="text-red-600">{matchError}</p>}
        </article>
      )}

      {match && (
        <div className="mt-4 max-w-3xl space-y-3">
          <div className="rounded-2xl bg-white p-6 shadow">
            <p className="text-slate-500">AI match estimate</p>
            <p className="text-4xl font-bold text-indigo-600">
              {match.matchScore}%
            </p>
          </div>
          {Object.entries(sections).map(([key, title]) => (
            <section key={key} className="rounded-2xl bg-white p-5 shadow">
              <h3 className="mb-2 font-bold text-indigo-600">{title}</h3>
              <ul className="list-disc space-y-1 pl-5 text-slate-700">
                {match[key].map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </Layout>
  );
}

export default OpportunityDetails;
