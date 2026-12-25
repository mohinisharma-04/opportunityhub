import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import api from "../services/api";

const auth = () => ({
  headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
});
const sections = {
  strengths: "Strengths",
  weaknesses: "Weaknesses",
  missingSkills: "Missing Skills",
  improvements: "Improvements",
};
const primary =
  "rounded-lg bg-indigo-600 px-5 py-3 text-white disabled:opacity-50";

function Resume() {
  const [file, setFile] = useState(null);
  const [savedName, setSavedName] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState("");
  const [analysis, setAnalysis] = useState(null);

  useEffect(() => {
    api
      .get("/resume", auth())
      .then(({ data }) => setSavedName(data.fileName))
      .catch(() => setMessage("Unable to load your resume"));
  }, []);

  const run = async (label, action) => {
    setBusy(label);
    setMessage("");
    try {
      await action();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to connect to the server",
      );
    } finally {
      setBusy("");
    }
  };

  const upload = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("resume", file);
    run("upload", async () => {
      const { data } = await api.post("/resume", formData, auth());
      setSavedName(data.fileName);
      setAnalysis(null);
      setMessage("Resume uploaded successfully");
    });
  };

  const remove = () => {
    if (!window.confirm("Delete your resume?")) return;
    run("delete", async () => {
      await api.delete("/resume", auth());
      setSavedName("");
      setAnalysis(null);
      setMessage("Resume deleted");
    });
  };

  const analyze = () =>
    run("analyze", async () => {
      const { data } = await api.post("/ai/analyze", {}, auth());
      setAnalysis(data.analysis);
    });

  return (
    <Layout>
      <form
        onSubmit={upload}
        className="max-w-xl space-y-4 rounded-2xl bg-white p-6 shadow"
      >
        <h2 className="text-xl font-bold text-slate-800">Your Resume</h2>
        <div className="flex items-center justify-between gap-3 rounded-lg bg-slate-100 p-3 text-slate-700">
          <span>
            {savedName
              ? `Current resume: ${savedName}`
              : "No resume uploaded yet"}
          </span>
          {savedName && (
            <button type="button" onClick={remove} className="text-red-600">
              Delete
            </button>
          )}
        </div>
        <p className="text-sm text-slate-500">
          PDF only, maximum 2 MB. A new upload replaces the old one.
        </p>
        <input
          type="file"
          accept="application/pdf"
          required
          onChange={(e) => setFile(e.target.files[0])}
        />
        <div className="flex flex-wrap gap-3">
          <button disabled={!!busy} className={primary}>
            {busy === "upload" ? "Uploading..." : "Upload"}
          </button>
          <button
            type="button"
            onClick={analyze}
            disabled={!savedName || !!busy}
            className={primary}
          >
            {busy === "analyze" ? "Analyzing..." : "Analyze with AI"}
          </button>
        </div>
        <p className="text-xs text-slate-500">
          Analyzing sends your resume text to Google Gemini.
        </p>
        {message && <p className="text-slate-600">{message}</p>}
      </form>

      {analysis && (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {Object.entries(sections).map(([key, title]) => (
            <section key={key} className="rounded-2xl bg-white p-5 shadow">
              <h3 className="mb-2 font-bold text-indigo-600">{title}</h3>
              <ul className="list-disc space-y-1 pl-5 text-slate-700">
                {analysis[key].map((point) => (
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

export default Resume;
