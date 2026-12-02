/**
 * Content for the per-drug GLP-1 before-and-after pages
 * (/tools/glp-1-before-and-after/<slug>/). Each page needs substance of its
 * own so Google does not read the brand pairs (Ozempic/Wegovy,
 * Mounjaro/Zepbound) as duplicates:
 *  - brand pages lead with that product's approval, doses and trial;
 *  - generic-name pages are written for compounded / telehealth users.
 *
 * Trial figures other than GLP1_TRIALS endpoints are cited inline in the copy
 * (SUSTAIN FORTE, SURPASS-2, SURMOUNT-1 dose arms). Verify against the paper
 * before editing a number. No dose advice: doses are only described as what
 * was approved or tested.
 */

import type { Glp1MedicationId, Glp1Molecule } from "@/lib/glp1-trials";

export type Glp1DrugSlug =
  | "ozempic"
  | "wegovy"
  | "mounjaro"
  | "zepbound"
  | "semaglutide"
  | "tirzepatide";

export type Glp1DrugPage = {
  slug: Glp1DrugSlug;
  /** Display name used in headings. */
  name: string;
  molecule: Glp1Molecule;
  /** Brand pages preselect their tile; generic pages filter to the molecule. */
  preselect: Glp1MedicationId | null;
  title: string;
  description: string;
  h1Lead: string;
  h1Accent: string;
  heroSub: string;
  /** Short facts strip under the hero. */
  facts: string[];
  intro: string[];
  /** Heading + paragraphs for the drug-specific results section. */
  resultsHeading: string;
  results: string[];
  /** Extra row(s) shown under the month table, e.g. the diabetes trial. */
  extraTrialNote: string | null;
  muscleHeading: string;
  muscle: string[];
  faqs: Array<{ q: string; a: string }>;
  /** Sibling pages to cross-link first. */
  siblings: Glp1DrugSlug[];
  related: Array<{ href: string; title: string; body: string }>;
};

const COMMON_RELATED = {
  muscleLoss: {
    href: "/blog/glp-1-muscle-loss-tracking/",
    title: "GLP-1 muscle loss: how to track it",
    body: "What the trials found about lean mass, and how to measure your own.",
  },
  photosMen: {
    href: "/blog/ozempic-before-and-after-photos-men/",
    title: "Ozempic before and after: men's photos",
    body: "How to take photos that show fat loss and muscle loss honestly.",
  },
  keepMuscle: {
    href: "/blog/ozempic-bodybuilding-cut-without-losing-muscle/",
    title: "Keeping muscle on a GLP-1",
    body: "Training and protein for lifters using semaglutide or tirzepatide.",
  },
  afterStopping: {
    href: "/blog/glp1-body-recomposition-after-stopping/",
    title: "After stopping a GLP-1",
    body: "What happens to body composition, and how to plan for it.",
  },
  trackComp: {
    href: "/blog/track-body-composition-ozempic/",
    title: "Tracking body composition on a GLP-1",
    body: "DEXA, smart scales, photos and tape compared.",
  },
};

export const GLP1_DRUG_PAGES: Record<Glp1DrugSlug, Glp1DrugPage> = {
  ozempic: {
    slug: "ozempic",
    name: "Ozempic",
    molecule: "semaglutide",
    preselect: "ozempic",
    title: "Ozempic Before and After: Check Your Own Fat vs Muscle Change",
    description:
      "Free Ozempic before and after check. Upload a before and a now photo, see your weight loss against the semaglutide trials month by month, and whether you're keeping muscle.",
    h1Lead: "Ozempic before and after:",
    h1Accent: "check your own change",
    heroSub:
      "Add your before photo and a recent one. See how your weight loss compares with the semaglutide trials at the same point, and whether the photos suggest you're keeping muscle.",
    facts: ["Semaglutide", "Weekly injection", "Approved for type 2 diabetes"],
    intro: [
      "Ozempic is semaglutide, the same drug as Wegovy, approved in the US for adults with type 2 diabetes at doses up to 2 mg a week. Many people also take it for weight loss, which makes \"Ozempic before and after\" one of the most searched transformation phrases online.",
      "Most before and after photos only show the end result. This check reads your own two photos and puts your numbers next to the published trials, so you can see your pace and what the change is made of.",
    ],
    resultsHeading: "Ozempic results month by month",
    results: [
      "Ozempic's own diabetes trials produced smaller weight losses than the obesity trials. In SUSTAIN FORTE, adults with type 2 diabetes lost about 6.0 kg on 1 mg and 6.9 kg on 2 mg over 40 weeks.",
      "The larger numbers people quote come from Wegovy's STEP 1 trial, which used semaglutide 2.4 mg in adults without diabetes. The table below uses that trial, because it is the closest published guide for people taking semaglutide for weight loss.",
    ],
    extraTrialNote:
      "SUSTAIN FORTE (type 2 diabetes, 40 weeks): about 6.0 kg lost on 1 mg and 6.9 kg on 2 mg. Frias et al., Lancet Diabetes Endocrinol 2021.",
    muscleHeading: "Do you lose muscle on Ozempic?",
    muscle: [
      "In STEP 1's body-scan substudy, about 39% of the weight lost on semaglutide was lean mass, which includes muscle, water and other non-fat tissue. That share is in the range seen with other large diet-driven weight losses.",
      "Appetite drops on Ozempic, so protein and training slip easily. Two habits matter most for keeping muscle: lifting two or three times a week and eating protein at every meal.",
    ],
    faqs: [
      {
        q: "How much weight do people lose on Ozempic in 3 months?",
        a: "In STEP 1 (semaglutide 2.4 mg, adults without diabetes) the average loss at around 3 months was roughly 7% of body weight, read from a smooth curve through the published endpoint, while doses were still being increased. Ozempic's diabetes trials showed smaller losses. Your own pace depends on your dose, how long you've been at it, diet and health conditions.",
      },
      {
        q: "Is Ozempic the same as Wegovy?",
        a: "Both are semaglutide made by the same company. Ozempic is approved for type 2 diabetes with doses up to 2 mg a week. Wegovy is approved for weight management and goes up to 2.4 mg a week. The check compares both with the semaglutide trials.",
      },
      {
        q: "Why do my Ozempic before and after photos look less dramatic than online?",
        a: "Posted transformations are usually picked from the best results, often a year or more in, with better lighting in the after photo. Early months also include dose escalation. Comparing your numbers with the trial average at your point in time gives a fairer read.",
      },
      {
        q: "Can this check tell me whether to change my Ozempic dose?",
        a: "No. The tool never gives dose advice or tells you to start, stop or switch a medication. Questions about dose belong with your prescriber.",
      },
    ],
    siblings: ["wegovy", "semaglutide", "mounjaro"],
    related: [COMMON_RELATED.photosMen, COMMON_RELATED.muscleLoss, COMMON_RELATED.keepMuscle],
  },

  wegovy: {
    slug: "wegovy",
    name: "Wegovy",
    molecule: "semaglutide",
    preselect: "wegovy",
    title: "Wegovy Before and After: Your Results vs the STEP 1 Trial",
    description:
      "Free Wegovy before and after check. Compare your before and now photos and your weight loss with STEP 1, month by month, and see whether you're keeping muscle.",
    h1Lead: "Wegovy before and after:",
    h1Accent: "your results vs. the trial",
    heroSub:
      "Upload a before photo and a recent one. See your weight loss next to the STEP 1 trial at the same week, and what the photos say about fat and muscle.",
    facts: ["Semaglutide 2.4 mg", "Weekly injection", "Approved for weight management"],
    intro: [
      "Wegovy is semaglutide at up to 2.4 mg a week, approved for chronic weight management in adults and some teens. Its main trial, STEP 1, is the source of the 15% average weight loss figure you see quoted most.",
      "That average came after 68 weeks. Comparing your own photos and weight with the trial at the same week shows whether you're on track, early, or still ramping up.",
    ],
    resultsHeading: "Wegovy results month by month",
    results: [
      "In STEP 1, adults without diabetes lost 14.9% of their body weight on average over 68 weeks, against 2.4% on placebo. About a third lost 20% or more, and some lost much less, so the average sits in the middle of a wide spread.",
      "The first 16 weeks are dose escalation, so early months run behind the later pace. Most of the loss happens in the first year, then levels off.",
    ],
    extraTrialNote: null,
    muscleHeading: "Muscle loss on Wegovy",
    muscle: [
      "STEP 1 included a body-scan substudy. About 39% of the weight people lost was lean mass, and fat loss made up the rest. Lean mass includes muscle, water and organ tissue, so not all of it is muscle.",
      "Photos help here. If your waist keeps shrinking while your shoulders, arms and legs hold their shape, most of the loss is fat. If everything gets smaller and flatter at once, it's worth looking at your protein and training.",
    ],
    faqs: [
      {
        q: "How much weight do you lose on Wegovy in 6 months?",
        a: "In STEP 1 the average loss at around 6 months was roughly 11% of body weight, read from a smooth curve through the published endpoint. Individual results ranged widely around that.",
      },
      {
        q: "When does Wegovy weight loss level off?",
        a: "In STEP 1 the curve flattened after about a year, reaching 14.9% on average at 68 weeks. A slowdown after 12 months is the normal pattern.",
      },
      {
        q: "Does Wegovy cause muscle loss?",
        a: "Some of the weight lost on Wegovy is lean mass, about 39% in STEP 1's body-scan substudy. Strength training and enough protein are the standard advice for keeping more muscle.",
      },
      {
        q: "Does the check work if I switched from Ozempic to Wegovy?",
        a: "Yes. Both are semaglutide, so pick Wegovy and use the total time you've been on semaglutide.",
      },
    ],
    siblings: ["ozempic", "semaglutide", "zepbound"],
    related: [COMMON_RELATED.muscleLoss, COMMON_RELATED.trackComp, COMMON_RELATED.afterStopping],
  },

  mounjaro: {
    slug: "mounjaro",
    name: "Mounjaro",
    molecule: "tirzepatide",
    preselect: "mounjaro",
    title: "Mounjaro Before and After: Check Your Fat vs Muscle Change",
    description:
      "Free Mounjaro before and after check. Upload a before and a now photo, compare your weight loss with the tirzepatide trials, and see whether you're keeping muscle.",
    h1Lead: "Mounjaro before and after:",
    h1Accent: "fat, muscle and your pace",
    heroSub:
      "Add a before photo and a recent one. See how your weight loss compares with the tirzepatide trials, and whether your photos suggest you're keeping muscle.",
    facts: ["Tirzepatide", "Weekly injection", "Approved for type 2 diabetes"],
    intro: [
      "Mounjaro is tirzepatide, the same drug as Zepbound, approved in the US for adults with type 2 diabetes at doses from 2.5 mg up to 15 mg a week. It acts on two gut hormones, GLP-1 and GIP, and produced the largest average weight losses of the approved GLP-1 drugs in trials.",
      "If you're taking Mounjaro for weight loss, this check compares your numbers with the tirzepatide trials and reads your before and now photos for fat and muscle change.",
    ],
    resultsHeading: "Mounjaro results month by month",
    results: [
      "In SURPASS-2, adults with type 2 diabetes lost about 7.6 kg on 5 mg, 9.3 kg on 10 mg and 11.2 kg on 15 mg over 40 weeks.",
      "The larger figures come from Zepbound's SURMOUNT-1 trial in adults without diabetes. The table uses SURMOUNT-1 at 15 mg, the closest published guide for people taking tirzepatide for weight loss.",
    ],
    extraTrialNote:
      "SURPASS-2 (type 2 diabetes, 40 weeks): about 7.6 kg lost on 5 mg, 9.3 kg on 10 mg and 11.2 kg on 15 mg. Frías et al., N Engl J Med 2021.",
    muscleHeading: "Do you lose muscle on Mounjaro?",
    muscle: [
      "In SURMOUNT-1's body-scan substudy, about a quarter of the weight lost on tirzepatide was lean mass, and about three quarters was fat. That is a smaller lean share than in the semaglutide substudy, though the studies differed.",
      "A quarter of a large loss is still a lot of lean tissue. Lifting two or three times a week and eating enough protein give you the best chance of keeping your muscle.",
    ],
    faqs: [
      {
        q: "How much weight do people lose on Mounjaro in a month?",
        a: "Early weeks are dose escalation, starting at 2.5 mg, so the first month usually shows a modest loss. In SURMOUNT-1 the curve picked up over the following months. Diabetes trials of Mounjaro showed smaller losses overall.",
      },
      {
        q: "Is Mounjaro the same as Zepbound?",
        a: "Both are tirzepatide from the same company. Mounjaro is approved for type 2 diabetes and Zepbound for weight management, with the same dose range. The check compares both with the tirzepatide trials.",
      },
      {
        q: "Why is my Mounjaro weight loss slower than other people's?",
        a: "Dose, time at each dose, diabetes, other medications, sleep and diet all change the pace. The trial average sits in the middle of a wide spread, so being behind it early is common.",
      },
      {
        q: "Will the check tell me what Mounjaro dose to take?",
        a: "No. It never gives dose advice. Dose decisions belong with your prescriber.",
      },
    ],
    siblings: ["zepbound", "tirzepatide", "ozempic"],
    related: [COMMON_RELATED.muscleLoss, COMMON_RELATED.keepMuscle, COMMON_RELATED.trackComp],
  },

  zepbound: {
    slug: "zepbound",
    name: "Zepbound",
    molecule: "tirzepatide",
    preselect: "zepbound",
    title: "Zepbound Before and After: Your Results vs SURMOUNT-1",
    description:
      "Free Zepbound before and after check. Compare your before and now photos and your weight loss with SURMOUNT-1 month by month, and see whether you're keeping muscle.",
    h1Lead: "Zepbound before and after:",
    h1Accent: "your results vs. the trial",
    heroSub:
      "Upload a before photo and a recent one. See your weight loss next to SURMOUNT-1 at the same week, and what the photos say about fat and muscle.",
    facts: ["Tirzepatide", "Weekly injection", "Approved for weight management"],
    intro: [
      "Zepbound is tirzepatide approved for chronic weight management, at doses from 2.5 mg up to 15 mg a week. Its main trial, SURMOUNT-1, reported the largest average weight loss of any approved obesity drug at the time.",
      "Those averages are 72-week numbers. This check puts your own weight change and photos next to the trial at the same point.",
    ],
    resultsHeading: "Zepbound results month by month",
    results: [
      "In SURMOUNT-1, adults without diabetes lost 15.0% of body weight on average on 5 mg, 19.5% on 10 mg and 20.9% on 15 mg over 72 weeks, against 3.1% on placebo.",
      "Dose escalation takes about 20 weeks to reach 15 mg, so the early months run behind the later pace. The table uses the 15 mg arm.",
    ],
    extraTrialNote:
      "SURMOUNT-1 by dose at 72 weeks: 15.0% on 5 mg, 19.5% on 10 mg, 20.9% on 15 mg. Jastreboff et al., N Engl J Med 2022.",
    muscleHeading: "Muscle loss on Zepbound",
    muscle: [
      "In SURMOUNT-1's body-scan substudy, about 25% of the weight lost was lean mass. Fat made up roughly three quarters of the loss.",
      "On a 20% loss, a quarter can still mean 10 lb or more of lean tissue. Weekly photos show whether your shoulders, arms and legs are holding their shape while your waist comes down.",
    ],
    faqs: [
      {
        q: "How much weight do you lose on Zepbound in 3 months?",
        a: "In SURMOUNT-1 the average at around 3 months was roughly 10% of body weight on the 15 mg arm, read from a smooth curve through the published endpoint. Lower doses and early escalation mean many people are below that.",
      },
      {
        q: "Does the result depend on the Zepbound dose?",
        a: "In SURMOUNT-1 higher doses produced larger average losses: 15.0% on 5 mg, 19.5% on 10 mg and 20.9% on 15 mg at 72 weeks. The check compares you with the 15 mg arm, so lower-dose users will often read as behind.",
      },
      {
        q: "Do you lose muscle on Zepbound?",
        a: "Some. About a quarter of the weight lost in SURMOUNT-1's body-scan substudy was lean mass. Strength training and enough protein are the standard advice for keeping more of it.",
      },
      {
        q: "Does the check work if I switched from Mounjaro to Zepbound?",
        a: "Yes. Both are tirzepatide, so pick Zepbound and use the total time you've been on tirzepatide.",
      },
    ],
    siblings: ["mounjaro", "tirzepatide", "wegovy"],
    related: [COMMON_RELATED.muscleLoss, COMMON_RELATED.trackComp, COMMON_RELATED.afterStopping],
  },

  semaglutide: {
    slug: "semaglutide",
    name: "Semaglutide",
    molecule: "semaglutide",
    preselect: null,
    title: "Semaglutide Before and After: Compounded and Brand Results",
    description:
      "Free semaglutide before and after check for compounded, telehealth and brand users. Compare your photos and weight loss with the STEP 1 trial and see whether you're keeping muscle.",
    h1Lead: "Semaglutide before and after:",
    h1Accent: "compounded or brand",
    heroSub:
      "On compounded semaglutide from a telehealth service or pharmacy, or on Ozempic or Wegovy? Add a before photo and a recent one to see your pace against the trials and your muscle check.",
    facts: ["Compounded or brand", "Weekly injection", "Compared with STEP 1"],
    intro: [
      "Semaglutide is the drug in Ozempic and Wegovy. Many people take it as a compounded version from a telehealth service or pharmacy, usually at a lower price and often with a different dosing schedule.",
      "Compounded semaglutide is the same molecule, but compounded products are not FDA-approved and were not the products tested in the trials. Use the trial comparison as a rough guide.",
    ],
    resultsHeading: "Semaglutide results month by month",
    results: [
      "The reference is STEP 1, where adults without diabetes on semaglutide 2.4 mg lost 14.9% of body weight on average over 68 weeks.",
      "Compounded plans often climb doses on a different timetable or stop below 2.4 mg, so your curve may run slower than the trial. Dose escalation also makes the first few months look slow on any plan.",
    ],
    extraTrialNote: null,
    muscleHeading: "Muscle on compounded semaglutide",
    muscle: [
      "Lean mass was about 39% of the weight lost in STEP 1's body-scan substudy. Nothing suggests compounded versions differ here, because it is the same molecule.",
      "Telehealth programs often check in on weight alone. Monthly photos in the same spot and light fill the gap, and they show whether the loss is mostly fat.",
    ],
    faqs: [
      {
        q: "Does compounded semaglutide work as well as Ozempic or Wegovy?",
        a: "It is the same molecule, but compounded products are not FDA-approved and were not tested in the trials, and strength and dosing vary between pharmacies. Many people do lose weight on it. Compare your own pace with the trial as a rough guide.",
      },
      {
        q: "How much weight do people lose on semaglutide in 6 months?",
        a: "In STEP 1 the average at around 6 months was roughly 11% of body weight on 2.4 mg, read from a smooth curve through the published endpoint. Lower doses usually mean smaller losses.",
      },
      {
        q: "Which option should I pick in the check?",
        a: "Pick compounded semaglutide if you get it from a telehealth service or compounding pharmacy, or Ozempic or Wegovy if you use the brand pen. All three are compared with the semaglutide trial.",
      },
      {
        q: "Is it safe to use this check on compounded semaglutide?",
        a: "The check only reads your photos and weight. It gives no dose or medical advice. Questions about your product or dose belong with your prescriber.",
      },
    ],
    siblings: ["ozempic", "wegovy", "tirzepatide"],
    related: [COMMON_RELATED.trackComp, COMMON_RELATED.muscleLoss, COMMON_RELATED.afterStopping],
  },

  tirzepatide: {
    slug: "tirzepatide",
    name: "Tirzepatide",
    molecule: "tirzepatide",
    preselect: null,
    title: "Tirzepatide Before and After: Compounded and Brand Results",
    description:
      "Free tirzepatide before and after check for compounded, telehealth and brand users. Compare your photos and weight loss with SURMOUNT-1 and see whether you're keeping muscle.",
    h1Lead: "Tirzepatide before and after:",
    h1Accent: "compounded or brand",
    heroSub:
      "On compounded tirzepatide from a telehealth service or pharmacy, or on Mounjaro or Zepbound? Add a before photo and a recent one to see your pace against the trials and your muscle check.",
    facts: ["Compounded or brand", "Weekly injection", "Compared with SURMOUNT-1"],
    intro: [
      "Tirzepatide is the drug in Mounjaro and Zepbound. It acts on two hormones, GLP-1 and GIP, and many people take it as a compounded version from a telehealth service or pharmacy.",
      "Compounded tirzepatide is the same molecule, but compounded products are not FDA-approved and were not the products tested in the trials. Treat the trial comparison as a rough guide.",
    ],
    resultsHeading: "Tirzepatide results month by month",
    results: [
      "The reference is SURMOUNT-1, where adults without diabetes lost 15.0% of body weight on 5 mg, 19.5% on 10 mg and 20.9% on 15 mg over 72 weeks.",
      "Many compounded plans stay at 5-10 mg or escalate on their own schedule, so the 15 mg curve in the table is the upper reference. Early months run slow during dose escalation.",
    ],
    extraTrialNote:
      "SURMOUNT-1 by dose at 72 weeks: 15.0% on 5 mg, 19.5% on 10 mg, 20.9% on 15 mg. Jastreboff et al., N Engl J Med 2022.",
    muscleHeading: "Muscle on compounded tirzepatide",
    muscle: [
      "About 25% of the weight lost in SURMOUNT-1's body-scan substudy was lean mass. Because compounded tirzepatide is the same molecule, the same pattern is the best available guide.",
      "Weight-only check-ins miss this. Monthly photos in the same spot and light show whether your loss is mostly fat while you keep your muscle.",
    ],
    faqs: [
      {
        q: "Does compounded tirzepatide work as well as Zepbound or Mounjaro?",
        a: "It is the same molecule, but compounded products are not FDA-approved, were not tested in the trials, and vary between pharmacies. Many people do lose weight on it. Use the trial comparison as a rough guide.",
      },
      {
        q: "How much weight do people lose on tirzepatide in 3 months?",
        a: "In SURMOUNT-1 the average at around 3 months was roughly 10% of body weight on 15 mg, read from a smooth curve through the published endpoint. Lower doses and slower escalation usually mean less.",
      },
      {
        q: "Which option should I pick in the check?",
        a: "Pick compounded tirzepatide if you get it from a telehealth service or compounding pharmacy, or Mounjaro or Zepbound if you use the brand pen. All three are compared with the tirzepatide trial.",
      },
      {
        q: "Will the check tell me if my tirzepatide dose is too low?",
        a: "No. It never gives dose advice. If your pace worries you, talk with your prescriber.",
      },
    ],
    siblings: ["zepbound", "mounjaro", "semaglutide"],
    related: [COMMON_RELATED.trackComp, COMMON_RELATED.keepMuscle, COMMON_RELATED.afterStopping],
  },
};

export const GLP1_DRUG_SLUGS = Object.keys(GLP1_DRUG_PAGES) as Glp1DrugSlug[];
