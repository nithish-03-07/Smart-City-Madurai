import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import GopuramMark from "../components/GopuramMark.jsx";
import KolamDivider from "../components/KolamDivider.jsx";
import DiyaLamps from "../components/DiyaLamps.jsx";
import { globalSearch } from "../api.js";

const quickLinks = [
  { to: "/places", label: "Tourist Places", desc: "Temples, palaces & landmarks" },
  { to: "/hospitals", label: "Hospitals", desc: "Government & private care" },
  { to: "/schools", label: "Education", desc: "Institutions across the city" },
  { to: "/emergency", label: "Emergency Contacts", desc: "Police, fire, ambulance" },
  { to: "/events", label: "City Events", desc: "Festivals & celebrations" },
];

export default function Home() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query.trim()) {
      setResults(null);
      return;
    }
    setLoading(true);
    const timer = setTimeout(() => {
      globalSearch(query).then((data) => {
        setResults(data);
        setLoading(false);
      });
    }, 250);
    return () => clearTimeout(timer);
  }, [query]);

  const totalResults = results
    ? Object.values(results).reduce((sum, arr) => sum + arr.length, 0)
    : 0;

  return (
    <>
      <section className="hero">
        <div className="hero-glow" />
        <DiyaLamps />
        <GopuramMark tiers={9} className="hero-mark" glow />
        <p className="hero-eyebrow">Madurai &middot; Tamil Nadu</p>
        <h1 className="hero-title">The Temple City, mapped for every citizen and visitor.</h1>
        <p className="hero-sub">
          One portal for tourist places, hospitals, Education, emergency contacts and city events &mdash;
          built as a database-free demo running entirely on JSON files.
        </p>
        <div className="hero-search">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search across the whole portal &mdash; e.g. &quot;temple&quot;, &quot;108&quot;, &quot;college&quot;"
          />
        </div>

        {query.trim() && (
          <div className="hero-results">
            {loading && <p className="hero-results-status">Searching&hellip;</p>}
            {!loading && totalResults === 0 && (
              <p className="hero-results-status">No matches for &ldquo;{query}&rdquo;.</p>
            )}
            {!loading && totalResults > 0 && (
              <ul className="hero-results-list">
                {Object.entries(results).map(([category, items]) =>
                  items.slice(0, 3).map((item) => (
                    <li key={`${category}-${item.id}`}>
                      <Link to={`/${category}`}>
                        <span className="hero-results-category">{category}</span>
                        {item.name || item.service}
                      </Link>
                    </li>
                  ))
                )}
              </ul>
            )}
          </div>
        )}
      </section>

      <KolamDivider />

      <section className="quick-links">
        <h2 className="section-heading">Explore the portal</h2>
        <div className="quick-links-grid">
          {quickLinks.map((q, i) => (
            <Link
              to={q.to}
              key={q.to}
              className="quick-link-card reveal-up"
              style={{ animationDelay: `${i * 90}ms` }}
            >
              <span className="quick-link-index">{String(i + 1).padStart(2, "0")}</span>
              <span className="quick-link-label">{q.label}</span>
              <span className="quick-link-desc">{q.desc}</span>
              <span className="quick-link-shine" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
