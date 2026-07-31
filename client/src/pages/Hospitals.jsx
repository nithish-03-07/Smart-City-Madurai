import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar.jsx";
import Card from "../components/Card.jsx";
import { getCollection } from "../api.js";

export default function Hospitals() {
  const [items, setItems] = useState([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      getCollection("hospitals", query).then(setItems);
    }, 200);
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <section className="page">
      <p className="page-eyebrow">Hospitals</p>
      <h1 className="page-title">Healthcare across the city</h1>
      <SearchBar value={query} onChange={setQuery} placeholder="Search hospitals, e.g. government, eye, cardiology..." />

      <div className="card-grid">
        {items.map((h) => (
          <Card
            key={h.id}
            image={h.image}
            eyebrow={h.type}
            title={h.name}
            meta={[
              ["Address", h.address],
              ["Phone", h.phone],
            ]}
          >
            {h.description}
          </Card>
        ))}
        {items.length === 0 && <p className="page-status">No hospitals match your search.</p>}
      </div>
    </section>
  );
}
