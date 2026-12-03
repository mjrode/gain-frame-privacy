import type { Metadata } from "next";
import BlogNav from "@/components/BlogNav";
import { SITE } from "@/lib/site";
import { GLP1_TRIALS, trialPctAtWeek } from "@/lib/glp1-trials";
import { GLP1_DRUG_PAGES, GLP1_DRUG_SLUGS } from "@/lib/glp1-drug-pages";
import Glp1CheckClient from "./Glp1CheckClient";
import Glp1SamplePreview from "./Glp1SamplePreview";

const PAGE_PATH = "/tools/glp-1-before-and-after/";
const PAGE_URL = `${SITE.url}${PAGE_PATH}`;

/* Hub of the GLP-1 cluster. Targets "glp-1 before and after" plus the general
 * drug terms; per-drug pages (Ozempic, Wegovy, Mounjaro, Zepbound, generic
 * semaglutide / tirzepatide) come later as children of this path.
 * /blog/ozempic-before-and-after-photos-men/ keeps the men's-photos angle and
 * links here for "check your own". YMYL: no dose advice anywhere. */
const TITLE = "GLP-1 Before and After: Check Your Fat vs Muscle Change";
const DESCRIPTION =
  "Free GLP-1 before and after check. Upload a before and a now photo, pick Ozempic, Wegovy, Mounjaro, Zepbound or compounded, and see your pace vs. the trials and whether you're keeping muscle.";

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

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "GLP-1 Body Change Check",
  url: PAGE_URL,
  applicationCategory: "HealthApplication",
  operatingSystem: "All",
  description: DESCRIPTION,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  publisher: { "@type": "Organization", name: "GainFrame", url: SITE.url },
};

const sema = GLP1_TRIALS.semaglutide;
const tirz = GLP1_TRIALS.tirzepatide;
const lira = GLP1_TRIALS.liraglutide;
const at = (t: typeof sema, weeks: number) => `${trialPctAtWeek(t, weeks).toFixed(0)}%`;

const RESULTS_ROWS = [
  { drug: "Wegovy / Ozempic (semaglutide)", trial: sema },
  { drug: "Zepbound / Mounjaro (tirzepatide)", trial: tirz },
  { drug: "Saxenda (liraglutide)", trial: lira },
];

const FAQS = [
  {
    q: "How much weight do people lose on GLP-1 medication?",
    a: `In the main trials, people lost ${sema.endpointPct}% of their body weight on average after ${sema.endpointWeeks} weeks on semaglutide 2.4 mg (${sema.name}) and ${tirz.endpointPct}% after ${tirz.endpointWeeks} weeks on tirzepatide 15 mg (${tirz.name}). Results spread widely around those averages, and Ozempic and Mounjaro, which are approved for type 2 diabetes, showed smaller losses in diabetes trials.`,
  },
  {
    q: "Do you lose muscle on Ozempic, Wegovy or Zepbound?",
    a: `Some. In the trials' body-scan substudies, roughly ${Math.round((tirz.leanShareOfLoss ?? 0.25) * 100)}–${Math.round((sema.leanShareOfLoss ?? 0.39) * 100)}% of the weight lost was lean mass, which includes muscle, water and other non-fat tissue. That share is similar to other diets with large weight loss. Strength training and enough protein are the standard advice for keeping more muscle.`,
  },
  {
    q: "How does the GLP-1 before and after check work?",
    a: "You pick your medication and how long you've been on it, add a before photo and a recent photo, and enter your starting and current weight. Your weight change is compared with the published trial average for that drug at the same point. An AI model compares the two photos for visible fat change and whether muscle shape held up, then suggests three training and nutrition steps.",
  },
  {
    q: "Does it work for compounded semaglutide or tirzepatide?",
    a: "Yes. Pick the compounded option and your pace is compared with the trials of the same drug. Compounded products are not FDA-approved and their doses can differ, so treat the comparison as a rough guide.",
  },
  {
    q: "Is this medical advice? Will it tell me what dose to take?",
    a: "No. The check never gives dose advice or tells you to start, stop or switch a medication. Photo reads are estimates, not a body scan. If your loss is very fast or your weight is low, the tool points you to your prescriber instead of coaching.",
  },
  {
    q: "Are my photos stored?",
    a: "No. Photos are resized in your browser, which also strips location data, then sent to the AI service for the comparison. GainFrame does not store them. Your weight is used in your browser for the trial comparison and only the percentage change is sent with the photos.",
  },
];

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
    href: "/blog/glp-1-muscle-loss-tracking/",
    title: "GLP-1 muscle loss: how to track it",
    body: "What the trials found about lean mass, and how to measure your own.",
  },
  {
    href: "/blog/ozempic-before-and-after-photos-men/",
    title: "Ozempic before and after: men's photos",
    body: "Real transformations, and what changed beyond the scale.",
  },
  {
    href: "/blog/ozempic-bodybuilding-cut-without-losing-muscle/",
    title: "Keeping muscle on Ozempic",
    body: "Training and protein for lifters using a GLP-1.",
  },
  {
    href: "/blog/glp1-body-recomposition-after-stopping/",
    title: "After stopping a GLP-1",
    body: "What happens to body composition, and how to plan for it.",
  },
  {
    href: "/blog/best-glp1-muscle-tracking-apps/",
    title: "Best GLP-1 muscle tracking apps",
    body: "Apps that track more than weight while you're on a GLP-1.",
  },
];

export default function Glp1BeforeAfterPage() {
  return (
    <>
      <link rel="stylesheet" href="/styles.css" />
      <link rel="stylesheet" href="/styles/physique-rater.css" />
      <link rel="stylesheet" href="/styles/glp1-check.css" />
      <link rel="stylesheet" href="/styles/tool-conversion-card.css" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className="pr-body g1-body">
        <BlogNav />

        <div className="g1-top">
        <section className="pr-hero g1-top-text">
          <div className="pr-hero-inner">
            <span className="pr-eyebrow">
              <span className="dot" aria-hidden />
              GLP-1 body change check · Free · No signup
            </span>
            <h1>
              GLP-1 before and after: <span className="accent">are you losing fat or muscle?</span>
            </h1>
            <p className="pr-hero-sub">
              Pick your medication, add a before photo and a now photo, and see how your pace compares with the
              clinical trials, whether you&apos;re keeping muscle, and what to do next.
            </p>
            <div className="pr-hero-meta">
              <span>Ozempic · Wegovy · Mounjaro · Zepbound · compounded</span>
              <span className="sep" aria-hidden />
              <span>Photos never stored</span>
            </div>
          </div>
        </section>

        <main className="pr-main g1-top-tool">
          <Glp1CheckClient />
        </main>

        <aside className="g1-top-sample" aria-label="Example result">
          <Glp1SamplePreview />
        </aside>
        </div>

        <section className="pr-section" aria-labelledby="by-medication">
          <div className="pr-section-inner">
            <p className="pr-section-eyebrow">By medication</p>
            <h2 id="by-medication">Before and after for your medication</h2>
            <p>
              Each page starts the check on that medication and covers its own trial results, muscle data and
              common questions.
            </p>
            <div className="g1-drug-links">
              {GLP1_DRUG_SLUGS.map((s) => (
                <a key={s} href={`${PAGE_PATH}${s}/`}>
                  {GLP1_DRUG_PAGES[s].name} before and after
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="pr-section" aria-labelledby="typical-results">
          <div className="pr-section-inner">
            <p className="pr-section-eyebrow">Typical results</p>
            <h2 id="typical-results">What GLP-1 before and after looks like in the trials</h2>
            <p>
              Average body-weight loss in each drug&apos;s main weight-loss trial. Monthly values are read from a
              smooth curve through the published endpoint, so treat them as approximate.
            </p>
            <div className="g1-table-wrap">
              <table className="g1-table">
                <thead>
                  <tr>
                    <th>Medication</th>
                    <th>3 months</th>
                    <th>6 months</th>
                    <th>12 months</th>
                    <th>Trial end</th>
                  </tr>
                </thead>
                <tbody>
                  {RESULTS_ROWS.map((r) => (
                    <tr key={r.drug}>
                      <td>
                        <strong>{r.drug}</strong>
                        <span>{r.trial.name}, {r.trial.arm}</span>
                      </td>
                      <td>−{at(r.trial, 13)}</td>
                      <td>−{at(r.trial, 26)}</td>
                      <td>−{at(r.trial, 52)}</td>
                      <td>
                        −{r.trial.endpointPct}% <span>at {r.trial.endpointWeeks} wk</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="g1-sources">
              Sources: {sema.name}, {sema.citation}. {tirz.name}, {tirz.citation}. {lira.name}, {lira.citation}.
            </p>
            <p>
              Ozempic and Mounjaro share their active drug with Wegovy and Zepbound but are approved for type 2
              diabetes, at lower top doses. Their diabetes trials showed smaller weight losses, so the Wegovy and
              Zepbound numbers are the closer guide if you take them for weight loss.
            </p>
          </div>
        </section>

        <section className="pr-section" aria-labelledby="muscle">
          <div className="pr-section-inner">
            <p className="pr-section-eyebrow">The part the scale misses</p>
            <h2 id="muscle">Why the before and after photo matters more than the weight</h2>
            <p>
              The scale counts fat, muscle and water together. In the trials&apos; body-scan substudies, about a
              quarter to two-fifths of the weight people lost was lean mass. Two people who lose the same 30 lb can
              end up looking very different depending on how much of it was fat.
            </p>
            <p>
              Photos show what the scale can&apos;t. If your waist keeps shrinking while your shoulders, arms and
              legs hold their shape, you&apos;re mostly losing fat. If everything shrinks evenly and looks flatter,
              some of the loss is likely muscle. That&apos;s what the muscle check reads.
            </p>
            <p>
              For better comparisons, take each photo in the same spot, same light and same clothes. The{" "}
              <a href="/blog/progress-photo-poses/">progress photo pose guide</a> shows a setup you can repeat.
            </p>
          </div>
        </section>

        <section className="pr-section" aria-labelledby="limits">
          <div className="pr-section-inner">
            <p className="pr-section-eyebrow">Limits</p>
            <h2 id="limits">What this check can&apos;t tell you</h2>
            <p>
              Two photos are not a DEXA scan. Lighting, angle, posture and clothing all change how a body looks, so
              the muscle read comes with a confidence level and stays broad on purpose. The trial comparison uses
              averages; your own result depends on dose, time at each dose, diet, sleep, other medications and
              health conditions.
            </p>
            <p>
              Nothing here is medical advice. Questions about dose, side effects, or starting or stopping a
              medication belong with your prescriber.
            </p>
          </div>
        </section>

        <section className="pr-section">
          <div className="pr-section-inner">
            <p className="pr-section-eyebrow">Questions</p>
            <h2>GLP-1 before and after, answered</h2>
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
            <p className="pr-section-eyebrow">More on GLP-1</p>
            <h2>Keep reading</h2>
            {RELATED.map((r) => (
              <a key={r.href} className="pr-crosslink-card" href={r.href}>
                <div className="pr-crosslink-text">
                  <strong>{r.title}</strong>
                  <span>{r.body}</span>
                </div>
                <span className="pr-crosslink-arrow">Read →</span>
              </a>
            ))}
            <a className="pr-crosslink-card" href="/tools/body-fat-from-photo/">
              <div className="pr-crosslink-text">
                <strong>AI Body Fat Estimator</strong>
                <span>Body fat percentage from one photo.</span>
              </div>
              <span className="pr-crosslink-arrow">Open →</span>
            </a>
          </div>
        </section>
      </div>
    </>
  );
}
