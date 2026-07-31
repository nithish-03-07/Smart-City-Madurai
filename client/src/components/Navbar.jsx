import { NavLink } from "react-router-dom";
import GopuramMark from "./GopuramMark.jsx";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About City" },
  { to: "/places", label: "Places" },
  { to: "/hospitals", label: "Hospitals" },
  { to: "/schools", label: "Education" },
  { to: "/emergency", label: "Emergency" },
  { to: "/events", label: "Events" },
  { to: "/complaints", label: "Complaints" },
];

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <NavLink to="/" className="brand" end>
          <GopuramMark tiers={5} className="brand-mark" />
          <span className="brand-text">
            <span className="brand-eyebrow">Smart City Portal</span>
            <span className="brand-title">Madurai</span>
          </span>
        </NavLink>
        <nav className="site-nav">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) => "site-nav-link" + (isActive ? " is-active" : "")}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
