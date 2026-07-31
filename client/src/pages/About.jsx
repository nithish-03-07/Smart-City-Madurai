import { useEffect, useState } from "react";
import { getAbout } from "../api.js";

export default function About() {
  const [city, setCity] = useState(null);

  useEffect(() => {
    getAbout().then(setCity);
  }, []);

  if (!city) return <p className="page-status">Loading city profile&hellip;</p>;

  return (
    <section className="page">
      <p className="page-eyebrow">About the City</p>
      <h1 className="page-title">{city.name}, {city.state}</h1>
      {city.image ? (
        <img src={city.image} alt={city.name} className="page-hero-image" />
      ) : (
        <div className="page-hero-image page-hero-image-empty" role="img" aria-label={`Photo of ${city.name} not added yet`}>
          <svg viewBox="0 0 24 24" width="40" height="40" aria-hidden="true">
            <path
              fill="currentColor"
              d="M21 19V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2ZM8.5 13.5l2.5 3 3.5-4.5 4.5 6H5l3.5-4.5Z"
            />
          </svg>
          <span>Add city photo</span>
        </div>
      )}
      <p className="page-lead">{city.summary}</p>

      <div className="about-grid">
        <div className="about-block">
          <h3>Known as</h3>
          <ul>
            {city.nicknames.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
        <div className="about-block">
          <h3>River</h3>
          <p>{city.river}</p>
        </div>
        <div className="about-block">
          <h3>Population</h3>
          <p>{city.population}</p>
        </div>
        <div className="about-block">
          <h3>History</h3>
          <p>{city.founded}</p>
        </div>
        <div className="about-block about-block-wide">
          <h3>Famous for</h3>
          <ul className="chip-list">
            {city.famousFor.map((f) => (
              <li key={f} className="chip">{f}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
