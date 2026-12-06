import Link from "next/link";

export default function NotFound() {
  return (
    <main
      id="main"
      className="relative flex min-h-screen items-center"
      style={{ backgroundColor: "var(--bg-primary)" }}
    >
      <div className="mx-auto w-full max-w-6xl px-6 py-24">
        <div className="mb-10 flex items-center gap-3">
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              color: "var(--accent-orange)",
              letterSpacing: "1px",
            }}
          >
            Error 404
          </span>
          <span className="h-px w-10" style={{ backgroundColor: "var(--border)" }} />
        </div>

        <p
          aria-hidden="true"
          className="mb-4"
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 800,
            fontSize: "clamp(88px, 24vw, 220px)",
            lineHeight: 0.9,
            letterSpacing: "-0.04em",
            color: "var(--accent-orange)",
          }}
        >
          404
        </p>
        <h1
          className="mb-4 max-w-2xl"
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: "clamp(28px, 6vw, 48px)",
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
          }}
        >
          This page is not here.
        </h1>
        <p
          className="mb-10 max-w-md text-base leading-7"
          style={{ fontFamily: "var(--font-body)", color: "var(--text-muted)" }}
        >
          The link may be old, or the address has a typo. The home page has everything.
        </p>
        <Link
          href="/"
          className="btn-accent inline-flex rounded-md px-6 py-3 text-sm"
          style={{ fontFamily: "var(--font-body)", fontWeight: 500 }}
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}
