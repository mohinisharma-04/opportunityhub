import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Layout from "../components/Layout";
import api from "../services/api";

function OpportunityDetails() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    const token = localStorage.getItem("token");
    api
      .get(`/opportunities/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(({ data }) => setItem(data.opportunity))
      .catch((error) =>
        setMessage(
          error.response?.data?.message || "Unable to connect to the server",
        ),
      );
  }, [id]);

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
          {item.link && (
            <a
              href={item.link}
              target="_blank"
              rel="noreferrer"
              className="inline-block rounded-lg bg-indigo-600 px-4 py-2 text-white"
            >
              Apply
            </a>
          )}
        </article>
      )}
    </Layout>
  );
}

export default OpportunityDetails;
