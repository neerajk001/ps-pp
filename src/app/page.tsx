import Link from "next/link";

type Feature = {
  title: string;
  description: string;
  icon: (props: { className?: string }) => React.ReactElement;
};

const FEATURES: Feature[] = [
  {
    title: "Courses & Satsang",
    description:
      "Guided spiritual courses, daily satsang, and curated teachings from the Gurukool tradition.",
    icon: BookIcon,
  },
  {
    title: "Events & Bookings",
    description:
      "Discover upcoming events, register in a tap, and get timely reminders on your device.",
    icon: CalendarIcon,
  },
  {
    title: "Podcasts & Media",
    description:
      "Listen to talks, watch recorded sessions, and revisit wisdom anytime, anywhere.",
    icon: HeadphonesIcon,
  },
  {
    title: "Sadhak Community",
    description:
      "Connect with fellow sadhaks, share media, and grow together in a safe, moderated space.",
    icon: CommunityIcon,
  },
];

export default function Home() {
  return (
    <div className="relative flex-1">
      {/* Decorative background gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[620px] bg-gradient-to-b from-saffron-soft/70 via-background to-background"
      />

      {/* Top nav */}
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 pt-6 sm:px-8 sm:pt-8">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="ParamSukh Gurukool" className="h-10 w-10 object-contain" />
          <span className="font-serif text-lg font-semibold tracking-tight text-foreground">
            ParamSukh Gurukool
          </span>
        </div>
        <Link
          href="/privacy-policy"
          className="hidden text-sm font-medium text-muted-foreground transition-colors hover:text-saffron-deep sm:inline-block"
        >
          Privacy Policy
        </Link>
      </nav>

      {/* Hero */}
      <header className="mx-auto w-full max-w-4xl px-5 pt-16 pb-12 text-center sm:px-8 sm:pt-24 sm:pb-16">
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background-alt/70 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-saffron-deep">
          <span className="h-1.5 w-1.5 rounded-full bg-saffron" />
          A Path to Inner Peace
        </span>

        <h1 className="mt-6 font-serif text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-6xl">
          Walk the ancient path,
          <br />
          <span className="text-saffron-deep">on your own device.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
          ParamSukh Gurukool brings timeless spiritual wisdom, guided courses,
          community satsang, and daily practice into one beautifully simple
          mobile experience.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <a
            href="#features"
            className="inline-flex h-12 items-center justify-center rounded-full bg-saffron-deep px-7 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-saffron"
          >
            See Features
          </a>
          <Link
            href="/privacy-policy"
            className="inline-flex h-12 items-center justify-center rounded-full border border-border bg-background px-7 text-sm font-semibold text-foreground transition-colors hover:border-saffron/50 hover:text-saffron-deep"
          >
            Read Privacy Policy
          </Link>
        </div>
      </header>

      {/* Features */}
      <section
        id="features"
        className="mx-auto w-full max-w-6xl scroll-mt-24 px-5 pb-20 sm:px-8 sm:pb-28"
      >
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-semibold tracking-tight text-green-deep sm:text-4xl">
            Everything a sadhak needs
          </h2>
          <p className="mt-4 text-base leading-7 text-muted-foreground">
            Thoughtfully built features to support your daily practice and
            deepen your connection with the tradition.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f) => (
            <FeatureCard
              key={f.title}
              title={f.title}
              description={f.description}
              Icon={f.icon}
            />
          ))}
        </div>
      </section>

      {/* Call to action */}
      <section className="mx-auto w-full max-w-5xl px-5 pb-24 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-green-soft/60 p-8 text-center sm:p-14">
          <Mandala
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 text-saffron/15"
          />
          <Mandala
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-14 -left-14 h-60 w-60 text-green-deep/10"
          />

          <h2 className="relative font-serif text-3xl font-semibold tracking-tight text-green-deep sm:text-4xl">
            Your practice, respectfully protected.
          </h2>
          <p className="relative mx-auto mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
            We take your privacy as seriously as your sadhana. Review how we
            collect, use, and safeguard your information.
          </p>
          <div className="relative mt-8 flex justify-center">
            <Link
              href="/privacy-policy"
              className="inline-flex h-12 items-center justify-center rounded-full bg-green-deep px-7 text-sm font-semibold text-white transition-colors hover:bg-green-deep/90"
            >
              View Privacy Policy
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:px-8">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="ParamSukh Gurukool" className="h-6 w-6 object-contain" />
            <span>
              © {new Date().getFullYear()} ParamSukh Gurukool. All rights
              reserved.
            </span>
          </div>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-saffron-deep"
            >
              Privacy Policy
            </Link>
            <a
              href="mailto:paramsukhonlinegurukultool@gmail.com"
              className="transition-colors hover:text-saffron-deep"
            >
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ---------- Presentational helpers ---------- */

function FeatureCard({
  title,
  description,
  Icon,
}: {
  title: string;
  description: string;
  Icon: (props: { className?: string }) => React.ReactElement;
}) {
  return (
    <div className="group rounded-2xl border border-border bg-background-alt/50 p-6 transition-all hover:-translate-y-0.5 hover:border-saffron/40 hover:bg-background-alt hover:shadow-sm">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-saffron-soft text-saffron-deep transition-colors group-hover:bg-saffron group-hover:text-white">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="mt-4 font-serif text-lg font-semibold text-foreground">
        {title}
      </h3>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        {description}
      </p>
    </div>
  );
}

/* ---------- Icons ---------- */

function BookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5V4.5Z" />
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    </svg>
  );
}

function CalendarIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </svg>
  );
}

function HeadphonesIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
      <path d="M4 14h3v6H5a1 1 0 0 1-1-1v-5ZM20 14h-3v6h2a1 1 0 0 0 1-1v-5Z" />
    </svg>
  );
}

function CommunityIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="9" cy="8" r="3" />
      <circle cx="17" cy="10" r="2.25" />
      <path d="M3 19c0-3 2.7-5 6-5s6 2 6 5" />
      <path d="M14.5 19c.2-2.1 1.7-3.5 4-3.5 1.4 0 2.5.5 2.5.5" />
    </svg>
  );
}

/* Minimal mandala-inspired SVG mark (matches privacy-policy page) */
function Mandala({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="20" cy="20" r="11" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="20" cy="20" r="3" fill="currentColor" />
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i * Math.PI) / 4;
        const x1 = 20 + Math.cos(angle) * 11;
        const y1 = 20 + Math.sin(angle) * 11;
        const x2 = 20 + Math.cos(angle) * 18;
        const y2 = 20 + Math.sin(angle) * 18;
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="currentColor"
            strokeWidth="1.2"
          />
        );
      })}
    </svg>
  );
}
