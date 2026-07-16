export default function LoadingSkeleton() {
  return (
    <div className="skeleton-dashboard" aria-busy="true" aria-label="Loading vehicle data">
      {[0, 1].map((i) => (
        <div key={i} className="skeleton-card">
          <div className="skeleton-row skeleton-row--header">
            <div className="skeleton-bubble" />
            <div className="skeleton-lines">
              <div className="skeleton-line skeleton-line--md" />
              <div className="skeleton-line skeleton-line--sm" />
            </div>
          </div>
          <div className="skeleton-line skeleton-line--lg" />
          <div className="skeleton-line skeleton-line--md" />
          <div className="skeleton-line skeleton-line--sm" />
        </div>
      ))}
      <div className="skeleton-card skeleton-card--wide">
        <div className="skeleton-row skeleton-row--header">
          <div className="skeleton-bubble" />
          <div className="skeleton-lines">
            <div className="skeleton-line skeleton-line--md" />
            <div className="skeleton-line skeleton-line--sm" />
          </div>
        </div>
        <div className="skeleton-block" />
      </div>
    </div>
  )
}
