import Link from "next/link";
import { Icon } from "@/components/Icon";

export default function NotFound() {
  return (
    <main className="page-hero not-found" id="main-content">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="container page-hero-inner">
        <p className="eyebrow eyebrow-dark">Error 404</p>
        <h1>This page doesn't exist.</h1>
        <p className="page-hero-intro">It may have been moved or removed. Let's get you back on track.</p>
        <div className="hero-actions">
          <Link className="button button-primary button-lg" href="/">
            Back to home <Icon name="arrow" size={18} />
          </Link>
          <Link className="button button-ghost button-lg" href="/contact">
            Contact us
          </Link>
        </div>
      </div>
    </main>
  );
}
