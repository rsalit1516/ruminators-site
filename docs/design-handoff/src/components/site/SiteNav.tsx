import Link from "next/link";

export function LogoMark({ size = 30 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 32 32" fill="none">
      <circle cx="16" cy="16" r="14" stroke="var(--primary)" strokeWidth="2.5" />
      <path d="M6 19c3 0 4-6 7-6s3 6 6 6 4-6 7-6" stroke="var(--foreground)" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

const LINKS = [
  { href: "#shows", label: "Shows" },
  { href: "#setlists", label: "Setlists" },
  { href: "#music", label: "Music" },
  { href: "#band", label: "Band" },
  { href: "#book", label: "Booking" },
];

/** Wraps on small screens. Swap in a hamburger sheet below md if preferred. */
export function SiteNav() {
  return (
    <nav aria-label="Main" className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-5 py-6 sm:px-8">
      <Link href="/" className="inline-flex items-center gap-2.5 font-display text-[26px] font-bold italic text-foreground no-underline hover:text-foreground">
        <LogoMark />
        the Ruminators
      </Link>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5 text-[15px] font-semibold">
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} className="text-foreground no-underline hover:text-coral-soft">
            {l.label}
          </a>
        ))}
        <Link
          href="/band"
          className="inline-flex min-h-11 items-center gap-2 rounded-md border border-input bg-card px-4 text-foreground no-underline hover:text-foreground hover:border-subtle-foreground"
        >
          <LockIcon />
          Band login
        </Link>
      </div>
    </nav>
  );
}
