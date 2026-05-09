import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — ParamSukh Gurukool",
  description:
    "Privacy Policy for the ParamSukh Gurukool mobile application. Learn how we collect, use, and safeguard your personal information.",
  alternates: { canonical: "/privacy-policy" },
};

const EFFECTIVE_DATE = "November 9, 2025";
const LAST_UPDATED = "November 9, 2025";
const CONTACT_EMAIL = "paramsukhonlinegurukultool@gmail.com";

type Section = {
  id: string;
  title: string;
};

const SECTIONS: Section[] = [
  { id: "information-we-collect", title: "1. Information We Collect" },
  { id: "how-we-use", title: "2. How We Use Your Information" },
  { id: "media-community", title: "3. Media & Community Features" },
  { id: "notifications", title: "4. Notifications" },
  { id: "third-party", title: "5. Third-Party Services" },
  { id: "data-security", title: "6. Data Security" },
  { id: "user-rights", title: "7. User Rights & Data Deletion" },
  { id: "contact-us", title: "8. Contact Us" },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="relative flex-1">
      {/* Decorative background gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-gradient-to-b from-saffron-soft/70 via-background to-background"
      />

      {/* Header / Hero */}
      <header className="mx-auto w-full max-w-3xl px-5 pt-14 pb-10 sm:px-8 sm:pt-20 sm:pb-12">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="ParamSukh Gurukool" className="h-12 w-12 object-contain" />
          <span className="text-sm font-medium tracking-[0.22em] text-saffron-deep uppercase">
            ParamSukh Gurukool
          </span>
        </div>

        <h1 className="mt-6 font-serif text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
          Privacy Policy
        </h1>

        <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">
          We value your privacy and are committed to protecting your personal
          information. This policy explains how we collect, use, and safeguard
          your data when you use our mobile application and related services.
        </p>

        <dl className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <MetaPill label="Effective Date" value={EFFECTIVE_DATE} />
          <MetaPill label="Last Updated" value={LAST_UPDATED} />
        </dl>
      </header>

      {/* Main content */}
      <main className="mx-auto w-full max-w-3xl px-5 pb-24 sm:px-8">
        {/* Table of contents */}
        <nav
          aria-label="Table of contents"
          className="mb-12 rounded-2xl border border-border bg-background-alt/60 p-5 sm:p-6"
        >
          <h2 className="font-serif text-lg font-semibold text-green-deep">
            Contents
          </h2>
          <ol className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="text-muted-foreground transition-colors hover:text-saffron-deep"
                >
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="space-y-14">
          {/* Section 1 */}
          <Section id="information-we-collect" title="1. Information We Collect">
            <p>
              To provide a better user experience and app functionality, we may
              collect the following information:
            </p>

            <SubSection title="Personal Information">
              <ul className="list-disc space-y-1.5 pl-6 marker:text-saffron">
                <li>Name</li>
                <li>Phone number</li>
                <li>Email address</li>
                <li>Profile information provided by the user</li>
              </ul>
            </SubSection>

            <SubSection title="Authentication Information">
              <p>
                We collect phone numbers to securely authenticate users through
                SMS One-Time Passwords (OTP).
              </p>
            </SubSection>

            <SubSection title="Usage Information">
              <p>We may collect app usage details such as:</p>
              <ul className="mt-2 list-disc space-y-1.5 pl-6 marker:text-saffron">
                <li>Features accessed</li>
                <li>Time spent in the app</li>
                <li>Crash reports and performance diagnostics</li>
              </ul>
            </SubSection>

            <SubSection title="Device Information">
              <p>We may collect limited device-related information including:</p>
              <ul className="mt-2 list-disc space-y-1.5 pl-6 marker:text-saffron">
                <li>Device model</li>
                <li>Operating system version</li>
                <li>Unique device identifiers</li>
              </ul>
            </SubSection>
          </Section>

          {/* Section 2 */}
          <Section id="how-we-use" title="2. How We Use Your Information">
            <p>We use collected information for the following purposes:</p>
            <ul className="list-disc space-y-1.5 pl-6 marker:text-saffron">
              <li>User authentication and account security</li>
              <li>
                Providing access to courses, events, podcasts, and community
                features
              </li>
              <li>Managing bookings, registrations, and app activities</li>
              <li>Sending important notifications and updates</li>
              <li>Improving app performance, stability, and user experience</li>
              <li>Responding to support requests and inquiries</li>
            </ul>
          </Section>

          {/* Section 3 */}
          <Section id="media-community" title="3. Media & Community Features">
            <p>
              Our app may allow users to interact with media and community
              content.
            </p>

            <SubSection title="User Uploaded Content">
              <p>
                Users may upload photos, videos, or media content in community
                groups or event sections. Uploaded content may be visible to
                authorized users or app administrators based on the app
                functionality.
              </p>
            </SubSection>

            <SubSection title="External Media">
              <p>
                The app may display embedded external content such as YouTube
                videos. Interaction with external media may be subject to the
                privacy policies of third-party providers.
              </p>
            </SubSection>

            <SubSection title="Camera & Storage Access">
              <p>
                Camera and storage permissions are requested only when users
                choose to upload media or profile images.
              </p>
            </SubSection>
          </Section>

          {/* Section 4 */}
          <Section id="notifications" title="4. Notifications">
            <p>
              We may use notifications to provide important updates and
              information.
            </p>

            <SubSection title="Push Notifications">
              <p>Notifications may include:</p>
              <ul className="mt-2 list-disc space-y-1.5 pl-6 marker:text-saffron">
                <li>Event updates</li>
                <li>Community activity</li>
                <li>Announcements</li>
                <li>Booking confirmations</li>
                <li>App-related updates</li>
              </ul>
              <p className="mt-3">
                Users can disable notifications anytime through device settings.
              </p>
            </SubSection>

            <SubSection title="SMS Notifications">
              <p>
                Phone numbers may be used to send OTP verification messages and
                important account-related alerts.
              </p>
            </SubSection>
          </Section>

          {/* Section 5 */}
          <Section id="third-party" title="5. Third-Party Services">
            <p>
              We may use trusted third-party services to support app
              functionality, including:
            </p>
            <ul className="list-disc space-y-1.5 pl-6 marker:text-saffron">
              <li>SMS OTP providers</li>
              <li>Cloud hosting and storage services</li>
              <li>Analytics and crash reporting tools</li>
              <li>Media hosting services</li>
              <li>Payment or donation gateways (if applicable)</li>
            </ul>
            <p>
              These services may process limited user data only for providing
              app-related functionality and services.
            </p>
          </Section>

          {/* Section 6 */}
          <Section id="data-security" title="6. Data Security">
            <p>
              We take reasonable security measures to protect your personal
              information through secure servers, protected APIs, and encrypted
              communications where applicable.
            </p>
            <p>
              However, no method of electronic transmission or storage is
              completely secure, and we cannot guarantee absolute security.
            </p>
          </Section>

          {/* Section 7 */}
          <Section id="user-rights" title="7. User Rights & Data Deletion">
            <p>Users have the right to:</p>
            <ul className="list-disc space-y-1.5 pl-6 marker:text-saffron">
              <li>Access and update their profile information</li>
              <li>Request account deletion</li>
              <li>Request deletion of associated personal data</li>
            </ul>
            <p>
              Data deletion requests can be submitted through the app or by
              contacting us directly at{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-medium text-saffron-deep underline decoration-saffron/40 underline-offset-4 hover:decoration-saffron-deep"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </Section>

          {/* Section 8 */}
          <Section id="contact-us" title="8. Contact Us">
            <p>
              If you have any questions or concerns regarding this Privacy
              Policy or your data, please contact us:
            </p>

            <div className="rounded-2xl border border-border bg-green-soft/50 p-5 sm:p-6">
              <dl className="space-y-2 text-sm sm:text-base">
                <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
                  <dt className="font-medium text-green-deep">Email:</dt>
                  <dd>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="font-medium text-saffron-deep underline decoration-saffron/40 underline-offset-4 hover:decoration-saffron-deep"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </dd>
                </div>
                <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
                  <dt className="font-medium text-green-deep">
                    Company / App Name:
                  </dt>
                  <dd>ParamSukh Gurukool</dd>
                </div>
              </dl>
            </div>
          </Section>
        </article>

        {/* Footer */}
        <footer className="mt-20 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} ParamSukh Gurukool. All rights
            reserved.
          </p>
          <p className="mt-2">
            <Link
              href="/"
              className="text-saffron-deep underline decoration-saffron/40 underline-offset-4 hover:decoration-saffron-deep"
            >
              Return to home
            </Link>
          </p>
        </footer>
      </main>
    </div>
  );
}

/* ---------- Presentational helpers ---------- */

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-24 space-y-4 text-[15.5px] leading-7 text-foreground/90 sm:text-base"
    >
      <h2
        id={`${id}-heading`}
        className="flex items-center gap-3 font-serif text-2xl font-semibold tracking-tight text-green-deep sm:text-3xl"
      >
        <span
          aria-hidden="true"
          className="h-2 w-2 shrink-0 rounded-full bg-saffron"
        />
        <span>{title}</span>
      </h2>
      <div className="space-y-4 [&>p]:text-muted-foreground">{children}</div>
    </section>
  );
}

function SubSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <h3 className="font-serif text-lg font-semibold text-foreground sm:text-xl">
        {title}
      </h3>
      <div className="space-y-2 text-muted-foreground">{children}</div>
    </div>
  );
}

function MetaPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-border bg-background-alt/70 px-4 py-3">
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-saffron" />
      <div className="flex flex-col">
        <dt className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
          {label}
        </dt>
        <dd className="text-sm font-semibold text-foreground">{value}</dd>
      </div>
    </div>
  );
}

/* Minimal mandala-inspired SVG mark */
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
