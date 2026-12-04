
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <div className="not-found-content">
        <span className="not-found-label">SHIPYARD / ERROR 404</span>

        <h1>
          LOST AT
          <br />
          <span>SEA.</span>
        </h1>

        <p>
          Looks like this destination doesn't exist.
          Let's get you back to discovering something great.
        </p>

        <Link href="/" className="not-found-button">
          Back to homepage <span>↗</span>
        </Link>
      </div>

      <div className="not-found-decoration">404</div>
    </main>
  );
}
