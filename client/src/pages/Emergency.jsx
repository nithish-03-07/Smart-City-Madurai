import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar.jsx";
import { getCollection } from "../api.js";

export default function Emergency() {
  const [items, setItems] = useState([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      getCollection("emergency", query).then(setItems);
    }, 200);
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <section className="page">
      <p className="page-eyebrow">Emergency Contacts</p>
      <h1 className="page-title">Numbers to keep on hand</h1>
      <SearchBar value={query} onChange={setQuery} placeholder="Search, e.g. police, ambulance, women..." />

      <div className="emergency-list">
        {items.map((e) => (
          <div className="emergency-row" key={e.id}>
            <div className="emergency-number">{e.number}</div>
            <div className="emergency-info">
              <p className="emergency-service">{e.service}</p>
              <p className="emergency-desc">{e.description}</p>
            </div>
            <span className="emergency-scope">{e.scope}</span>
          </div>
        ))}
        {items.length === 0 && <p className="page-status">No contacts match your search.</p>}
      </div>
    </section>
  );
}
