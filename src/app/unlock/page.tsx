import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Enter password",
  robots: { index: false, follow: false },
};

export default async function UnlockPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; error?: string }>;
}) {
  const { next = "/", error } = await searchParams;

  return (
    <div className="wrap" style={{ minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "var(--space-24) var(--gutter)" }}>
      <div style={{ width: "100%", maxWidth: 360 }}>
        <p className="eyebrow muted" style={{ marginBottom: "var(--space-3)" }}>Private preview</p>
        <h1 className="d-sm" style={{ marginBottom: "var(--space-6)" }}>Enter password</h1>
        <form method="POST" action="/api/unlock" style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
          <input type="hidden" name="next" value={next} />
          <input
            type="password"
            name="password"
            inputMode="numeric"
            autoFocus
            required
            placeholder="Password"
            style={{
              height: "var(--control-lg)",
              padding: "0 var(--space-4)",
              borderRadius: "var(--radius-sm)",
              border: "1px solid var(--line-control)",
              fontFamily: "var(--font-text)",
              fontSize: 16,
            }}
          />
          {error ? (
            <p style={{ color: "var(--danger)", fontSize: 14, margin: 0 }}>Incorrect password. Try again.</p>
          ) : null}
          <button type="submit" className="btn" style={{ background: "var(--accent)", color: "var(--on-accent)" }}>
            Continue
          </button>
        </form>
      </div>
    </div>
  );
}
