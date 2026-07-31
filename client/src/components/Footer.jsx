import KolamDivider from "./KolamDivider.jsx";

export default function Footer() {
  return (
    <footer className="site-footer">
      <KolamDivider className="kolam-divider-footer" />
      <div className="site-footer-inner">
        <p className="footer-line">
          Smart City Madurai &mdash; a mini-project portal built with React, Node.js/Express and JSON file storage (no database).
        </p>
        <p className="footer-meta">Data compiled for demonstration purposes. Verify emergency numbers and timings before relying on them.</p>
      </div>
    </footer>
  );
}
