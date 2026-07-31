import { useEffect, useState } from "react";
import { getCollection, submitComplaint } from "../api.js";

const categories = ["Roads", "Water Supply", "Electricity", "Sanitation", "Public Safety", "Other"];

export default function Complaints() {
  const [form, setForm] = useState({ name: "", category: categories[0], description: "" });
  const [status, setStatus] = useState(null);
  const [complaints, setComplaints] = useState([]);

  function loadComplaints() {
    getCollection("complaints").then(setComplaints);
  }

  useEffect(() => {
    loadComplaints();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("saving");
    try {
      await submitComplaint(form);
      setForm({ name: "", category: categories[0], description: "" });
      setStatus("success");
      loadComplaints();
    } catch (err) {
      setStatus("error");
    }
  }

  return (
    <section className="page">
      <p className="page-eyebrow">Citizen Complaints</p>
      <h1 className="page-title">Report a civic issue</h1>
      <p className="page-lead">
        This demo writes complaints to a JSON file on the server (<code>server/data/complaints.json</code>) so they
        persist between visits &mdash; a simple stand-in for a real database table.
      </p>

      <form className="complaint-form" onSubmit={handleSubmit}>
        <label>
          Your name (optional)
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Anonymous"
          />
        </label>
        <label>
          Category
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </label>
        <label>
          Description
          <textarea
            required
            rows={4}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Describe the issue and its location..."
          />
        </label>
        <button type="submit" disabled={status === "saving"}>
          {status === "saving" ? "Submitting..." : "Submit complaint"}
        </button>
        {status === "success" && <p className="form-status form-status-ok">Complaint submitted.</p>}
        {status === "error" && <p className="form-status form-status-error">Something went wrong. Try again.</p>}
      </form>

      <h2 className="section-heading">Recent complaints</h2>
      <div className="complaint-list">
        {complaints.length === 0 && <p className="page-status">No complaints submitted yet.</p>}
        {[...complaints].reverse().map((c) => (
          <div key={c.id} className="complaint-row">
            <span className="complaint-category">{c.category}</span>
            <p className="complaint-desc">{c.description}</p>
            <span className="complaint-meta">{c.name} &middot; {new Date(c.createdAt).toLocaleDateString()}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
