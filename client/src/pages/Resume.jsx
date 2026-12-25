import { useState } from "react";
import Layout from "../components/Layout";
import api from "../services/api";

function Resume() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("resume", file);
    setLoading(true);
    setMessage("");
    try {
      const token = localStorage.getItem("token");
      const { data } = await api.post("/resume", formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessage(
        `Uploaded ${data.fileName} (${data.characters} characters extracted)`,
      );
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to connect to the server",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <form
        onSubmit={submit}
        className="max-w-xl space-y-4 rounded-2xl bg-white p-6 shadow"
      >
        <h2 className="text-xl font-bold text-slate-800">Upload Resume</h2>
        <p className="text-sm text-slate-500">PDF only, maximum 2 MB</p>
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
