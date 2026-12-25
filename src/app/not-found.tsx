import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container not-found">
      <span className="not-found-code" aria-hidden="true">404</span>
      <span className="eyebrow no-rule" style={{ marginTop: 8 }}><Compass size={14} aria-hidden="true" /> Off the network</span>
      <h1>This page seems to have dropped out of coverage.</h1>
      <p>The link may have moved, or the plan may no longer be in the catalog. Try the plan explorer instead — there are plenty of other connections.</p>
      <div className="not-found-actions">
        <Link href="/plans/" className="btn btn-primary">Browse all plans <ArrowRight size={16} aria-hidden="true" /></Link>
        <Link href="/" className="btn btn-outline">Back to home</Link>
      </div>
    </div>
  );
}
