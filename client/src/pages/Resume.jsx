import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import api from "../services/api";

const auth = () => ({
  headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
});

function Resume() {
  const [file, setFile] = useState(null);
  const [savedName, setSavedName] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api
      .get("/resume", auth())
      .then(({ data }) => setSavedName(data.fileName))
      .catch(() => setMessage("Unable to load your resume"));
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("resume", file);
    setLoading(true);
    setMessage("");
    try {
      const { data } = await api.post("/resume", formData, auth());
      setSavedName(data.fileName);
      setMessage("Resume uploaded successfully");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to connect to the server",
      );
    } finally {
      setLoading(false);
    }
  };

  const remove = async () => {
    if (!window.confirm("Delete your resume?")) return;
    try {
      await api.delete("/resume", auth());
      setSavedName("");
      setMessage("Resume deleted");
    } catch {
      setMessage("Unable to delete resume");
    }
  };

  return (
    <Layout>
      <form
        onSubmit={submit}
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
        <button
          disabled={loading}
          className="block rounded-lg bg-indigo-600 px-5 py-3 text-white disabled:opacity-50"
        >
          {loading ? "Uploading..." : "Upload"}
        </button>
        {message && <p className="text-slate-600">{message}</p>}
      </form>
    </Layout>
  );
}

export default Resume;
