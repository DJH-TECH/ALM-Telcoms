export type Severity = "urgent" | "soon" | "watch";

export type PoleFact = {
  label: string;
  value: string;
};

export type PoleContent = {
  id: string;
  mailSubject: string;
  planLabel: string;
  fibreLabel: string;
  hero: {
    crumb: readonly { href: string; label: string }[];
    current: string;
    kicker: string;
    index: string;
    title: string;
    accent: string;
    intro: string;
    cta: string;
    call: string;
    facts: readonly PoleFact[];
  };
  survey: {
    live: string;
    done: string;
    meta: string;
    address: string;
    report: string;
    empty: string;
    cost: string;
    replay: string;
    note: string;
    foot: readonly PoleFact[];
  };
  findings: readonly {
    id: number;
    title: string;
    where: string;
    fix: string;
    phase: string;
    sev: Severity;
    label: string;
    x: string;
    y: string;
    at: number;
  }[];
  jobsIntro: {
    index: string;
    title: string;
    accent: string;
    intro: string;
  };
  jobs: readonly {
    code: string;
    name: string;
    time: string;
    quote: string;
    text: string;
    chips: readonly string[];
  }[];
  wait: {
    index: string;
    title: string;
    accent: string;
    intro: string;
    label: string;
    note: string;
    total: string;
    calm: string;
    risk: string;
    start: string;
  };
  waitMarks: readonly string[];
  waitLines: readonly { from: number; label: string; note: string }[];
  stepsIntro: {
    index: string;
    title: string;
    accent: string;
    intro: string;
  };
  steps: readonly { time: string; title: string; text: string }[];
  proof: {
    image: string;
    alt: string;
    tag: string;
    title: string;
    text: string;
    stats: readonly PoleFact[];
    quote: string;
    by: string;
  };
  faqs: readonly { q: string; a: string }[];
  moreLinks: readonly { code: string; title: string; note: string; href: string }[];
};
