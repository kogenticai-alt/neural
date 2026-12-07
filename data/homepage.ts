export interface StatItem {
  value: string;
  label: string;
}

export interface ApproachItem {
  id: string;
  icon: "scan-search" | "chart" | "handshake";
  title: string;
  description: string;
  outcome: string;
}

export interface SupportItem {
  id: string;
  icon: "briefcase" | "users" | "network";
  title: string;
  description: string;
}

export interface StepItem {
  number: string;
  title: string;
  description: string;
}

export interface PortfolioCompany {
  id: string;
  name: string;
  logoFirstChar: string;
  logoRest: string;
  logoColor: "navy" | "teal";
  sector: string;
  modalSector: string;
  description: string;
  metric: string;
  caseStudySummary: string;
  caseStudyNote: string;
}

export interface TeamMember {
  id: string;
  name: string;
  title: string;
  bio: string;
  credibility: string;
  linkedinUrl: string;
  photo: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const NAV_LINKS = [
  { label: "Approach", href: "#approach" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Team", href: "#team" },
  { label: "FAQ", href: "#faq" },
];

export const TRUST_STATS: StatItem[] = [
  { value: "50+", label: "Years combined tech experience" },
  { value: "1,500", label: "Portfolio companies" },
  { value: "$120M", label: "Capital deployed" },
  { value: "100+", label: "Founders supported" },
];

export const APPROACH_CARDS: ApproachItem[] = [
  {
    id: "diligence",
    icon: "scan-search",
    title: "Rigorous Due Diligence",
    description:
      "Fundamental and market analysis, founder interviews, and thoughtful risk assessment before we commit capital.",
    outcome: "Conviction built on understanding.",
  },
  {
    id: "digital",
    icon: "chart",
    title: "Digital Transformation",
    description:
      "We help small and mid-sized businesses reach new customers and scale through smarter digital channels.",
    outcome: "More reach. Stronger growth.",
  },
  {
    id: "partnership",
    icon: "handshake",
    title: "Active Partnership",
    description:
      "We are not passive investors. We help you navigate market cycles and build lasting competitive advantages.",
    outcome: "Experienced people in your corner.",
  },
];

export const SUPPORT_ITEMS: SupportItem[] = [
  {
    id: "operator-support",
    icon: "briefcase",
    title: "Operator Support & Resources",
    description:
      "Work with people who have built, led, and scaled businesses. Turn the next big challenge into a clear plan.",
  },
  {
    id: "executive-network",
    icon: "users",
    title: "Executive & Founder Network",
    description:
      "The right introduction can change everything. Connect with leaders, peers, and expertise you can trust.",
  },
  {
    id: "shared-back-office",
    icon: "network",
    title: "Shared Back-Office",
    description:
      "Budgeting, marketing, and payroll, handled. A stronger operational foundation without adding to your plate.",
  },
];

export const CRITERIA_ITEMS: string[] = [
  "Annual revenue of $5–10M",
  "A complementary team across finance, sales, marketing, and operations",
  "A clear path to category leadership in a growing market",
  "Industries we focus on: [Industry 1], [Industry 2], [Industry 3]",
];

export const PROCESS_STEPS: StepItem[] = [
  {
    number: "01",
    title: "Submit your deck",
    description: "Share your business, your team, and the opportunity ahead.",
  },
  {
    number: "02",
    title: "Intro call",
    description: "Let’s get to know each other and explore the fit.",
  },
  {
    number: "03",
    title: "Due diligence",
    description:
      "We get to work understanding your business and its potential.",
  },
  {
    number: "04",
    title: "Term sheet & partnership",
    description: "Agree on the path forward. Start building together.",
  },
];

export const PORTFOLIO_COMPANIES: PortfolioCompany[] = [
  {
    id: "dspec",
    name: "DSpec",
    logoFirstChar: "D",
    logoRest: "Spec",
    logoColor: "navy",
    sector: "[SECTOR]",
    modalSector: "[Sector]",
    description: "[Business description: how DSpec helps its customers.]",
    metric: "[X]% [growth metric]",
    caseStudySummary:
      "[Add DSpec’s founding story, the growth challenge they faced, how Neural Investments partnered with the team, and the measurable outcomes achieved.]",
    caseStudyNote: "[Full case study to be supplied and verified.]",
  },
  {
    id: "salezshark",
    name: "SalezShark",
    logoFirstChar: "S",
    logoRest: "alezShark",
    logoColor: "teal",
    sector: "[SALES TECHNOLOGY]",
    modalSector: "[Sales technology]",
    description: "[Sales and customer relationship tools built for growing teams.]",
    metric: "[X]× [revenue growth]",
    caseStudySummary:
      "[Add SalezShark’s founding story, the growth challenge they faced, how Neural Investments partnered with the team, and the measurable outcomes achieved.]",
    caseStudyNote: "[Full case study to be supplied and verified.]",
  },
  {
    id: "hallwaze",
    name: "HallWaze",
    logoFirstChar: "H",
    logoRest: "allWaze",
    logoColor: "navy",
    sector: "[ENTERPRISE SOFTWARE]",
    modalSector: "[Enterprise software]",
    description:
      "[Connecting people and ideas through workplace collaboration.]",
    metric: "[X] [customers served]",
    caseStudySummary:
      "[Add HallWaze’s founding story, the growth challenge they faced, how Neural Investments partnered with the team, and the measurable outcomes achieved.]",
    caseStudyNote: "[Full case study to be supplied and verified.]",
  },
  {
    id: "1ramp",
    name: "1ramp.ai",
    logoFirstChar: "1",
    logoRest: "ramp.ai",
    logoColor: "teal",
    sector: "GOVCON PLATFORM",
    modalSector: "GovCon platform",
    description:
      "All-in-one GovCon app. [Describe the workflows 1ramp brings together for government contractors.]",
    metric: "[X] [growth metric]",
    caseStudySummary:
      "[Add 1ramp.ai’s founding story, the growth challenge they faced, how Neural Investments partnered with the team, and the measurable outcomes achieved.]",
    caseStudyNote: "[Full case study to be supplied and verified.]",
  },
  {
    id: "island-empire",
    name: "Island Empire Tech Systems",
    logoFirstChar: "I",
    logoRest: "sland Empire",
    logoColor: "navy",
    sector: "GOVERNMENT CONTRACTING",
    modalSector: "Government contracting",
    description:
      "[Government contracting technology and services. Describe what Island Empire Tech Systems delivers and for whom.]",
    metric: "[X] [growth metric]",
    caseStudySummary:
      "[Add Island Empire Tech Systems’s founding story, the growth challenge they faced, how Neural Investments partnered with the team, and the measurable outcomes achieved.]",
    caseStudyNote: "[Full case study to be supplied and verified.]",
  },
  {
    id: "kognentic",
    name: "kognentic.ai",
    logoFirstChar: "k",
    logoRest: "ognentic.ai",
    logoColor: "teal",
    sector: "AI GO-TO-MARKET",
    modalSector: "AI go-to-market",
    description:
      "Native AI GTM tool. [Describe how kognentic helps teams reach and win customers.]",
    metric: "[X] [growth metric]",
    caseStudySummary:
      "[Add kognentic.ai’s founding story, the growth challenge they faced, how Neural Investments partnered with the team, and the measurable outcomes achieved.]",
    caseStudyNote: "[Full case study to be supplied and verified.]",
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "saif-ahmad",
    name: "Saif Ahmad",
    title: "[Co-founder & Managing Partner]",
    bio: "[Add Saif’s experience building and scaling technology businesses, his investment focus, and the perspective he brings to founders.]",
    credibility: "[Former leadership role / notable achievement]",
    linkedinUrl: "https://www.linkedin.com/in/saifahmad",
    photo: "/images/saif-ahmad.svg",
  },
  {
    id: "aqil-syed",
    name: "Aqil Syed",
    title: "[Co-founder & Operating Partner]",
    bio: "[Add Aqil’s experience in technology and operations, his approach to hands-on partnership, and how he supports portfolio teams.]",
    credibility: "[Former leadership role / notable achievement]",
    linkedinUrl: "https://www.linkedin.com/in/aqilsyed",
    photo: "/images/aqil-syed.svg",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "dspec-voice",
    quote:
      "“[Neural Investments brought more than capital. They brought the right people, a clear plan, and the conviction to help us take our next step.]”",
    author: "[Founder name]",
    role: "[DSpec · Founder & CEO]",
  },
  {
    id: "salezshark-voice",
    quote:
      "“[Having experienced operators beside us changed the way we grew. We could focus on our customers while building a stronger business.]”",
    author: "[Founder name]",
    role: "[SalezShark · Founder & CEO]",
  },
  {
    id: "hallwaze-voice",
    quote:
      "“[The shared back office gave our team time back. The partnership helped us turn a promising business into a more scalable one.]”",
    author: "[Founder name]",
    role: "[HallWaze · Founder & CEO]",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "stage",
    question: "What stage do you invest in?",
    answer:
      "We focus on established businesses with $5–10M in annual revenue, a complementary leadership team, and room to grow. [Confirm any additional stage requirements.]",
  },
  {
    id: "check-size",
    question: "What check sizes do you write?",
    answer:
      "[Our typical investment ranges from $X to $XM.] We shape each investment around the business’s needs, growth plan, and the support we can provide.",
  },
  {
    id: "board-seats",
    question: "Do you take board seats?",
    answer:
      "[Board participation is agreed on a case-by-case basis.] Our goal is an active partnership with clear decision-making and support that fits your business.",
  },
  {
    id: "geography",
    question: "Do you invest outside Virginia?",
    answer:
      "We are based in Virginia. [Confirm the geographic scope of our investments.] If your business aligns with our focus, we welcome an initial conversation.",
  },
  {
    id: "first-pitch",
    question: "What should my first pitch include?",
    answer:
      "Tell us what you do, who you serve, and why your team is positioned to win. Include your current revenue, growth history, market opportunity, funding needs, and a short pitch deck.",
  },
];

export const INDUSTRY_OPTIONS = [
  "[Industry 1]",
  "[Industry 2]",
  "[Industry 3]",
  "Other",
];

export const STAGE_OPTIONS = [
  "Established business",
  "Growth / scaling",
  "Early stage",
  "Other",
];
