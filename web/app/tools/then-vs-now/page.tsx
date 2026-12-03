import type { Metadata } from "next";
import BlogNav from "@/components/BlogNav";
import { SITE } from "@/lib/site";
import ThenVsNowClient from "./ThenVsNowClient";
import ThenVsNowSample from "./ThenVsNowSample";

const PAGE_PATH = "/tools/then-vs-now/";
const PAGE_URL = `${SITE.url}${PAGE_PATH}`;

/* Targets body-transformation and progress-pic searches year round, plus the
 * December "fitness wrapped" / "gym wrapped" peak through the Year in Frames
 * card. /tools/progress-photo-compare/ stays the local-only side-by-side
 * maker; the two pages link to each other. */
const TITLE = "Then vs Now: Body Transformation Check and Your Year in Frames";
const DESCRIPTION =
  "Free then vs now body transformation check. Add 2 to 12 progress photos, get an AI read of what changed, and download a Year in Frames recap card for your fitness wrapped.";

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | GainFrame` },
  description: DESCRIPTION,
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    url: PAGE_URL,
    siteName: "GainFrame",
    images: [{ url: SITE.ogImage }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [SITE.ogImage],
  },
};

const FAQS = [
  {
    q: "How do I make a fitness wrapped with my progress photos?",
    a: "Add 2 to 12 progress photos from the year, check the month on each one, and press Make my recap. You get a 4:5 Year in Frames image with every photo in date order, the time span, and your weight change if you entered it. Share it straight from your phone or download the PNG.",
  },
  {
    q: "How does the then vs now AI read work?",
    a: "Your oldest and newest photo are sent to an AI model that compares visible fat change around the waist and midsection, and whether muscle shape held or grew in the shoulders, arms, chest and legs. It returns the visible changes, a confidence level and three next steps that fit your goal. The photos in between only go on your recap card.",
  },
  {
    q: "How much can a body change in 3, 6 or 12 months?",
    a: "As rough rules of thumb, a sustainable fat-loss pace is often put at 0.5 to 1% of body weight a week, and new lifters can add roughly 0.5 to 1 kg of muscle a month in their first year, with much slower gains after that. Photos 3 months apart usually show fat loss before they show muscle; muscle shows up better across 6 to 12 months.",
  },
  {
    q: "Why does my transformation look smaller in photos than in the mirror?",
    a: "Lighting, camera distance and angle change how a body looks more than a few months of training do. The AI read reports how comparable your two photos are, and the progress photo pose guide shows a setup you can repeat so the next comparison is fairer.",
  },
  {
    q: "Are my photos stored?",
    a: "No. The recap card is drawn in your browser. Only your oldest and newest photo are resized, stripped of location data and sent to the AI service for the read, and GainFrame does not store them.",
  },
  {
    q: "Can I compare photos without the AI read?",
    a: "Yes. If you run out of free AI reads, the recap card still works. For a private side-by-side with alignment, overlay and face blur that never leaves your browser, use the progress photo compare tool.",
  },
];

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Then vs Now Body Transformation Check",
  url: PAGE_URL,
  applicationCategory: "HealthApplication",
  operatingSystem: "All",
  description: DESCRIPTION,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  publisher: { "@type": "Organization", name: "GainFrame", url: SITE.url },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const RELATED = [
  {
    href: "/tools/progress-photo-compare/",
    title: "Private Progress Photo Compare",
    body: "Align two photos, overlay or wipe between them, blur your face, export. Never leaves your browser.",
    cta: "Open →",
  },
  {
    href: "/tools/progress-photo-timelapse-maker/",
    title: "Progress Photo Timelapse Maker",
    body: "Turn a stack of progress photos into a short video.",
    cta: "Open →",
  },
  {
    href: "/blog/progress-photo-poses/",
    title: "Progress photo poses",
    body: "A setup you can repeat, so then vs now is a fair fight.",
    cta: "Read →",
  },
  {
    href: "/blog/body-recomposition-before-and-after/",
    title: "Body recomposition before and after",
    body: "What a recomp looks like in photos when the scale barely moves.",
    cta: "Read →",
  },
];

export default function ThenVsNowPage() {
  return (
    <>
      <link rel="stylesheet" href="/styles.css" />
      <link rel="stylesheet" href="/styles/physique-rater.css" />
      <link rel="stylesheet" href="/styles/glp1-check.css" />
      <link rel="stylesheet" href="/styles/then-vs-now.css" />
      <link rel="stylesheet" href="/styles/tool-conversion-card.css" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className="pr-body g1-body tv-body">
        <BlogNav />

        <div className="g1-top">
        <section className="pr-hero g1-top-text">
          <div className="pr-hero-inner">
            <span className="pr-eyebrow">
              <span className="dot" aria-hidden />
              Then vs now · Free · No signup
            </span>
            <h1>
              Then vs now: <span className="accent">see how far you&apos;ve come.</span>
            </h1>
            <p className="pr-hero-sub">
              Add your progress photos from the year. Get an AI read of what changed between the first and the last,
              and a Year in Frames recap card to share.
            </p>
            <div className="pr-hero-meta">
              <span>2–12 photos</span>
              <span className="sep" aria-hidden />
              <span>Recap card made in your browser</span>
              <span className="sep" aria-hidden />
              <span>Photos never stored</span>
            </div>
          </div>
        </section>

        <main className="pr-main g1-top-tool">
          <ThenVsNowClient />
        </main>

        <aside className="g1-top-sample" aria-label="Example result">
          <ThenVsNowSample />
        </aside>
        </div>

        <section className="pr-section" aria-labelledby="how">
          <div className="pr-section-inner">
            <p className="pr-section-eyebrow">How it works</p>
            <h2 id="how">A body transformation check in three parts</h2>
            <p>
              <strong>The recap card.</strong>{" "}Every photo goes on a 4:5 Year in Frames grid in date order, labelled by
              month, with the time span and your weight change if you add it. It&apos;s drawn in your browser and
              sized for Instagram and stories.
            </p>
            <p>
              <strong>The AI read.</strong>{" "}Your oldest and newest photo are compared for visible fat change and
              whether muscle shape held or grew. You get the specific changes, a confidence level, and a note on how
              comparable the two photos are.
            </p>
            <p>
              <strong>Next steps.</strong>{" "}Three training and nutrition steps that fit the goal you picked, so the next
              then vs now shows more.
            </p>
          </div>
        </section>

        <section className="pr-section" aria-labelledby="timeline">
          <div className="pr-section-inner">
            <p className="pr-section-eyebrow">Timelines</p>
            <h2 id="timeline">What a 3-month, 6-month and 1-year transformation can show</h2>
            <p>
              <strong>3 months.</strong>{" "}Fat loss usually shows first, around the waist, face and midsection. Muscle
              gain is real but small, and lighting differences can hide it.
            </p>
            <p>
              <strong>6 months.</strong>{" "}Shoulders, arms and back start to change shape for people who train
              consistently. A recomp, where weight stays about the same, often becomes visible here.
            </p>
            <p>
              <strong>1 year.</strong>{" "}The comparison most people mean by a transformation. New lifters can add
              roughly 0.5–1 kg of muscle a month in their first year, and a sustainable fat-loss pace is often put at
              0.5–1% of body weight a week. These are rough rules of thumb, and genetics, sleep and consistency move
              them a lot.
            </p>
            <p>
              Photos taken in the same spot, light and pose make every one of these easier to see. The{" "}
              <a href="/blog/progress-photo-poses/">progress photo pose guide</a> shows a setup you can repeat.
            </p>
          </div>
        </section>

        <section className="pr-section">
          <div className="pr-section-inner">
            <p className="pr-section-eyebrow">Questions</p>
            <h2>Then vs now, answered</h2>
            <div className="pr-faq">
              {FAQS.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="pr-section">
          <div className="pr-section-inner">
            <p className="pr-section-eyebrow">Related</p>
            <h2>More progress photo tools</h2>
            {RELATED.map((r) => (
              <a key={r.href} className="pr-crosslink-card" href={r.href}>
                <div className="pr-crosslink-text">
                  <strong>{r.title}</strong>
                  <span>{r.body}</span>
                </div>
                <span className="pr-crosslink-arrow">{r.cta}</span>
              </a>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
