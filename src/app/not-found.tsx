export const metadata = { title: "Page not found", description: "This page is unavailable. Explore Cinmach’s work and services.", robots: { index: false } };

import Link from "next/link";
import { Icon } from "@/components/Icon";

export default function NotFound() {
  return (
    <section className="page-head">
      <div className="wrap not-found">
        <span className="timecode">ERROR 404 · 00:00:00:00</span>
        <h1 className="d-xl">This scene <em>was cut.</em></h1>
        <p className="lead">The page you’re looking for doesn’t exist or has moved.</p>
        <div className="hero-actions">
          <Link className="btn btn-primary btn-xl" href="/">Back to home <Icon name="arrow" /></Link>
          <Link className="btn btn-secondary btn-xl" href="/work">See our work</Link>
        </div>
      </div>
    </section>
  );
}
