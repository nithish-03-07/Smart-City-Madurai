import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar.jsx";
import Card from "../components/Card.jsx";
import { getCollection } from "../api.js";

export default function Events() {
  const [items, setItems] = useState([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      getCollection("events", query).then(setItems);
    }, 200);
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <section className="page">
      <p className="page-eyebrow">City Events</p>
      <h1 className="page-title">Festivals &amp; celebrations</h1>
      <SearchBar value={query} onChange={setQuery} placeholder="Search events, e.g. float, chithirai..." />

      <div className="card-grid">
        {items.map((e) => (
          <Card
            key={e.id}
            image={e.image}
            eyebrow={e.month}
            title={e.name}
            meta={[["Venue", e.venue]]}
          >
            {e.description}
          </Card>
        ))}
        {items.length === 0 && <p className="page-status">No events match your search.</p>}
      </div>
    </section>
  );
}
