export interface Layer {
  number: number;
  title: string;
  slug: string;
  summary: string;
  accent: string;
}

export const layers: Layer[] = [
  {
    number: 1,
    title: "Lead Sourcing & List Building",
    slug: "lead-sourcing",
    summary: "Build targeted prospect lists using data providers, intent signals, and automated enrichment workflows. The foundation everything else depends on.",
    accent: "var(--blue)",
  },
  {
    number: 2,
    title: "Email Infrastructure & Deliverability",
    slug: "email-infrastructure",
    summary: "Domains, inboxes, SPF/DKIM/DMARC, warmup schedules, and sending platforms. If emails hit spam, nothing else matters.",
    accent: "var(--orange)",
  },
  {
    number: 3,
    title: "AI Personalization",
    slug: "ai-personalization",
    summary: "Trigger-based personalization using AI that moves reply rates from 2% to 15%. The difference between spam and a conversation.",
    accent: "var(--violet)",
  },
  {
    number: 4,
    title: "Sending Sequences & Follow-up",
    slug: "sending-sequences",
    summary: "The 5-email sequence, timing cadence, A/B testing, and multi-channel amplification. 58% of replies come from email #1, but 42% come from follow-ups.",
    accent: "var(--cyan)",
  },
  {
    number: 5,
    title: "Reply Routing & AI Categorization",
    slug: "reply-routing",
    summary: "AI-powered reply classification and instant routing. Respond to hot leads within 5 minutes to maximize meeting conversion.",
    accent: "var(--magenta)",
  },
  {
    number: 6,
    title: "Calendar Booking & CRM",
    slug: "calendar-booking",
    summary: "Convert positive replies into booked meetings with full context. Cal.com, CRM integration, and pre-call research automation.",
    accent: "var(--green)",
  },
];

export const additionalPages = [
  {
    title: "Orchestration & Costs",
    slug: "orchestration",
    summary: "n8n orchestration, complete cost breakdowns across 3 tiers, implementation timeline, and key metrics.",
  },
  {
    title: "Legal Compliance & Service Packaging",
    slug: "compliance",
    summary: "CAN-SPAM, GDPR, CASL requirements. Plus how to package this as a $2,500-5,000/month service.",
  },
  {
    title: "Common Failures & Self-Hosted Advantage",
    slug: "common-failures",
    summary: "The 5 ways cold outbound systems fail, and why self-hosting gives DevOps agencies an edge.",
  },
];
