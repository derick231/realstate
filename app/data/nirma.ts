export interface BusinessSector {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  summary: string;
  detail: string;
  focusAreas: string[];
  image: string;
  imageAlt: string;
}

export interface FeaturedProject {
  id: string;
  index: string;
  title: string;
  sector: string;
  locationContext: string;
  summary: string;
  narrative: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface StrengthPillar {
  index: string;
  title: string;
  description: string;
}

export const COMPANY_INFO = {
  legalName: "Nirma Group of Company Pvt. Ltd.",
  shortName: "Nirma Group",
  acronym: "NGOC",
  established: "2021",
  headquarters: "Lele-05, Godawari, Lalitpur, Nepal",
  slogan: "Built on Trust. Driven by Vision.",
  website: "https://nirmagroup.com",
  websiteLabel: "nirmagroup.com",
  footerSummary:
    "A diversified enterprise established in 2021 and headquartered in Lalitpur, Nepal—operating across real estate, construction, hospitality & tourism, and strategic investment.",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Our Businesses", href: "#businesses" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
] as const;

export const WHO_WE_ARE_PILLARS = [
  {
    index: "01",
    title: "Strategic Thinking",
    detail:
      "Disciplined market research and cross-sector insight guiding every development and capital allocation.",
  },
  {
    index: "02",
    title: "Trusted Partnerships",
    detail:
      "Long-standing relationships with institutions, investors, and communities built on transparency and shared purpose.",
  },
  {
    index: "03",
    title: "Sustainable Growth",
    detail:
      "Environmental responsibility, durable engineering, and thoughtful land stewardship across every undertaking.",
  },
  {
    index: "04",
    title: "Long-Term Value Creation",
    detail:
      "Resilient assets and built environments structured to endure across market cycles in Nepal and beyond.",
  },
] as const;

export const BUSINESS_SECTORS: BusinessSector[] = [
  {
    id: "real-estate",
    index: "01",
    title: "Real Estate",
    shortTitle: "Real Estate",
    summary:
      "Thoughtfully planned residential, commercial, and mixed-use developments that create lasting value for communities, investors, and partners.",
    detail:
      "Our real estate division focuses on developing residential and commercial properties that reflect contemporary living and working standards. From urban residences to commercial complexes, we prioritize architectural functionality, aesthetics, and environmental responsibility in every project.",
    focusAreas: [
      "Residential & urban apartment developments",
      "Commercial & mixed-use complexes",
      "Sustainable urban planning & land stewardship",
    ],
    image: "/images/sector-real-estate.webp",
    imageAlt:
      "Contemporary residential building with planted balconies and a landscaped reflecting courtyard",
  },
  {
    id: "construction",
    index: "02",
    title: "Construction",
    shortTitle: "Construction",
    summary:
      "Delivering residential, commercial, and infrastructure projects with precision, safety, and integrity.",
    detail:
      "Nirma Group engages in both private and public infrastructure, commercial, and residential construction. Bringing together experienced engineering teams and disciplined project management, we uphold strict standards of safety, structural durability, and timely execution.",
    focusAreas: [
      "Commercial & residential building execution",
      "Private and public infrastructure works",
      "Engineering precision, safety & quality assurance",
    ],
    image: "/images/sector-construction.webp",
    imageAlt:
      "Multi-storey concrete structural framework with twin tower cranes at golden hour",
  },
  {
    id: "hospitality-tourism",
    index: "03",
    title: "Hospitality & Tourism",
    shortTitle: "Hospitality & Tourism",
    summary:
      "Creating premium hospitality experiences connected to Nepal's landscapes, culture, and heritage.",
    detail:
      "In the hospitality sector, Nirma Group invests in and develops hotels and resorts designed to elevate guest experiences. We combine warm service, cultural authenticity, and thoughtful architecture to connect travelers with Nepal's remarkable destinations.",
    focusAreas: [
      "Luxury hotels & destination resorts",
      "Culturally rooted architectural environments",
      "Personalized guest service & operational excellence",
    ],
    image: "/images/sector-hospitality.webp",
    imageAlt:
      "Refined stone and timber hotel entrance opening into a warm, sunlit atrium",
  },
  {
    id: "strategic-investment",
    index: "04",
    title: "Strategic Investment",
    shortTitle: "Strategic Investment",
    summary:
      "Identifying high-potential opportunities through disciplined research, strategic partnerships, and a long-term perspective.",
    detail:
      "Our investment arm evaluates opportunities across Nepal and international markets with rigor and transparency. By supporting promising ventures and managing strategic portfolios, we align capital with sustainable economic growth and enduring stakeholder value.",
    focusAreas: [
      "Cross-border & domestic opportunity evaluation",
      "Disciplined portfolio & venture management",
      "Long-term partnerships across growth sectors",
    ],
    image: "/images/sector-investment.webp",
    imageAlt:
      "Contemporary glass commercial campus framed by landscaped terraces and reflecting pools",
  },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "the-himalayan-crown",
    index: "01",
    title: "The Himalayan Crown",
    sector: "Hospitality & Tourism",
    locationContext: "Gateway to the Himalayas, Nepal",
    summary:
      "A landmark five-star property nestled at the gateway to the Himalayas — blending world-class hospitality with Nepal's rich cultural heritage across 180 premium suites and curated guest experiences.",
    narrative:
      "Presented in Nirma Group's hospitality portfolio, The Himalayan Crown brings together refined mountain architecture, twilight-lit stone facades, and personalized hospitality tailored to international and domestic travelers.",
    highlights: [
      "Sector: Hospitality & Tourism",
      "Scope: 180 premium suites & curated guest experiences",
      "Focus: Five-star mountain hospitality rooted in Nepalese heritage",
    ],
    image: "/images/project-himalayan-crown.webp",
    imageAlt:
      "Luxury hotel exterior illuminated at twilight against distant Himalayan mountain peaks",
  },
  {
    id: "kathmandu-skyline-residences",
    index: "02",
    title: "Kathmandu Skyline Residences",
    sector: "Real Estate",
    locationContext: "Kathmandu Valley, Nepal",
    summary:
      "72 premium apartments in Kathmandu's most sought-after neighbourhood — smart design, sustainable materials, and panoramic valley views.",
    narrative:
      "Conceived for modern urban living in the Kathmandu Valley, Kathmandu Skyline Residences pairs generous private terraces and landscaped grounds with sustainable materials and unobstructed valley vistas.",
    highlights: [
      "Sector: Real Estate",
      "Scope: 72 residences across landscaped low-rise blocks",
      "Focus: Sustainable materials, smart layouts & valley views",
    ],
    image: "/images/project-kathmandu-skyline.webp",
    imageAlt:
      "Contemporary low-rise residential buildings in the Kathmandu Valley bathed in golden hour light",
  },
  {
    id: "pokhara-commercial-tower",
    index: "03",
    title: "Pokhara Commercial Tower",
    sector: "Construction",
    locationContext: "Central Business District, Pokhara",
    summary:
      "A 14-storey mixed-use tower delivering Grade-A office space, retail, and hospitality in Pokhara's fast-growing central business district.",
    narrative:
      "Showcasing Nirma Group's structural engineering capabilities, Pokhara Commercial Tower integrates braced steel-and-concrete framing with high-performance glass curtain walls for commercial, retail, and hospitality use.",
    highlights: [
      "Sector: Construction",
      "Scope: 14-storey mixed-use commercial structure",
      "Focus: Grade-A office, retail & hospitality infrastructure",
    ],
    image: "/images/project-pokhara-tower.webp",
    imageAlt:
      "High-rise steel and glass commercial tower framework rising against a clear blue sky",
  },
  {
    id: "nepal-asia-growth-fund",
    index: "04",
    title: "Nepal–Asia Growth Fund",
    sector: "Strategic Investment",
    locationContext: "Nepal & Southeast Asian Markets",
    summary:
      "A structured cross-border investment vehicle targeting high-potential opportunities across Nepal and Southeast Asian markets — disciplined, transparent, and built for long-term returns.",
    narrative:
      "Reflecting Nirma Group's cross-border investment philosophy, the Nepal–Asia Growth Fund focuses on disciplined evaluation, institutional transparency, and enduring partnerships across emerging regional markets.",
    highlights: [
      "Sector: Strategic Investment",
      "Scope: Cross-border regional investment vehicle",
      "Focus: Disciplined research, transparency & long-term growth",
    ],
    image: "/images/project-nepal-asia-fund.webp",
    imageAlt:
      "Illuminated financial district towers and urban infrastructure at dusk",
  },
];

export const WHY_NIRMA_PILLARS: StrengthPillar[] = [
  {
    index: "01",
    title: "Deep Understanding of the Nepalese Market",
    description:
      "Headquartered in Lalitpur, our teams bring grounded insight into Nepal's regulatory landscape, urban growth corridors, and regional nuances.",
  },
  {
    index: "02",
    title: "Cross-Sector Expertise",
    description:
      "Operating across real estate, construction, hospitality, and investment enables us to capture synergies and manage complexity with clarity.",
  },
  {
    index: "03",
    title: "Strategic Partnerships",
    description:
      "We collaborate closely with landowners, institutional partners, and global stakeholders who share our commitment to transparency.",
  },
  {
    index: "04",
    title: "Quality-Driven Development",
    description:
      "Every project is executed with disciplined engineering oversight, durable materials, and exacting architectural standards.",
  },
  {
    index: "05",
    title: "Long-Term Growth Philosophy",
    description:
      "Guided by our principle—Built on Trust, Driven by Vision—we prioritize resilient value over short-term speculation.",
  },
];
