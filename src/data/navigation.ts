export interface NavItem {
  title: string;
  slug: string;
  section?: string;
}

export const navigation: NavItem[] = [
  { title: "Overview", slug: "", section: "home" },
  { title: "1. Lead Sourcing", slug: "lead-sourcing", section: "layers" },
  { title: "2. Email Infrastructure", slug: "email-infrastructure", section: "layers" },
  { title: "3. AI Personalization", slug: "ai-personalization", section: "layers" },
  { title: "4. Sending Sequences", slug: "sending-sequences", section: "layers" },
  { title: "5. Reply Routing", slug: "reply-routing", section: "layers" },
  { title: "6. Calendar & CRM", slug: "calendar-booking", section: "layers" },
  { title: "Orchestration & Costs", slug: "orchestration", section: "more" },
  { title: "Compliance & Service", slug: "compliance", section: "more" },
  { title: "Common Failures", slug: "common-failures", section: "more" },
];
