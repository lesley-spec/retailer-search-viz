import imgScreenShot20220222At5052 from "figma:asset/6c3062683f82c88239648126e112accd5aa028dd.png";

export interface EarnItemData {
  title: string;
  subtitle: string;
  earnLabel: string;
  earnValue: string;
}

export interface ProgramDetail {
  label: string;
  value: string;
}

export interface BrandCatalogEntry {
  logoImage?: string;
  initials: string;
  verified: boolean;
  itp: boolean;
  isNew: boolean;
  size: string;
  country: string;
  countryFlag: "us" | "de" | "global";
  categories: string;
  website: string;
  instagram: string;
  facebook: string;
  trackingLink: string;
  description: string;
  lookingFor: string;
  businessModels: string[];
  epc: string;
  responseRate: string;
  approvalRate: string;
  fundingStatus: string;
  earnItems: EarnItemData[];
  programDetails: ProgramDetail[];
  performanceSummary: ProgramDetail[];
  contact: ProgramDetail[];
}

export const brandCatalog: Record<string, BrandCatalogEntry> = {
  Adidas: {
    logoImage: imgScreenShot20220222At5052,
    initials: "AD",
    verified: true,
    itp: true,
    isNew: true,
    size: "Large",
    country: "United States",
    countryFlag: "us",
    categories: "Women's Apparel · Men's Apparel · Shoes",
    website: "www.adidas.com",
    instagram: "@adidas",
    facebook: "@adidasUS",
    trackingLink: "https://adidas.7eer.net/c/39787/9",
    description: "Adidas lives and breathes sports, creating high-performance footwear and apparel designed to keep athletes on top of their game.",
    lookingFor: "A partner is a great match if they are sportswear and sneaker enthusiasts.",
    businessModels: ["Content", "Email", "Social Media/Influencers"],
    epc: "$2.84",
    responseRate: "76%",
    approvalRate: "85%",
    fundingStatus: "100%",
    earnItems: [
      { title: "Sale", subtitle: "30 day referral window", earnLabel: "Earn", earnValue: "10%" },
      { title: "Mobile Sale", subtitle: "30 day referral window", earnLabel: "Earn", earnValue: "8%" },
      { title: "Subscription", subtitle: "30 day referral window", earnLabel: "Earn", earnValue: "$7.00" },
      { title: "Campaigns", subtitle: "3 active", earnLabel: "Earn up to", earnValue: "$2500.00" },
    ],
    programDetails: [
      { label: "Program ID", value: "102937" },
      { label: "Network", value: "impact.com" },
      { label: "Cookie Duration", value: "30 days" },
      { label: "Program Type", value: "CPS, CPA" },
      { label: "Status", value: "Active" },
      { label: "Joined", value: "Jan 15, 2025" },
      { label: "Last Updated", value: "Feb 10, 2026" },
    ],
    performanceSummary: [
      { label: "Total Clicks (30 days)", value: "1,243" },
      { label: "Conversions (30 days)", value: "87" },
      { label: "Conversion Rate", value: "7.0%" },
      { label: "Total Earnings", value: "$1,435.00" },
      { label: "Avg. Order Value", value: "$65.00" },
    ],
    contact: [
      { label: "Affiliate Manager", value: "Sarah Johnson" },
      { label: "Email", value: "affiliates@adidas.com" },
      { label: "Response Time", value: "Within 24 hours" },
    ],
  },
  Nike: {
    initials: "NK",
    verified: true,
    itp: true,
    isNew: false,
    size: "Large",
    country: "United States",
    countryFlag: "us",
    categories: "Athletic Wear · Sneakers · Sportswear",
    website: "www.nike.com",
    instagram: "@nike",
    facebook: "@nike",
    trackingLink: "https://nike.7eer.net/c/39787/12",
    description: "Nike is the world's leading sports brand, offering innovative footwear, apparel, and equipment for athletes of every level.",
    lookingFor: "Fitness influencers, lifestyle creators, and sneaker culture enthusiasts who inspire audiences to move.",
    businessModels: ["Content", "Social Media/Influencers", "Paid Search"],
    epc: "$3.12",
    responseRate: "82%",
    approvalRate: "90%",
    fundingStatus: "100%",
    earnItems: [
      { title: "Sale", subtitle: "30 day referral window", earnLabel: "Earn", earnValue: "8%" },
      { title: "Mobile Sale", subtitle: "30 day referral window", earnLabel: "Earn", earnValue: "6%" },
      { title: "App Install", subtitle: "7 day referral window", earnLabel: "Earn", earnValue: "$2.50" },
      { title: "Campaigns", subtitle: "5 active", earnLabel: "Earn up to", earnValue: "$5000.00" },
    ],
    programDetails: [
      { label: "Program ID", value: "102938" },
      { label: "Network", value: "impact.com" },
      { label: "Cookie Duration", value: "30 days" },
      { label: "Program Type", value: "CPS, CPI" },
      { label: "Status", value: "Active" },
      { label: "Joined", value: "Nov 3, 2024" },
      { label: "Last Updated", value: "Feb 12, 2026" },
    ],
    performanceSummary: [
      { label: "Total Clicks (30 days)", value: "982" },
      { label: "Conversions (30 days)", value: "64" },
      { label: "Conversion Rate", value: "6.5%" },
      { label: "Total Earnings", value: "$2,112.50" },
      { label: "Avg. Order Value", value: "$88.00" },
    ],
    contact: [
      { label: "Affiliate Manager", value: "James Williams" },
      { label: "Email", value: "partners@nike.com" },
      { label: "Response Time", value: "Within 12 hours" },
    ],
  },
  "By Humankind": {
    initials: "BH",
    verified: true,
    itp: false,
    isNew: true,
    size: "Medium",
    country: "United States",
    countryFlag: "us",
    categories: "Personal Care · Sustainability · Health",
    website: "www.byhumankind.com",
    instagram: "@byhumankind",
    facebook: "@byhumankind",
    trackingLink: "https://byhumankind.7eer.net/c/39787/15",
    description: "By Humankind creates sustainable personal care products that reduce single-use plastic waste without compromising quality.",
    lookingFor: "Eco-conscious creators, wellness bloggers, and sustainability advocates.",
    businessModels: ["Content", "Email", "Social Media/Influencers"],
    epc: "$1.95",
    responseRate: "88%",
    approvalRate: "92%",
    fundingStatus: "100%",
    earnItems: [
      { title: "Sale", subtitle: "45 day referral window", earnLabel: "Earn", earnValue: "10%" },
      { title: "Subscription", subtitle: "45 day referral window", earnLabel: "Earn", earnValue: "15%" },
      { title: "Campaigns", subtitle: "2 active", earnLabel: "Earn up to", earnValue: "$500.00" },
    ],
    programDetails: [
      { label: "Program ID", value: "103421" },
      { label: "Network", value: "impact.com" },
      { label: "Cookie Duration", value: "45 days" },
      { label: "Program Type", value: "CPS" },
      { label: "Status", value: "Active" },
      { label: "Joined", value: "Mar 22, 2025" },
      { label: "Last Updated", value: "Feb 14, 2026" },
    ],
    performanceSummary: [
      { label: "Total Clicks (30 days)", value: "567" },
      { label: "Conversions (30 days)", value: "42" },
      { label: "Conversion Rate", value: "7.4%" },
      { label: "Total Earnings", value: "$890.00" },
      { label: "Avg. Order Value", value: "$38.00" },
    ],
    contact: [
      { label: "Affiliate Manager", value: "Emily Chen" },
      { label: "Email", value: "affiliates@byhumankind.com" },
      { label: "Response Time", value: "Within 24 hours" },
    ],
  },
  Boldbody: {
    initials: "BB",
    verified: true,
    itp: false,
    isNew: false,
    size: "Medium",
    country: "United States",
    countryFlag: "us",
    categories: "Fitness · Supplements · Athleisure",
    website: "www.boldbody.com",
    instagram: "@boldbody",
    facebook: "@boldbody",
    trackingLink: "https://boldbody.7eer.net/c/39787/18",
    description: "Boldbody empowers athletes with premium supplements, athleisure apparel, and fitness accessories designed for peak performance.",
    lookingFor: "Fitness influencers, gym enthusiasts, and wellness creators with engaged audiences.",
    businessModels: ["Content", "Social Media/Influencers", "Coupon/Deal"],
    epc: "$4.50",
    responseRate: "70%",
    approvalRate: "78%",
    fundingStatus: "100%",
    earnItems: [
      { title: "Sale", subtitle: "30 day referral window", earnLabel: "Earn", earnValue: "$250 CPA" },
      { title: "Lead", subtitle: "14 day referral window", earnLabel: "Earn", earnValue: "$15.00" },
      { title: "Campaigns", subtitle: "1 active", earnLabel: "Earn up to", earnValue: "$1000.00" },
    ],
    programDetails: [
      { label: "Program ID", value: "104582" },
      { label: "Network", value: "impact.com" },
      { label: "Cookie Duration", value: "30 days" },
      { label: "Program Type", value: "CPA, CPL" },
      { label: "Status", value: "Active" },
      { label: "Joined", value: "Aug 10, 2024" },
      { label: "Last Updated", value: "Feb 09, 2026" },
    ],
    performanceSummary: [
      { label: "Total Clicks (30 days)", value: "324" },
      { label: "Conversions (30 days)", value: "12" },
      { label: "Conversion Rate", value: "3.7%" },
      { label: "Total Earnings", value: "$3,000.00" },
      { label: "Avg. Order Value", value: "$120.00" },
    ],
    contact: [
      { label: "Affiliate Manager", value: "Marcus Rivera" },
      { label: "Email", value: "partners@boldbody.com" },
      { label: "Response Time", value: "Within 48 hours" },
    ],
  },
  TechCrunch: {
    initials: "TC",
    verified: true,
    itp: true,
    isNew: false,
    size: "Large",
    country: "United States",
    countryFlag: "us",
    categories: "Technology · Media · SaaS",
    website: "www.techcrunch.com",
    instagram: "@techcrunch",
    facebook: "@techcrunch",
    trackingLink: "https://techcrunch.7eer.net/c/39787/22",
    description: "TechCrunch is the leading technology media property offering sponsored content and affiliate partnerships for tech products and SaaS tools.",
    lookingFor: "Tech reviewers, SaaS bloggers, and startup ecosystem influencers.",
    businessModels: ["Content", "Email", "Paid Search"],
    epc: "$5.20",
    responseRate: "65%",
    approvalRate: "72%",
    fundingStatus: "100%",
    earnItems: [
      { title: "Sale", subtitle: "14 day referral window", earnLabel: "Earn", earnValue: "12%" },
      { title: "Lead", subtitle: "30 day referral window", earnLabel: "Earn", earnValue: "$25.00" },
      { title: "Subscription", subtitle: "30 day referral window", earnLabel: "Earn", earnValue: "20%" },
      { title: "Campaigns", subtitle: "4 active", earnLabel: "Earn up to", earnValue: "$3500.00" },
    ],
    programDetails: [
      { label: "Program ID", value: "105291" },
      { label: "Network", value: "impact.com" },
      { label: "Cookie Duration", value: "14 days" },
      { label: "Program Type", value: "CPS, CPL" },
      { label: "Status", value: "Active" },
      { label: "Joined", value: "Jun 1, 2024" },
      { label: "Last Updated", value: "Feb 13, 2026" },
    ],
    performanceSummary: [
      { label: "Total Clicks (30 days)", value: "2,341" },
      { label: "Conversions (30 days)", value: "156" },
      { label: "Conversion Rate", value: "6.7%" },
      { label: "Total Earnings", value: "$4,680.00" },
      { label: "Avg. Order Value", value: "$95.00" },
    ],
    contact: [
      { label: "Affiliate Manager", value: "David Park" },
      { label: "Email", value: "affiliates@techcrunch.com" },
      { label: "Response Time", value: "Within 24 hours" },
    ],
  },
  Shopify: {
    initials: "SH",
    verified: true,
    itp: false,
    isNew: false,
    size: "Large",
    country: "United States",
    countryFlag: "us",
    categories: "E-commerce · Technology · SaaS",
    website: "www.shopify.com",
    instagram: "@shopify",
    facebook: "@shopify",
    trackingLink: "https://shopify.7eer.net/c/39787/25",
    description: "Shopify powers millions of businesses worldwide, providing everything entrepreneurs need to start, run, and grow an online store.",
    lookingFor: "E-commerce educators, business coaches, and entrepreneurship content creators.",
    businessModels: ["Content", "Email", "Social Media/Influencers", "Paid Search"],
    epc: "$2.10",
    responseRate: "74%",
    approvalRate: "80%",
    fundingStatus: "100%",
    earnItems: [
      { title: "Referral", subtitle: "30 day referral window", earnLabel: "Earn", earnValue: "$58 CPA" },
      { title: "Plus Plan", subtitle: "30 day referral window", earnLabel: "Earn", earnValue: "$2000 CPA" },
      { title: "Campaigns", subtitle: "3 active", earnLabel: "Earn up to", earnValue: "$5000.00" },
    ],
    programDetails: [
      { label: "Program ID", value: "106743" },
      { label: "Network", value: "impact.com" },
      { label: "Cookie Duration", value: "30 days" },
      { label: "Program Type", value: "CPA" },
      { label: "Status", value: "Active" },
      { label: "Joined", value: "Sep 12, 2024" },
      { label: "Last Updated", value: "Feb 11, 2026" },
    ],
    performanceSummary: [
      { label: "Total Clicks (30 days)", value: "876" },
      { label: "Conversions (30 days)", value: "29" },
      { label: "Conversion Rate", value: "3.3%" },
      { label: "Total Earnings", value: "$1,682.00" },
      { label: "Avg. Order Value", value: "N/A" },
    ],
    contact: [
      { label: "Affiliate Manager", value: "Rachel Kim" },
      { label: "Email", value: "affiliates@shopify.com" },
      { label: "Response Time", value: "Within 24 hours" },
    ],
  },
  Olynvolt: {
    initials: "OL",
    verified: false,
    itp: false,
    isNew: true,
    size: "Small",
    country: "United States",
    countryFlag: "us",
    categories: "Health · Wellness · Recovery",
    website: "www.olynvolt.com",
    instagram: "@olynvolt",
    facebook: "@olynvolt",
    trackingLink: "https://olynvolt.7eer.net/c/39787/36",
    description: "Olynvolt creates innovative muscle recovery and pain relief devices using advanced electrical stimulation technology.",
    lookingFor: "Fitness recovery creators, health bloggers, and physical therapy influencers.",
    businessModels: ["Content", "Social Media/Influencers"],
    epc: "$0.90",
    responseRate: "60%",
    approvalRate: "65%",
    fundingStatus: "85%",
    earnItems: [
      { title: "Sale", subtitle: "30 day referral window", earnLabel: "Earn", earnValue: "5%" },
      { title: "Campaigns", subtitle: "1 active", earnLabel: "Earn up to", earnValue: "$200.00" },
    ],
    programDetails: [
      { label: "Program ID", value: "108543" },
      { label: "Network", value: "impact.com" },
      { label: "Cookie Duration", value: "30 days" },
      { label: "Program Type", value: "CPS" },
      { label: "Status", value: "Pending" },
      { label: "Joined", value: "Feb 15, 2026" },
    ],
    performanceSummary: [
      { label: "Total Clicks (30 days)", value: "0" },
      { label: "Conversions (30 days)", value: "0" },
      { label: "Conversion Rate", value: "0%" },
      { label: "Total Earnings", value: "$0.00" },
    ],
    contact: [
      { label: "Affiliate Manager", value: "Pending Assignment" },
      { label: "Email", value: "affiliates@olynvolt.com" },
    ],
  },
  "1 Up Nutrition": {
    initials: "1U",
    verified: true,
    itp: false,
    isNew: false,
    size: "Medium",
    country: "United States",
    countryFlag: "us",
    categories: "Fitness · Nutrition · Supplements",
    website: "www.1upnutrition.com",
    instagram: "@1upnutrition",
    facebook: "@1upnutrition",
    trackingLink: "https://1upnutrition.7eer.net/c/39787/40",
    description: "1 Up Nutrition offers premium sports nutrition supplements formulated for athletes and fitness enthusiasts seeking peak performance.",
    lookingFor: "Fitness trainers, bodybuilding influencers, and nutrition-focused content creators.",
    businessModels: ["Content", "Social Media/Influencers", "Coupon/Deal"],
    epc: "$3.80",
    responseRate: "68%",
    approvalRate: "75%",
    fundingStatus: "100%",
    earnItems: [
      { title: "Sale", subtitle: "30 day referral window", earnLabel: "Earn", earnValue: "$250 CPA" },
      { title: "Lead", subtitle: "14 day referral window", earnLabel: "Earn", earnValue: "$10.00" },
    ],
    programDetails: [
      { label: "Program ID", value: "109321" },
      { label: "Network", value: "impact.com" },
      { label: "Cookie Duration", value: "30 days" },
      { label: "Program Type", value: "CPA, CPL" },
      { label: "Status", value: "Paused" },
      { label: "Joined", value: "Oct 5, 2024" },
      { label: "Last Updated", value: "Jan 28, 2026" },
    ],
    performanceSummary: [
      { label: "Total Clicks (30 days)", value: "145" },
      { label: "Conversions (30 days)", value: "3" },
      { label: "Conversion Rate", value: "2.1%" },
      { label: "Total Earnings", value: "$750.00" },
    ],
    contact: [
      { label: "Affiliate Manager", value: "Tony Martinez" },
      { label: "Email", value: "affiliates@1upnutrition.com" },
      { label: "Response Time", value: "Within 72 hours" },
    ],
  },
};
