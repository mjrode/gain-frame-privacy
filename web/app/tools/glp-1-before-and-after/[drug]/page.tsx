import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogNav from "@/components/BlogNav";
import { SITE } from "@/lib/site";
import { GLP1_TRIALS, trialPctAtWeek } from "@/lib/glp1-trials";
import {
  GLP1_DRUG_PAGES,
  GLP1_DRUG_SLUGS,
  type Glp1DrugPage,
  type Glp1DrugSlug,
} from "@/lib/glp1-drug-pages";
import Glp1CheckClient from "../Glp1CheckClient";
import Glp1SamplePreview from "../Glp1SamplePreview";

const HUB_PATH = "/tools/glp-1-before-and-after/";

export const dynamicParams = false;

export function generateStaticParams() {
  return GLP1_DRUG_SLUGS.map((drug) => ({ drug }));
}

function pageFor(drug: string): Glp1DrugPage | null {
  return (GLP1_DRUG_PAGES as Record<string, Glp1DrugPage>)[drug] ?? null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ drug: string }>;
}): Promise<Metadata> {
  const { drug } = await params;
  const page = pageFor(drug);
  if (!page) return {};
  const path = `${HUB_PATH}${page.slug}/`;
  return {
    title: { absolute: `${page.title} | GainFrame` },
    description: page.description,
    alternates: { canonical: path },
    openGraph: {
      title: page.title,
      description: page.description,
      type: "website",
      url: `${SITE.url}${path}`,
      siteName: "GainFrame",
      images: [{ url: SITE.ogImage }],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: [SITE.ogImage],
    },
  };
}

const MONTHS: Array<{ label: string; weeks: number }> = [
  { label: "1 month", weeks: 4 },
  { label: "3 months", weeks: 13 },
  { label: "6 months", weeks: 26 },
  { label: "12 months", weeks: 52 },
];

export default async function Glp1DrugPageRoute({
  params,
}: {
  params: Promise<{ drug: string }>;
}) {
  const { drug } = await params;
  const page = pageFor(drug);
  if (!page) notFound();

  const trial = GLP1_TRIALS[page.molecule];
  const url = `${SITE.url}${HUB_PATH}${page.slug}/`;

  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `${page.name} Before and After Check`,
    url,
    applicationCategory: "HealthApplication",
    operatingSystem: "All",
    description: page.description,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: { "@type": "Organization", name: "GainFrame", url: SITE.url },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Tools", item: `${SITE.url}/tools/` },
      { "@type": "ListItem", position: 2, name: "GLP-1 Before and After", item: `${SITE.url}${HUB_PATH}` },
      { "@type": "ListItem", position: 3, name: `${page.name} Before and After`, item: url },
    ],
  };

  return (
    <>
      <link rel="stylesheet" href="/styles.css" />
      <link rel="stylesheet" href="/styles/physique-rater.css" />
      <link rel="stylesheet" href="/styles/glp1-check.css" />
      <link rel="stylesheet" href="/styles/tool-conversion-card.css" />
      {[webAppSchema, faqSchema, breadcrumbSchema].map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}

      <div className="pr-body g1-body">
        <BlogNav />

        <div className="g1-top">
        <section className="pr-hero g1-top-text">
          <div className="pr-hero-inner">
            <nav className="g1-crumbs" aria-label="Breadcrumb">
              <a href={HUB_PATH}>GLP-1 before and after</a>
              <span aria-hidden>/</span>
              <span>{page.name}</span>
            </nav>
            <h1>
              {page.h1Lead} <span className="accent">{page.h1Accent}</span>
            </h1>
            <p className="pr-hero-sub">{page.heroSub}</p>
            <div className="pr-hero-meta">
              {page.facts.map((f, i) => (
                <span key={f} className="g1-meta-item">
                  {i > 0 && <span className="sep" aria-hidden />}
                  {f}
                </span>
              ))}
              <span className="sep" aria-hidden />
              <span>Photos never stored</span>
            </div>
          </div>
        </section>

        <main className="pr-main g1-top-tool">
          <Glp1CheckClient
            initialMedication={page.preselect}
            moleculeFilter={page.preselect ? null : page.molecule}
          />
        </main>

        <aside className="g1-top-sample" aria-label="Example result">
          <Glp1SamplePreview
            molecule={page.molecule === "tirzepatide" ? "tirzepatide" : "semaglutide"}
            label={page.name}
          />
        </aside>
        </div>

        <section className="pr-section" aria-labelledby="about-drug">
          <div className="pr-section-inner">
            <p className="pr-section-eyebrow">About {page.name}</p>
            <h2 id="about-drug">{page.name} before and after, in context</h2>
            {page.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>

        <section className="pr-section" aria-labelledby="results">
          <div className="pr-section-inner">
            <p className="pr-section-eyebrow">Typical results</p>
            <h2 id="results">{page.resultsHeading}</h2>
            {page.results.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <div className="g1-table-wrap">
              <table className="g1-table g1-table--months">
                <thead>
                  <tr>
                    <th>Time on medication</th>
                    <th>Average weight lost</th>
                  </tr>
                </thead>
                <tbody>
                  {MONTHS.map((m) => (
                    <tr key={m.label}>
                      <td>{m.label}</td>
                      <td>−{trialPctAtWeek(trial, m.weeks).toFixed(0)}%</td>
                    </tr>
                  ))}
                  <tr>
                    <td>
                      Trial end <span>{trial.endpointWeeks} weeks</span>
                    </td>
                    <td>−{trial.endpointPct}%</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="g1-sources">
              {trial.name}, {trial.arm}: {trial.citation}. Monthly values are read from a smooth curve through the
              published endpoint and are approximate.
              {page.extraTrialNote ? ` ${page.extraTrialNote}` : ""}
            </p>
          </div>
        </section>

        <section className="pr-section" aria-labelledby="muscle">
          <div className="pr-section-inner">
            <p className="pr-section-eyebrow">Fat vs muscle</p>
            <h2 id="muscle">{page.muscleHeading}</h2>
            {page.muscle.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p>
              For photos you can compare month to month, use the same spot, light and clothes each time. The{" "}
              <a href="/blog/progress-photo-poses/">progress photo pose guide</a> shows a setup you can repeat.
            </p>
          </div>
        </section>

        <section className="pr-section" aria-labelledby="limits">
          <div className="pr-section-inner">
            <p className="pr-section-eyebrow">Limits</p>
            <h2 id="limits">What this check can&apos;t tell you</h2>
            <p>
              Two photos are not a body scan, and trial averages hide a wide spread of results. Nothing here is
              medical advice. Questions about dose, side effects, or starting or stopping {page.name} belong with
              your prescriber.
            </p>
          </div>
        </section>

        <section className="pr-section">
          <div className="pr-section-inner">
            <p className="pr-section-eyebrow">Questions</p>
            <h2>{page.name} before and after, answered</h2>
            <div className="pr-faq">
              {page.faqs.map((f) => (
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
            <p className="pr-section-eyebrow">Other medications</p>
            <h2>Before and after on other GLP-1s</h2>
            <div className="g1-drug-links">
              {page.siblings.map((s: Glp1DrugSlug) => (
                <a key={s} href={`${HUB_PATH}${s}/`}>
                  {GLP1_DRUG_PAGES[s].name} before and after
                </a>
              ))}
              <a href={HUB_PATH}>All GLP-1 medications</a>
            </div>
            {page.related.map((r) => (
              <a key={r.href} className="pr-crosslink-card" href={r.href}>
                <div className="pr-crosslink-text">
                  <strong>{r.title}</strong>
                  <span>{r.body}</span>
                </div>
                <span className="pr-crosslink-arrow">Read →</span>
              </a>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
