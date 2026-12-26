import Link from "next/link";

export default function NotFound() {
  return (
    <main className="case-study-page">
      <header className="case-study-header">
        <Link className="wordmark" href="/#top">
          CodeWithShivank
        </Link>
        <Link className="text-link ink-link" href="/#work">
          Back to work <span aria-hidden="true">↗</span>
        </Link>
      </header>

      <article className="case-study-content">
        <p className="eyebrow">404 / Not found</p>
        <h1>This page isn&apos;t here.</h1>
        <p className="case-study-lede">
          The link may have moved or been mistyped. You can head back to the
          portfolio home page or browse selected projects.
        </p>

        <div className="case-study-actions">
          <Link className="button button-dark" href="/">
            Return home <span aria-hidden="true">→</span>
          </Link>
          <Link className="text-link ink-link" href="/#work">
            View selected work <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </article>
    </main>
  );
}
