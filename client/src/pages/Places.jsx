import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar.jsx";
import Card from "../components/Card.jsx";
import { getCollection } from "../api.js";

export default function Places() {
  const [items, setItems] = useState([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      getCollection("places", query).then(setItems);
    }, 200);
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <section className="page">
      <p className="page-eyebrow">Tourist Places</p>
      <h1 className="page-title">Temples, palaces &amp; landmarks of Madurai</h1>
      <SearchBar value={query} onChange={setQuery} placeholder="Search places, e.g. temple, palace, dam..." />

      <div className="card-grid">
        {items.map((p) => (
          <Card
            key={p.id}
            image={p.image}
            eyebrow={p.category}
            title={p.name}
            meta={[
              ["Location", p.location],
              ["Timings", p.timings],
              ["Entry fee", p.entryFee],
            ]}
          >
            {p.description}
          </Card>
        ))}
        {items.length === 0 && <p className="page-status">No places match your search.</p>}
      </div>
    </section>
  );
}
