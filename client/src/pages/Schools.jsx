import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar.jsx";
import Card from "../components/Card.jsx";
import { getCollection } from "../api.js";

export default function Schools() {
  const [items, setItems] = useState([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      getCollection("schools", query).then(setItems);
    }, 200);
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <section className="page">
      <p className="page-eyebrow">Education</p>
      <h1 className="page-title">Education across Madurai</h1>
      <SearchBar value={query} onChange={setQuery} placeholder="Search institutions, e.g. engineering, women's college..." />

      <div className="card-grid">
        {items.map((s) => (
          <Card
            key={s.id}
            image={s.image}
            eyebrow={s.type}
            title={s.name}
            meta={[
              ["Address", s.address],
              ["Established", s.established],
            ]}
          >
            {s.description}
          </Card>
        ))}
        {items.length === 0 && <p className="page-status">No institutions match your search.</p>}
      </div>
    </section>
  );
}
