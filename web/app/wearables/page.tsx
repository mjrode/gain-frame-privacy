import type { Metadata } from "next";
import Link from "next/link";
import BlogNav from "@/components/BlogNav";
import BlogFonts from "@/components/BlogFonts";
import BlogScrollReveal from "@/components/BlogScrollReveal";
import PlatformDownloadLink from "@/components/PlatformDownloadLink";
import { SITE } from "@/lib/site";

const TITLE = "Fitness Trackers for Body Change: What Your Watch Can and Can't Tell You";
const DESCRIPTION =
  "How Apple Watch, WHOOP, Oura and Garmin data helps you lose fat or build muscle: which numbers matter, which mislead, and how to pair them with progress photos.";

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | GainFrame` },
  description: DESCRIPTION,
  alternates: { canonical: "/wearables/" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE.url}/wearables/`,
    type: "website",
    siteName: "GainFrame",
    images: [{ url: `${SITE.url}/assets/wearables/recovery-daily-read.webp` }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

type HubLink = { href: string; title: string; blurb: string };

const COMPARISONS: HubLink[] = [
  {
    href: "/blog/whoop-vs-oura/",
    title: "WHOOP vs Oura",
    blurb: "Strap or ring, for someone changing their body.",
  },
  {
    href: "/blog/whoop-vs-apple-watch/",
    title: "WHOOP vs Apple Watch",
    blurb: "Same recovery signals, very different price model.",
  },
  {
    href: "/blog/garmin-vs-apple-watch/",
    title: "Garmin vs Apple Watch",
    blurb: "Battery and Body Battery against apps and Apple Health.",
  },
  {
    href: "/blog/best-whoop-alternatives-for-lifters/",
    title: "Best WHOOP alternatives for lifters",
    blurb: "Recovery scores without the membership.",
  },
];

const METRICS: HubLink[] = [
  {
    href: "/blog/what-is-a-good-hrv/",
    title: "What is a good HRV?",
    blurb: "Ranges by age, and why your watch's number won't match a friend's.",
  },
  {
    href: "/blog/vo2-max-chart/",
    title: "VO2 max chart by age",
    blurb: "Where your watch's estimate sits, and what moves it.",
  },
  {
    href: "/blog/recovery-score-for-lifters/",
    title: "Recovery scores for lifters",
    blurb: "How to read a readiness number when you train with weights.",
  },
  {
    href: "/blog/best-smart-scales-apple-health/",
    title: "Smart scales that sync to Apple Health",
    blurb: "Weight and body fat trends next to everything else.",
  },
];

const STALLS: HubLink[] = [
  {
    href: "/blog/why-am-i-not-losing-weight/",
    title: "Why am I not losing weight? (when your watch says you should be)",
    blurb: "Five checks to run on your tracker data before you change anything.",
  },
  {
    href: "/blog/why-am-i-losing-inches-but-not-weight/",
    title: "Losing inches but not weight",
    blurb: "When the scale stalls and your body doesn't.",
  },
];

const hubStyles = `
.wr-hub-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 14px; margin: 20px 0 36px; }
.wr-hub-grid a { display: flex; flex-direction: column; gap: 6px; text-decoration: none; color: inherit; border: 1px solid var(--post-line); border-radius: 14px; padding: 16px 18px; background: var(--post-paper-bright); }
.wr-hub-grid a:hover, .wr-hub-grid a:focus-visible { border-color: currentColor; }
.wr-hub-grid .wr-hub-title { font-weight: 700; font-size: 1.02rem; line-height: 1.3; }
.wr-hub-grid .wr-hub-blurb { font-size: 0.92rem; line-height: 1.45; opacity: 0.75; }
.wr-signal-table td:first-child { white-space: nowrap; }
.wr-ask { border: 1px solid var(--post-line); border-radius: 16px; padding: 22px 22px 18px; margin: 40px 0 8px; background: var(--post-paper-bright); }
.wr-ask h3 { margin: 0 0 8px; }
.wr-ask p { margin: 0 0 14px; }
.wr-ask-button { display: inline-flex; align-items: center; gap: 6px; padding: 12px 20px; border-radius: 999px; background: #111; color: #fff !important; font-weight: 700; text-decoration: none; }
.wr-ask-note { font-size: 0.85rem; opacity: 0.7; margin-top: 10px !important; }
`;

const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: TITLE,
  description: DESCRIPTION,
  url: `${SITE.url}/wearables/`,
  hasPart: [...COMPARISONS, ...METRICS, ...STALLS].map((l) => ({
    "@type": "Article",
    name: l.title,
    url: `${SITE.url}${l.href}`,
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}/` },
    { "@type": "ListItem", position: 2, name: "Wearables", item: `${SITE.url}/wearables/` },
  ],
};

function HubGrid({ links }: { links: HubLink[] }) {
  return (
    <div className="wr-hub-grid">
      {links.map((l) => (
        <Link key={l.href} href={l.href}>
          <span className="wr-hub-title">{l.title}</span>
          <span className="wr-hub-blurb">{l.blurb}</span>
        </Link>
      ))}
    </div>
  );
}

export default function WearablesHubPage() {
  return (
    <>
      <BlogFonts />
      <link rel="stylesheet" href="/styles/blog-post-page.css" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="blog-post-page">
        <style dangerouslySetInnerHTML={{ __html: hubStyles }} />
        <BlogNav />
        <BlogScrollReveal />
        <main className="post-container">
          <header className="post-header">
            <h1>What Your Fitness Tracker Can and Can&apos;t Tell You About Your Body</h1>
          </header>
          <article className="post-body">
            <div className="post-callout post-quick-answer">
              <p>
                <strong>Quick answer:</strong> A fitness tracker is good at
                measuring what goes into a body change: sleep, heart rate
                variability, resting heart rate, training load and daily
                movement. It is weaker on calorie burn and on strain from
                lifting. No wrist or finger sensor can see the result, which
                is whether you are losing fat or gaining muscle. Progress
                photos measure that part.
              </p>
            </div>

            <p>
              You wear the watch every night. You close the rings. Your
              recovery score is green most mornings. And the mirror looks the
              same as it did in October.
            </p>
            <p>
              That gap is what this hub is about. An Apple Watch, WHOOP, Oura
              ring or Garmin records the inputs to a body change in detail.
              None of them can record the output. The guides below cover which
              device fits someone trying to lose fat or build muscle, what the
              numbers mean, and how to use them when progress stalls.
            </p>

            <h2>Which tracker numbers matter for losing fat or building muscle?</h2>
            <div className="post-table-wrapper scroll-reveal">
              <table className="post-table no-highlight wr-signal-table">
                <thead>
                  <tr>
                    <th>Signal</th>
                    <th>How well trackers measure it</th>
                    <th>What it tells you</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Sleep duration</td>
                    <td>Good</td>
                    <td>Short sleep slows recovery and makes the scale noisier through water retention.</td>
                  </tr>
                  <tr>
                    <td>HRV</td>
                    <td>Good overnight, against your own baseline</td>
                    <td>A drop below your normal range is an early sign you are under-recovered.</td>
                  </tr>
                  <tr>
                    <td>Resting heart rate</td>
                    <td>Good</td>
                    <td>A rise of several beats for days often means fatigue, illness or a hard training block.</td>
                  </tr>
                  <tr>
                    <td>Training volume</td>
                    <td>Workout time yes, sets and reps mostly no</td>
                    <td>Whether you actually trained. A lifting log (Hevy, Strong) tells you whether you progressed.</td>
                  </tr>
                  <tr>
                    <td>Calories burned</td>
                    <td>Rough</td>
                    <td>Useful as a trend. Risky if you eat back the number.</td>
                  </tr>
                  <tr>
                    <td>Strain (lifting)</td>
                    <td>Weak</td>
                    <td>Heart-rate strain undercounts heavy sets with long rests.</td>
                  </tr>
                  <tr>
                    <td>Body composition</td>
                    <td>Not measured</td>
                    <td>Needs a scale, a scan, or photos taken the same way each time.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2>Which tracker should you buy if you are changing your body?</h2>
            <p>
              The honest answer is usually the one you will wear every night.
              Sleep and HRV only work as a trend, and a trend needs months of
              unbroken data. These comparisons look at each device from the
              point of view of someone cutting, bulking or recomping.
            </p>
            <HubGrid links={COMPARISONS} />

            <h2>What do HRV, VO2 max and recovery scores actually mean?</h2>
            <p>
              Every brand puts its own name on the same handful of signals.
              Learn the signals and the brand names stop mattering.
            </p>
            <HubGrid links={METRICS} />

            <h2>What should you check when the data looks fine but your body isn&apos;t changing?</h2>
            <p>
              This is where tracker data earns its keep. A stall almost always
              has a cause hiding in the inputs: a calorie gap that closed, a
              week of five-hour nights, the same weights for a month.
            </p>
            <HubGrid links={STALLS} />

            <h2>How do you put tracker data next to your progress photos?</h2>
            <div className="post-inline-screenshot scroll-reveal">
              <img
                src="/assets/wearables/recovery-daily-read.webp"
                alt="GainFrame home screen showing a check-in photo with score, weight and body fat, above a recovery score of 74 built from sleep, HRV, resting heart rate, temperature, respiratory rate and strain"
                loading="lazy"
              />
              <p className="post-caption">
                A check-in photo, weight and body fat above a recovery score
                built from Apple Health data.
              </p>
            </div>
            <p>
              Your watch already writes most of these signals to Apple Health.
              The missing piece is a record of the outcome taken on the same
              days, so you can line the two up: the month your photos improved
              and what your sleep and training looked like that month, or the
              month they didn&apos;t.
            </p>
            <p>
              GainFrame does this on iPhone. It reads your Apple Health data
              into a daily recovery score, attaches
              each day&apos;s workouts to that day&apos;s photo, and scores the
              photos for body fat and muscle. When the photos stall, a stall
              check looks at your calorie gap, sleep, training volume, weight
              swings and check-in habit.
            </p>

            <aside className="wr-ask" data-cta-card-label="wearables_hub_v1">
              <h3>See your photos next to your watch data</h3>
              <p>
                Connect Apple Health, take a check-in photo, and GainFrame
                lines up your recovery and training with what changed.
              </p>
              <PlatformDownloadLink
                className="wr-ask-button"
                source="wearables_hub"
                campaign="web-wearables"
                content="wearables_hub_v1"
                androidLabel="Try the free web tool"
              >
                Get GainFrame <span aria-hidden="true">→</span>
              </PlatformDownloadLink>
              <p className="wr-ask-note">Free on iPhone · Works with Apple Health</p>
            </aside>
          </article>
        </main>
      </div>
    </>
  );
}
