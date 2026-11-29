import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <div className="not-found-card">
        <span className="eyebrow">ERROR 404</span>
        <h1>This page does not exist</h1>
        <p>
          The link may be out of date, or the folder was renamed. Head back to the hub and pick a
          section from the sidebar.
        </p>
        <div className="not-found-actions">
          <Link className="primary-btn" href="/">
            Back to the hub
          </Link>
          <Link className="secondary-btn" href="/materials">
            Browse study materials
          </Link>
        </div>
      </div>
    </main>
  );
}
