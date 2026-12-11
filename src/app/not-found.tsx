import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="section not-found-section">
      <div className="container not-found-content">
        <span className="not-found-code">404</span>
        <div className="eyebrow"><span className="eyebrow-dot" /> PAGE NOT FOUND</div>
        <h1>This page isn’t <span>available.</span></h1>
        <p>The link may be outdated, or the page may have moved.</p>
        <Link className="button button-primary" href="/">
          Return Home <ArrowRight size={17} />
        </Link>
      </div>
    </section>
  );
}
