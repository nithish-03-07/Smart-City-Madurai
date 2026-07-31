export default function Card({ image, eyebrow, title, children, meta = [] }) {
  return (
    <article className="info-card">
      {image ? (
        <div className="info-card-image">
          <img src={image} alt={title} loading="lazy" />
        </div>
      ) : (
        <div className="info-card-image info-card-image-empty" role="img" aria-label={`Photo of ${title} not added yet`}>
          <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
            <path
              fill="currentColor"
              d="M21 19V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2ZM8.5 13.5l2.5 3 3.5-4.5 4.5 6H5l3.5-4.5Z"
            />
          </svg>
          <span>Add photo</span>
        </div>
      )}
      <div className="info-card-body">
        {eyebrow && <p className="info-card-eyebrow">{eyebrow}</p>}
        <h3 className="info-card-title">{title}</h3>
        {children && <p className="info-card-text">{children}</p>}
        {meta.length > 0 && (
          <dl className="info-card-meta">
            {meta.map(
              ([label, value]) =>
                value && (
                  <div key={label} className="info-card-meta-row">
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                )
            )}
          </dl>
        )}
      </div>
    </article>
  );
}
