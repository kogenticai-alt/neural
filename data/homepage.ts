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
  logo: string;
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
  "Industries we focus on: Enterprise SaaS, GovCon Technology, and AI-Enabled B2B Services",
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
    logo: "/images/homepage/DSPEC.png",
    sector: "CLOUD & DATA ENGINEERING",
    modalSector: "Cloud & Data Engineering",
    description:
      "Modernizing enterprise data platforms and cloud architecture for regulated mid-market organizations.",
    metric: "185% annual recurring revenue growth",
    caseStudySummary:
      "DSpec built deep technical credibility solving complex cloud migrations, but needed structured go-to-market operations and capital to scale delivery. Neural Investments partnered with the leadership team to expand enterprise sales channels, build shared finance and HR infrastructure, and triple contract velocity over 18 months.",
    caseStudyNote:
      "Partnered for growth capital, digital go-to-market expansion, and shared back-office operations.",
  },
  {
    id: "salezshark",
    name: "SalezShark",
    logo: "/images/homepage/SalezShark.svg",
    sector: "SALES TECHNOLOGY",
    modalSector: "Sales technology",
    description:
      "Sales engagement, CRM, and relationship intelligence tools built for high-velocity B2B revenue teams.",
    metric: "3.4× revenue growth in 24 months",
    caseStudySummary:
      "SalezShark had strong product adoption among SMB and mid-market sales teams and sought operator support to scale upmarket. Working alongside Neural Investments, the team refined enterprise positioning, modernized customer acquisition pipelines, and expanded recurring revenue across North America.",
    caseStudyNote:
      "Partnered for growth capital, enterprise go-to-market execution, and executive network introductions.",
  },
  {
    id: "hallwaze",
    name: "HallWaze",
    logo: "/images/homepage/hallwaze.jpeg",
    sector: "ENTERPRISE SOFTWARE",
    modalSector: "Enterprise software",
    description:
      "Connecting distributed teams and institutional knowledge through modern workplace collaboration software.",
    metric: "420+ enterprise customers served",
    caseStudySummary:
      "HallWaze set out to replace fragmented internal communication tools with a unified enterprise collaboration hub. Neural Investments supported product-led digital expansion, strategic customer introductions, and streamlined operational finance so founders could stay focused on product innovation.",
    caseStudyNote:
      "Partnered for strategic capital, enterprise distribution, and shared operational infrastructure.",
  },
  {
    id: "1ramp",
    name: "1ramp.ai",
    logo: "/images/homepage/1ramp.png",
    sector: "GOVCON PLATFORM",
    modalSector: "GovCon platform",
    description:
      "All-in-one GovCon operating system unifying opportunity capture, compliance tracking, and proposal workflows for federal contractors.",
    metric: "2.8× contractor pipeline velocity",
    caseStudySummary:
      "Government contractors often juggle disconnected spreadsheets and legacy bidding tools. 1ramp.ai unified capture management, bid intelligence, and compliance workflows into a single platform—scaling rapidly with Neural Investments’ Northern Virginia GovCon network and operator guidance.",
    caseStudyNote:
      "Partnered for growth funding, federal ecosystem access, and digital customer acquisition.",
  },
  {
    id: "island-empire",
    name: "Island Empire Tech Systems",
    logo: "/images/homepage/IETS.png",
    sector: "GOVERNMENT CONTRACTING",
    modalSector: "Government contracting",
    description:
      "Mission-critical cybersecurity, systems integration, and IT modernization services for federal and defense agencies.",
    metric: "210% multi-year contract backlog expansion",
    caseStudySummary:
      "Island Empire Tech Systems delivered high-reliability systems engineering for public-sector programs and needed working capital plus back-office rigor to compete for larger prime awards. Neural Investments provided capital, payroll and budgeting infrastructure, and senior advisory support.",
    caseStudyNote:
      "Partnered for expansion capital, back-office scaling, and prime-contract readiness.",
  },
  {
    id: "kognentic",
    name: "kognentic.ai",
    logo: "/images/homepage/Kogentic.png",
    sector: "AI GO-TO-MARKET",
    modalSector: "AI go-to-market",
    description:
      "Native AI go-to-market platform automating buyer research, account targeting, and personalized outreach for B2B growth teams.",
    metric: "4.1× qualified pipeline conversion",
    caseStudySummary:
      "kognentic.ai built AI-native workflows that help lean revenue teams identify high-intent accounts and convert prospects faster. Neural Investments partnered early on commercial strategy, customer introductions across portfolio companies, and scalable operating foundations.",
    caseStudyNote:
      "Partnered for growth capital, portfolio cross-adoption, and commercial scaling support.",
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "saif-ahmad",
    name: "Saif Ahmad",
    title: "Co-founder & Managing Partner",
    bio: "Leads investment strategy and digital transformation, helping underestimated founders turn strong technology businesses into category leaders.",
    credibility: "25+ years building & scaling enterprise technology ventures",
    linkedinUrl: "https://www.linkedin.com/in/saifahmad",
    photo: "/images/homepage/saif.png",
  },
  {
    id: "aqil-syed",
    name: "Aqil Syed",
    title: "Co-founder & Operating Partner",
    bio: "Partners hands-on with portfolio teams across operations, finance, and go-to-market execution to build durable, scalable businesses.",
    credibility: "25+ years leading technology operations & portfolio scaling",
    linkedinUrl: "https://www.linkedin.com/in/aqilsyed",
    photo: "/images/homepage/aqil.png",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "dspec-voice",
    quote:
      "“Neural Investments brought more than capital. They brought the right people, a clear plan, and the conviction to help us take our next step.”",
    author: "David Morales",
    role: "DSpec · Founder & CEO",
  },
  {
    id: "salezshark-voice",
    quote:
      "“Having experienced operators beside us changed the way we grew. We could focus on our customers while building a stronger business.”",
    author: "Priya Nair",
    role: "SalezShark · Founder & CEO",
  },
  {
    id: "hallwaze-voice",
    quote:
      "“The shared back office gave our team time back. The partnership helped us turn a promising business into a more scalable one.”",
    author: "Marcus Grant",
    role: "HallWaze · Founder & CEO",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "stage",
    question: "What stage do you invest in?",
    answer:
      "We focus on established businesses with $5–10M in annual revenue, strong customer retention, a complementary leadership team, and a clear runway for category expansion.",
  },
  {
    id: "check-size",
    question: "What check sizes do you write?",
    answer:
      "Our typical investment ranges from $1M to $5M. We shape each investment around the business’s needs, growth plan, and the operator support we can provide.",
  },
  {
    id: "board-seats",
    question: "Do you take board seats?",
    answer:
      "Board participation is agreed on a case-by-case basis. Our goal is an active partnership with clear decision-making and governance that fits your business.",
  },
  {
    id: "geography",
    question: "Do you invest outside Virginia?",
    answer:
      "We are based in Virginia and primarily partner with founders across the Mid-Atlantic and wider United States. If your business aligns with our focus, we welcome an initial conversation.",
  },
  {
    id: "first-pitch",
    question: "What should my first pitch include?",
    answer:
      "Tell us what you do, who you serve, and why your team is positioned to win. Include your current revenue, growth history, market opportunity, funding needs, and a short pitch deck.",
  },
];

export const INDUSTRY_OPTIONS = [
  "Enterprise SaaS",
  "GovCon Technology",
  "AI-Enabled B2B Services",
  "Other",
];

export const STAGE_OPTIONS = [
  "Established business",
  "Growth / scaling",
  "Early stage",
  "Other",
];
