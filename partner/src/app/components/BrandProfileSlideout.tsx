import { useEffect, useState, useRef } from "react";
import { X, ChevronLeft, ChevronRight, Heart, Mail, MessageCircle, Globe, Copy, TrendingUp, TrendingDown, Send } from "lucide-react";
import type { BrandProfileData } from "./BrandProfileContext";
import imgScreenShot20220222At5052 from "figma:asset/6c3062683f82c88239648126e112accd5aa028dd.png";
import svgPaths from "../../imports/svg-uo93bua7xz";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts";

/* ============ Types ============ */

interface BrandProfileSlideoutProps {
  isOpen: boolean;
  onClose: () => void;
  brandData: BrandProfileData | null;
}

interface EarnItemData {
  title: string;
  subtitle: string;
  earnLabel: string;
  earnValue: string;
}

interface ProgramDetail {
  label: string;
  value: string;
}

interface BrandCatalogEntry {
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

/* ============ Brand Catalog ============ */

const brandCatalog: Record<string, BrandCatalogEntry> = {
  Adidas: {
    logoImage: imgScreenShot20220222At5052,
    initials: "AD",
    verified: true,
    itp: true,
    isNew: true,
    size: "Large",
    country: "United States",
    countryFlag: "us",
    categories: "Women's Apparel \u00b7 Men's Apparel \u00b7 Shoes",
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
    categories: "Athletic Wear \u00b7 Sneakers \u00b7 Sportswear",
    website: "www.nike.com",
    instagram: "@nike",
    facebook: "@nike",
    trackingLink: "https://nike.7eer.net/c/39787/12",
    description: "Nike is the world\u2019s leading sports brand, offering innovative footwear, apparel, and equipment for athletes of every level.",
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
    categories: "Personal Care \u00b7 Sustainability \u00b7 Health",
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
    categories: "Fitness \u00b7 Supplements \u00b7 Athleisure",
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
    categories: "Technology \u00b7 Media \u00b7 SaaS",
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
    categories: "E-commerce \u00b7 Technology \u00b7 SaaS",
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
  "Marriot Bonvoy": {
    initials: "MB",
    verified: true,
    itp: true,
    isNew: false,
    size: "Large",
    country: "United States",
    countryFlag: "us",
    categories: "Travel \u00b7 Hospitality \u00b7 Hotels",
    website: "www.marriott.com",
    instagram: "@marriottbonvoy",
    facebook: "@marriottbonvoy",
    trackingLink: "https://marriott.7eer.net/c/39787/30",
    description: "Marriott Bonvoy is the travel program of Marriott International, offering exclusive rates and experiences at over 8,000 properties worldwide.",
    lookingFor: "Travel bloggers, luxury lifestyle creators, and points/miles enthusiasts.",
    businessModels: ["Content", "Email", "Social Media/Influencers"],
    epc: "$3.45",
    responseRate: "80%",
    approvalRate: "88%",
    fundingStatus: "100%",
    earnItems: [
      { title: "Booking", subtitle: "30 day referral window", earnLabel: "Earn", earnValue: "4%" },
      { title: "Credit Card Lead", subtitle: "45 day referral window", earnLabel: "Earn", earnValue: "$75.00" },
      { title: "Campaigns", subtitle: "2 active", earnLabel: "Earn up to", earnValue: "$3000.00" },
    ],
    programDetails: [
      { label: "Program ID", value: "107892" },
      { label: "Network", value: "impact.com" },
      { label: "Cookie Duration", value: "30 days" },
      { label: "Program Type", value: "CPS, CPL" },
      { label: "Status", value: "Active" },
      { label: "Joined", value: "Apr 5, 2024" },
      { label: "Last Updated", value: "Feb 08, 2026" },
    ],
    performanceSummary: [
      { label: "Total Clicks (30 days)", value: "1,456" },
      { label: "Conversions (30 days)", value: "34" },
      { label: "Conversion Rate", value: "2.3%" },
      { label: "Total Earnings", value: "$1,200.00" },
      { label: "Avg. Order Value", value: "$285.00" },
    ],
    contact: [
      { label: "Affiliate Manager", value: "Lisa Thompson" },
      { label: "Email", value: "affiliates@marriott.com" },
      { label: "Response Time", value: "Within 48 hours" },
    ],
  },
  Puma: {
    initials: "PM",
    verified: true,
    itp: false,
    isNew: false,
    size: "Large",
    country: "Germany",
    countryFlag: "de",
    categories: "Sportswear \u00b7 Sneakers \u00b7 Athletic",
    website: "www.puma.com",
    instagram: "@puma",
    facebook: "@puma",
    trackingLink: "https://puma.7eer.net/c/39787/33",
    description: "Puma is one of the world\u2019s leading sports brands, designing, developing, selling and marketing footwear, apparel and accessories.",
    lookingFor: "Sports enthusiasts, streetwear creators, and lifestyle influencers with active audiences.",
    businessModels: ["Content", "Social Media/Influencers", "Coupon/Deal"],
    epc: "$1.75",
    responseRate: "71%",
    approvalRate: "82%",
    fundingStatus: "100%",
    earnItems: [
      { title: "Sale", subtitle: "30 day referral window", earnLabel: "Earn", earnValue: "4.3%" },
      { title: "Mobile Sale", subtitle: "30 day referral window", earnLabel: "Earn", earnValue: "3.5%" },
      { title: "Campaigns", subtitle: "2 active", earnLabel: "Earn up to", earnValue: "$1500.00" },
    ],
    programDetails: [
      { label: "Program ID", value: "102939" },
      { label: "Network", value: "impact.com" },
      { label: "Cookie Duration", value: "30 days" },
      { label: "Program Type", value: "CPS" },
      { label: "Status", value: "Active" },
      { label: "Joined", value: "Jul 20, 2024" },
      { label: "Last Updated", value: "Feb 06, 2026" },
    ],
    performanceSummary: [
      { label: "Total Clicks (30 days)", value: "520" },
      { label: "Conversions (30 days)", value: "18" },
      { label: "Conversion Rate", value: "3.5%" },
      { label: "Total Earnings", value: "$780.00" },
      { label: "Avg. Order Value", value: "$72.00" },
    ],
    contact: [
      { label: "Affiliate Manager", value: "Anna Schmidt" },
      { label: "Email", value: "affiliates@puma.com" },
      { label: "Response Time", value: "Within 48 hours" },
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
    categories: "Health \u00b7 Wellness \u00b7 Recovery",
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
      { title: "Lead", subtitle: "14 day referral window", earnLabel: "Earn", earnValue: "$5.00" },
    ],
    programDetails: [
      { label: "Program ID", value: "109234" },
      { label: "Network", value: "impact.com" },
      { label: "Cookie Duration", value: "30 days" },
      { label: "Program Type", value: "CPS, CPL" },
      { label: "Status", value: "Pending" },
      { label: "Joined", value: "Feb 15, 2026" },
      { label: "Last Updated", value: "Feb 15, 2026" },
    ],
    performanceSummary: [
      { label: "Total Clicks (30 days)", value: "0" },
      { label: "Conversions (30 days)", value: "0" },
      { label: "Conversion Rate", value: "0%" },
      { label: "Total Earnings", value: "$0.00" },
      { label: "Avg. Order Value", value: "$89.00" },
    ],
    contact: [
      { label: "Affiliate Manager", value: "Kevin Patel" },
      { label: "Email", value: "partners@olynvolt.com" },
      { label: "Response Time", value: "Within 72 hours" },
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
    categories: "Supplements \u00b7 Fitness \u00b7 Nutrition",
    website: "www.1upnutrition.com",
    instagram: "@1upnutrition",
    facebook: "@1upnutrition",
    trackingLink: "https://1upnutrition.7eer.net/c/39787/40",
    description: "1 Up Nutrition delivers premium sports nutrition supplements, pre-workouts, and protein powders for serious athletes.",
    lookingFor: "Fitness influencers, gym enthusiasts, and nutrition content creators.",
    businessModels: ["Content", "Social Media/Influencers", "Coupon/Deal"],
    epc: "$3.80",
    responseRate: "58%",
    approvalRate: "70%",
    fundingStatus: "90%",
    earnItems: [
      { title: "Sale", subtitle: "30 day referral window", earnLabel: "Earn", earnValue: "$250 CPA" },
      { title: "Subscription", subtitle: "30 day referral window", earnLabel: "Earn", earnValue: "$300 CPA" },
    ],
    programDetails: [
      { label: "Program ID", value: "110456" },
      { label: "Network", value: "impact.com" },
      { label: "Cookie Duration", value: "30 days" },
      { label: "Program Type", value: "CPA" },
      { label: "Status", value: "Paused" },
      { label: "Joined", value: "Oct 1, 2024" },
      { label: "Last Updated", value: "Jan 28, 2026" },
    ],
    performanceSummary: [
      { label: "Total Clicks (30 days)", value: "145" },
      { label: "Conversions (30 days)", value: "3" },
      { label: "Conversion Rate", value: "2.1%" },
      { label: "Total Earnings", value: "$750.00" },
      { label: "Avg. Order Value", value: "$55.00" },
    ],
    contact: [
      { label: "Affiliate Manager", value: "Tyler Morrison" },
      { label: "Email", value: "affiliates@1upnutrition.com" },
      { label: "Response Time", value: "Within 72 hours" },
    ],
  },
  Expedia: {
    initials: "EX",
    verified: true,
    itp: true,
    isNew: false,
    size: "Large",
    country: "United States",
    countryFlag: "us",
    categories: "Travel \u00b7 Hotels \u00b7 Flights",
    website: "www.expedia.com",
    instagram: "@expedia",
    facebook: "@expedia",
    trackingLink: "https://expedia.7eer.net/c/39787/44",
    description: "Expedia is a leading full-service travel platform helping millions of travelers book hotels, flights, vacation packages, and activities.",
    lookingFor: "Travel bloggers, adventure creators, and deal-sharing publishers.",
    businessModels: ["Content", "Email", "Paid Search", "Coupon/Deal"],
    epc: "$2.60",
    responseRate: "72%",
    approvalRate: "85%",
    fundingStatus: "100%",
    earnItems: [
      { title: "Hotel Booking", subtitle: "7 day referral window", earnLabel: "Earn", earnValue: "6%" },
      { title: "Flight Booking", subtitle: "7 day referral window", earnLabel: "Earn", earnValue: "2%" },
      { title: "Package", subtitle: "7 day referral window", earnLabel: "Earn", earnValue: "4%" },
    ],
    programDetails: [
      { label: "Program ID", value: "111782" },
      { label: "Network", value: "impact.com" },
      { label: "Cookie Duration", value: "7 days" },
      { label: "Program Type", value: "CPS" },
      { label: "Status", value: "Active" },
      { label: "Joined", value: "May 18, 2024" },
      { label: "Last Updated", value: "Feb 01, 2026" },
    ],
    performanceSummary: [
      { label: "Total Clicks (30 days)", value: "1,890" },
      { label: "Conversions (30 days)", value: "45" },
      { label: "Conversion Rate", value: "2.4%" },
      { label: "Total Earnings", value: "$2,340.00" },
      { label: "Avg. Order Value", value: "$320.00" },
    ],
    contact: [
      { label: "Affiliate Manager", value: "Michelle Lee" },
      { label: "Email", value: "affiliates@expedia.com" },
      { label: "Response Time", value: "Within 24 hours" },
    ],
  },
  "Blue Apron": {
    initials: "BA",
    verified: true,
    itp: false,
    isNew: false,
    size: "Medium",
    country: "United States",
    countryFlag: "us",
    categories: "Food \u00b7 Meal Kits \u00b7 Cooking",
    website: "www.blueapron.com",
    instagram: "@blueapron",
    facebook: "@blueapron",
    trackingLink: "https://blueapron.7eer.net/c/39787/48",
    description: "Blue Apron delivers original recipes and fresh, pre-portioned ingredients directly to your door, making cooking at home accessible and fun.",
    lookingFor: "Food bloggers, home cooking enthusiasts, and lifestyle creators.",
    businessModels: ["Content", "Email", "Social Media/Influencers"],
    epc: "$1.85",
    responseRate: "78%",
    approvalRate: "83%",
    fundingStatus: "100%",
    earnItems: [
      { title: "Lead", subtitle: "30 day referral window", earnLabel: "Earn", earnValue: "$15 CPA" },
      { title: "Subscription", subtitle: "30 day referral window", earnLabel: "Earn", earnValue: "$25 CPA" },
    ],
    programDetails: [
      { label: "Program ID", value: "112934" },
      { label: "Network", value: "impact.com" },
      { label: "Cookie Duration", value: "30 days" },
      { label: "Program Type", value: "CPA, CPL" },
      { label: "Status", value: "Active" },
      { label: "Joined", value: "Dec 10, 2024" },
      { label: "Last Updated", value: "Jan 30, 2026" },
    ],
    performanceSummary: [
      { label: "Total Clicks (30 days)", value: "430" },
      { label: "Conversions (30 days)", value: "22" },
      { label: "Conversion Rate", value: "5.1%" },
      { label: "Total Earnings", value: "$550.00" },
      { label: "Avg. Order Value", value: "N/A" },
    ],
    contact: [
      { label: "Affiliate Manager", value: "Amy Torres" },
      { label: "Email", value: "affiliates@blueapron.com" },
      { label: "Response Time", value: "Within 48 hours" },
    ],
  },
  Wayfair: {
    initials: "WF",
    verified: true,
    itp: false,
    isNew: false,
    size: "Large",
    country: "United States",
    countryFlag: "us",
    categories: "Home \u00b7 Furniture \u00b7 D\u00e9cor",
    website: "www.wayfair.com",
    instagram: "@wayfair",
    facebook: "@wayfair",
    trackingLink: "https://wayfair.7eer.net/c/39787/50",
    description: "Wayfair is the destination for all things home, offering millions of items across furniture, d\u00e9cor, outdoor, and more at every price point.",
    lookingFor: "Home d\u00e9cor influencers, interior design bloggers, and lifestyle creators.",
    businessModels: ["Content", "Email", "Social Media/Influencers"],
    epc: "$3.10",
    responseRate: "69%",
    approvalRate: "80%",
    fundingStatus: "100%",
    earnItems: [
      { title: "Sale", subtitle: "7 day referral window", earnLabel: "Earn", earnValue: "7%" },
      { title: "New Customer", subtitle: "7 day referral window", earnLabel: "Earn", earnValue: "10%" },
    ],
    programDetails: [
      { label: "Program ID", value: "113567" },
      { label: "Network", value: "impact.com" },
      { label: "Cookie Duration", value: "7 days" },
      { label: "Program Type", value: "CPS" },
      { label: "Status", value: "Active" },
      { label: "Joined", value: "Nov 15, 2024" },
      { label: "Last Updated", value: "Feb 05, 2026" },
    ],
    performanceSummary: [
      { label: "Total Clicks (30 days)", value: "1,120" },
      { label: "Conversions (30 days)", value: "38" },
      { label: "Conversion Rate", value: "3.4%" },
      { label: "Total Earnings", value: "$1,890.00" },
      { label: "Avg. Order Value", value: "$185.00" },
    ],
    contact: [
      { label: "Affiliate Manager", value: "Nicole Harris" },
      { label: "Email", value: "affiliates@wayfair.com" },
      { label: "Response Time", value: "Within 24 hours" },
    ],
  },
  NordVPN: {
    initials: "NV",
    verified: true,
    itp: true,
    isNew: false,
    size: "Large",
    country: "United States",
    countryFlag: "global",
    categories: "Technology \u00b7 Cybersecurity \u00b7 VPN",
    website: "www.nordvpn.com",
    instagram: "@nordvpn",
    facebook: "@nordvpn",
    trackingLink: "https://nordvpn.7eer.net/c/39787/55",
    description: "NordVPN is a leading VPN service provider offering top-tier online privacy and security solutions for users worldwide.",
    lookingFor: "Tech reviewers, privacy advocates, and digital lifestyle creators.",
    businessModels: ["Content", "Paid Search", "Social Media/Influencers"],
    epc: "$8.50",
    responseRate: "85%",
    approvalRate: "90%",
    fundingStatus: "100%",
    earnItems: [
      { title: "New Signup", subtitle: "30 day referral window", earnLabel: "Earn", earnValue: "40%" },
      { title: "Renewal", subtitle: "30 day referral window", earnLabel: "Earn", earnValue: "30%" },
      { title: "Campaigns", subtitle: "6 active", earnLabel: "Earn up to", earnValue: "$10000.00" },
    ],
    programDetails: [
      { label: "Program ID", value: "114890" },
      { label: "Network", value: "impact.com" },
      { label: "Cookie Duration", value: "30 days" },
      { label: "Program Type", value: "CPS" },
      { label: "Status", value: "Active" },
      { label: "Joined", value: "Jul 1, 2024" },
      { label: "Last Updated", value: "Feb 14, 2026" },
    ],
    performanceSummary: [
      { label: "Total Clicks (30 days)", value: "3,450" },
      { label: "Conversions (30 days)", value: "210" },
      { label: "Conversion Rate", value: "6.1%" },
      { label: "Total Earnings", value: "$6,300.00" },
      { label: "Avg. Order Value", value: "$75.00" },
    ],
    contact: [
      { label: "Affiliate Manager", value: "Alex Novak" },
      { label: "Email", value: "affiliates@nordvpn.com" },
      { label: "Response Time", value: "Within 12 hours" },
    ],
  },
  Peloton: {
    initials: "PL",
    verified: true,
    itp: false,
    isNew: false,
    size: "Large",
    country: "United States",
    countryFlag: "us",
    categories: "Fitness \u00b7 Equipment \u00b7 Wellness",
    website: "www.onepeloton.com",
    instagram: "@onepeloton",
    facebook: "@onepeloton",
    trackingLink: "https://peloton.7eer.net/c/39787/60",
    description: "Peloton is a connected fitness company offering world-class cycling, running, and strength equipment with immersive live and on-demand classes.",
    lookingFor: "Fitness creators, home workout enthusiasts, and wellness lifestyle influencers.",
    businessModels: ["Content", "Social Media/Influencers"],
    epc: "$6.20",
    responseRate: "75%",
    approvalRate: "78%",
    fundingStatus: "100%",
    earnItems: [
      { title: "Equipment Sale", subtitle: "30 day referral window", earnLabel: "Earn", earnValue: "$100 CPA" },
      { title: "Membership", subtitle: "30 day referral window", earnLabel: "Earn", earnValue: "$25 CPA" },
      { title: "Accessories", subtitle: "30 day referral window", earnLabel: "Earn", earnValue: "8%" },
    ],
    programDetails: [
      { label: "Program ID", value: "115234" },
      { label: "Network", value: "impact.com" },
      { label: "Cookie Duration", value: "30 days" },
      { label: "Program Type", value: "CPA, CPS" },
      { label: "Status", value: "Active" },
      { label: "Joined", value: "Aug 22, 2024" },
      { label: "Last Updated", value: "Feb 10, 2026" },
    ],
    performanceSummary: [
      { label: "Total Clicks (30 days)", value: "890" },
      { label: "Conversions (30 days)", value: "15" },
      { label: "Conversion Rate", value: "1.7%" },
      { label: "Total Earnings", value: "$1,875.00" },
      { label: "Avg. Order Value", value: "$1,495.00" },
    ],
    contact: [
      { label: "Affiliate Manager", value: "Jordan Blake" },
      { label: "Email", value: "affiliates@onepeloton.com" },
      { label: "Response Time", value: "Within 48 hours" },
    ],
  },
  SoFi: {
    initials: "SF",
    verified: true,
    itp: true,
    isNew: false,
    size: "Large",
    country: "United States",
    countryFlag: "us",
    categories: "Finance \u00b7 Banking \u00b7 Investing",
    website: "www.sofi.com",
    instagram: "@sofi",
    facebook: "@sofi",
    trackingLink: "https://sofi.7eer.net/c/39787/65",
    description: "SoFi is a modern finance company offering student loan refinancing, personal loans, investing, banking, and credit cards all in one app.",
    lookingFor: "Personal finance creators, money management bloggers, and young professional influencers.",
    businessModels: ["Content", "Email", "Paid Search"],
    epc: "$4.80",
    responseRate: "68%",
    approvalRate: "75%",
    fundingStatus: "100%",
    earnItems: [
      { title: "Loan Lead", subtitle: "30 day referral window", earnLabel: "Earn", earnValue: "11.4%" },
      { title: "Account Opening", subtitle: "30 day referral window", earnLabel: "Earn", earnValue: "$50 CPA" },
      { title: "Invest Lead", subtitle: "14 day referral window", earnLabel: "Earn", earnValue: "$25 CPA" },
    ],
    programDetails: [
      { label: "Program ID", value: "294759" },
      { label: "Network", value: "impact.com" },
      { label: "Cookie Duration", value: "30 days" },
      { label: "Program Type", value: "CPA, CPL" },
      { label: "Status", value: "Active" },
      { label: "Joined", value: "Mar 1, 2025" },
      { label: "Last Updated", value: "Feb 07, 2026" },
    ],
    performanceSummary: [
      { label: "Total Clicks (30 days)", value: "525" },
      { label: "Conversions (30 days)", value: "18" },
      { label: "Conversion Rate", value: "3.4%" },
      { label: "Total Earnings", value: "$960.00" },
      { label: "Avg. Order Value", value: "N/A" },
    ],
    contact: [
      { label: "Affiliate Manager", value: "Chris Donovan" },
      { label: "Email", value: "partners@sofi.com" },
      { label: "Response Time", value: "Within 24 hours" },
    ],
  },
  Amex: {
    initials: "AX",
    verified: true,
    itp: true,
    isNew: false,
    size: "Large",
    country: "United States",
    countryFlag: "us",
    categories: "Finance \u00b7 Credit Cards \u00b7 Travel",
    website: "www.americanexpress.com",
    instagram: "@americanexpress",
    facebook: "@americanexpress",
    trackingLink: "https://amex.7eer.net/c/39787/70",
    description: "American Express is a globally trusted financial services company offering premium credit cards, travel rewards, and business solutions.",
    lookingFor: "Finance bloggers, travel rewards creators, and premium lifestyle influencers.",
    businessModels: ["Content", "Email", "Paid Search"],
    epc: "$5.60",
    responseRate: "62%",
    approvalRate: "68%",
    fundingStatus: "100%",
    earnItems: [
      { title: "Card Application", subtitle: "30 day referral window", earnLabel: "Earn", earnValue: "6.7%" },
      { title: "Approved Card", subtitle: "30 day referral window", earnLabel: "Earn", earnValue: "$150 CPA" },
      { title: "Campaigns", subtitle: "2 active", earnLabel: "Earn up to", earnValue: "$4000.00" },
    ],
    programDetails: [
      { label: "Program ID", value: "102940" },
      { label: "Network", value: "impact.com" },
      { label: "Cookie Duration", value: "30 days" },
      { label: "Program Type", value: "CPA, CPL" },
      { label: "Status", value: "Active" },
      { label: "Joined", value: "Jan 10, 2025" },
      { label: "Last Updated", value: "Feb 03, 2026" },
    ],
    performanceSummary: [
      { label: "Total Clicks (30 days)", value: "530" },
      { label: "Conversions (30 days)", value: "8" },
      { label: "Conversion Rate", value: "1.5%" },
      { label: "Total Earnings", value: "$1,200.00" },
      { label: "Avg. Order Value", value: "N/A" },
    ],
    contact: [
      { label: "Affiliate Manager", value: "Robert Chen" },
      { label: "Email", value: "affiliates@americanexpress.com" },
      { label: "Response Time", value: "Within 48 hours" },
    ],
  },
  "Levi's": {
    initials: "LV",
    verified: true,
    itp: false,
    isNew: false,
    size: "Large",
    country: "United States",
    countryFlag: "us",
    categories: "Fashion \u00b7 Denim \u00b7 Apparel",
    website: "www.levi.com",
    instagram: "@levis",
    facebook: "@levis",
    trackingLink: "https://levis.7eer.net/c/39787/75",
    description: "Levi\u2019s is the iconic denim brand known worldwide for quality jeans, jackets, and casual wear since 1853.",
    lookingFor: "Fashion influencers, lifestyle creators, and denim enthusiasts.",
    businessModels: ["Content", "Social Media/Influencers", "Coupon/Deal"],
    epc: "$2.40",
    responseRate: "73%",
    approvalRate: "84%",
    fundingStatus: "100%",
    earnItems: [
      { title: "Sale", subtitle: "14 day referral window", earnLabel: "Earn", earnValue: "7%" },
      { title: "New Customer", subtitle: "14 day referral window", earnLabel: "Earn", earnValue: "10%" },
      { title: "Campaigns", subtitle: "1 active", earnLabel: "Earn up to", earnValue: "$800.00" },
    ],
    programDetails: [
      { label: "Program ID", value: "116789" },
      { label: "Network", value: "impact.com" },
      { label: "Cookie Duration", value: "14 days" },
      { label: "Program Type", value: "CPS" },
      { label: "Status", value: "Active" },
      { label: "Joined", value: "Feb 1, 2025" },
      { label: "Last Updated", value: "Feb 12, 2026" },
    ],
    performanceSummary: [
      { label: "Total Clicks (30 days)", value: "780" },
      { label: "Conversions (30 days)", value: "34" },
      { label: "Conversion Rate", value: "4.4%" },
      { label: "Total Earnings", value: "$1,120.00" },
      { label: "Avg. Order Value", value: "$78.00" },
    ],
    contact: [
      { label: "Affiliate Manager", value: "Sandra Nguyen" },
      { label: "Email", value: "affiliates@levi.com" },
      { label: "Response Time", value: "Within 24 hours" },
    ],
  },
};

/* helper to resolve any brand name */
function withDealRuntime(entry: BrandCatalogEntry): BrandCatalogEntry {
  if (entry.programDetails.some((d) => d.label === "Deal runtime")) return entry;
  return {
    ...entry,
    programDetails: [...entry.programDetails, { label: "Deal runtime", value: "Ongoing · 30-day cookie" }],
  };
}

function resolveBrand(name: string): BrandCatalogEntry {
  if (brandCatalog[name]) return withDealRuntime(brandCatalog[name]);
  return withDealRuntime({
    initials: name.substring(0, 2).toUpperCase(),
    verified: false,
    itp: false,
    isNew: false,
    size: "Medium",
    country: "United States",
    countryFlag: "us",
    categories: "General",
    website: `www.${name.toLowerCase().replace(/\s/g, "")}.com`,
    instagram: `@${name.toLowerCase().replace(/\s/g, "")}`,
    facebook: `@${name.toLowerCase().replace(/\s/g, "")}`,
    trackingLink: `https://${name.toLowerCase().replace(/\s/g, "")}.7eer.net/c/39787/0`,
    description: `${name} is a trusted brand offering competitive affiliate commissions to partners.`,
    lookingFor: "Content creators and influencers with engaged audiences.",
    businessModels: ["Content", "Social Media/Influencers"],
    epc: "$1.50",
    responseRate: "70%",
    approvalRate: "75%",
    fundingStatus: "100%",
    earnItems: [
      { title: "Sale", subtitle: "30 day referral window", earnLabel: "Earn", earnValue: "5%" },
    ],
    programDetails: [
      { label: "Program ID", value: "100000" },
      { label: "Network", value: "impact.com" },
      { label: "Cookie Duration", value: "30 days" },
      { label: "Program Type", value: "CPS" },
      { label: "Status", value: "Active" },
      { label: "Joined", value: "Jan 1, 2025" },
      { label: "Last Updated", value: "Feb 16, 2026" },
    ],
    performanceSummary: [
      { label: "Total Clicks (30 days)", value: "0" },
      { label: "Conversions (30 days)", value: "0" },
      { label: "Conversion Rate", value: "0%" },
      { label: "Total Earnings", value: "$0.00" },
      { label: "Avg. Order Value", value: "N/A" },
    ],
    contact: [
      { label: "Affiliate Manager", value: "Support Team" },
      { label: "Email", value: `affiliates@${name.toLowerCase().replace(/\s/g, "")}.com` },
      { label: "Response Time", value: "Within 48 hours" },
    ],
  });
}

/* ============ Sub-components ============ */

function VerifiedBadge() {
  return (
    <svg className="size-[16px] shrink-0" viewBox="0 0 16 16" fill="none">
      <path d={svgPaths.p26b5e340} fill="#008917" stroke="#008917" />
      <path clipRule="evenodd" d={svgPaths.p108e0400} fill="white" fillRule="evenodd" />
    </svg>
  );
}

function ITPBadge() {
  return (
    <span className="inline-flex items-center justify-center h-[24px] px-[10px] rounded-[4px] bg-[#008917] text-[white] font-['Sarabun',sans-serif] text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)]">
      ITP
    </span>
  );
}

function NewBadge() {
  return (
    <span className="inline-flex items-center justify-center h-[24px] px-[10px] rounded-[4px] border border-sidebar-border bg-card font-['Sarabun',sans-serif] text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] text-card-foreground">
      New
    </span>
  );
}

function SizeBadge({ size }: { size: string }) {
  const letter = size.charAt(0).toUpperCase();
  return (
    <span className="inline-flex items-center gap-[5px] h-[24px] px-[10px] rounded-[4px] bg-muted font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground">
      <span className="inline-flex items-center justify-center size-[12px] rounded-[2px] bg-foreground text-background text-[10px] font-[number:var(--font-weight-medium)]">
        {letter}
      </span>
      {size}
    </span>
  );
}

function USFlag() {
  return (
    <svg className="size-[16px] rounded-[2px] shrink-0 overflow-hidden" viewBox="0 0 22.8 12" fill="none">
      <path clipRule="evenodd" d={svgPaths.p3a0c4c00} fill="#BD3D44" fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p128fe400} fill="white" fillRule="evenodd" />
      <path clipRule="evenodd" d="M0 0H9.11953V6.46172H0V0Z" fill="#192F5D" fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p1b62e480} fill="white" fillRule="evenodd" />
    </svg>
  );
}

function DEFlag() {
  return (
    <svg className="size-[16px] rounded-[2px] shrink-0 overflow-hidden" viewBox="0 0 24 16" fill="none">
      <rect width="24" height="5.33" fill="#000" />
      <rect y="5.33" width="24" height="5.33" fill="#DD0000" />
      <rect y="10.67" width="24" height="5.33" fill="#FFCC00" />
    </svg>
  );
}

function GlobeFlag() {
  return (
    <div className="size-[16px] rounded-[2px] bg-accent flex items-center justify-center shrink-0">
      <Globe className="size-[10px] text-accent-foreground" />
    </div>
  );
}

function CountryFlag({ flag }: { flag: "us" | "de" | "global" }) {
  if (flag === "de") return <DEFlag />;
  if (flag === "global") return <GlobeFlag />;
  return <USFlag />;
}

function InstagramIcon() {
  return (
    <svg className="size-[24px] shrink-0" viewBox="0 0 24 24" fill="none">
      <path d={svgPaths.p3848b480} fill="url(#ig_grad_slideout)" />
      <defs>
        <linearGradient gradientUnits="userSpaceOnUse" id="ig_grad_slideout" x1="26.4" x2="-6.4" y1="-2" y2="31.6">
          <stop offset="0.085" stopColor="#610A9E" />
          <stop offset="0.214" stopColor="#783089" />
          <stop offset="0.339" stopColor="#B1059A" />
          <stop offset="0.46" stopColor="#CD0990" />
          <stop offset="0.552" stopColor="#E33362" />
          <stop offset="0.649" stopColor="#E84958" />
          <stop offset="0.725" stopColor="#F27B40" />
          <stop offset="0.83" stopColor="#F3B82C" />
          <stop offset="0.953" stopColor="#EFF61B" />
        </linearGradient>
      </defs>
      <g clipPath="url(#ig_clip_slideout)">
        <path d={svgPaths.p37d24280} fill="white" />
        <path d={svgPaths.p14f6a580} fill="white" />
        <path d={svgPaths.p1c549400} fill="white" />
      </g>
      <defs>
        <clipPath id="ig_clip_slideout">
          <rect fill="white" height="16" transform="translate(4 4)" width="16" />
        </clipPath>
      </defs>
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg className="size-[24px] shrink-0" viewBox="0 0 24 24" fill="none">
      <path d={svgPaths.p3848b480} fill="#1877F2" />
      <path d={svgPaths.p2420c000} fill="white" />
    </svg>
  );
}

function WebIcon() {
  return (
    <div className="size-[24px] rounded-[4px] bg-foreground flex items-center justify-center shrink-0">
      <Globe className="size-[14px] text-background" />
    </div>
  );
}

function EarnItem({ title, subtitle, earnLabel, earnValue }: EarnItemData) {
  return (
    <div className="flex items-center justify-between py-[12px]">
      <div>
        <p className="font-['Sarabun',sans-serif] text-[16px] font-[number:var(--font-weight-medium)] text-card-foreground leading-[24px]">
          {title}
        </p>
        <p className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-muted-foreground leading-[24px]">
          {subtitle}
        </p>
      </div>
      <div className="text-right">
        <span className="font-['Sarabun',sans-serif] text-[16px] font-[number:var(--font-weight-medium)] text-card-foreground">
          {earnLabel}{" "}
        </span>
        <span className="font-['Sarabun',sans-serif] text-[22px] font-[number:var(--font-weight-medium)] text-card-foreground">
          {earnValue}
        </span>
      </div>
    </div>
  );
}

function StatItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-[5px] min-w-[70px]">
      <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground leading-[1.4]">
        {label}
      </span>
      <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground">
        {value}
      </span>
    </div>
  );
}

function BusinessModelTag({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center h-[30px] px-[10px] rounded-[4px] bg-muted font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-card-foreground">
      {label}
    </span>
  );
}

function BrandLogo({ entry, name }: { entry: BrandCatalogEntry; name: string }) {
  if (entry.logoImage) {
    return (
      <img src={entry.logoImage} alt={name} className="size-[60px] object-contain" />
    );
  }
  return (
    <span className="font-['Sarabun',sans-serif] text-[24px] font-[number:var(--font-weight-medium)] text-card-foreground">
      {entry.initials}
    </span>
  );
}

/* ============ Main Slideout ============ */

export function BrandProfileSlideout({ isOpen, onClose, brandData }: BrandProfileSlideoutProps) {
  const [activeTab, setActiveTab] = useState<"promote" | "details" | "performance">("details");
  const [copied, setCopied] = useState(false);
  const [proposalOpen, setProposalOpen] = useState(false);
  const [proposalMessage, setProposalMessage] = useState("");
  const [proposalSent, setProposalSent] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      if (scrollRef.current) scrollRef.current.scrollTop = 0;
      setActiveTab("details");
      setCopied(false);
      setProposalOpen(false);
      setProposalMessage("");
      setProposalSent(false);
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !isOpen) return;
      if (proposalOpen) {
        setProposalOpen(false);
        return;
      }
      onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, proposalOpen]);

  if (!isOpen || !brandData) return null;

  const brand = resolveBrand(brandData.name);

  const handleCopy = () => {
    navigator.clipboard.writeText(brand.trackingLink).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-[1000]">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-[rgba(0,0,0,0.5)] transition-opacity" onClick={onClose} />

      {/* Slideout Panel */}
      <div className="absolute right-0 top-0 bottom-0 w-full max-w-[860px] bg-card shadow-[-4px_0_24px_rgba(0,0,0,0.12)] flex flex-col animate-in slide-in-from-right duration-300">
        {/* Top bar */}
        <div className="flex items-center justify-between px-[24px] py-[16px] border-b border-sidebar-border shrink-0">
          <button onClick={onClose} className="size-[38px] rounded-full border border-sidebar-border bg-card flex items-center justify-center cursor-pointer hover:bg-muted transition-colors" aria-label="Close">
            <X className="size-[14px] text-foreground" />
          </button>
          <div className="flex items-center gap-[12px]">
            <button className="size-[38px] rounded-full border border-sidebar-border bg-card flex items-center justify-center cursor-pointer hover:bg-muted transition-colors">
              <ChevronLeft className="size-[14px] text-foreground" />
            </button>
            <button className="size-[38px] rounded-full border border-sidebar-border bg-card flex items-center justify-center cursor-pointer hover:bg-muted transition-colors">
              <ChevronRight className="size-[14px] text-foreground" />
            </button>
          </div>
        </div>

        {/* Scrollable content */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto min-h-0">
          <div className="flex flex-col min-h-full max-w-[800px] mx-auto">
            {/* Single column content */}
            <div className="w-full flex flex-col">
              {/* Brand header */}
              <div className="p-[24px] pb-[20px]">
                <div className="size-[80px] rounded-[var(--radius)] border border-sidebar-border bg-card overflow-hidden mb-[16px] flex items-center justify-center">
                  <BrandLogo entry={brand} name={brandData.name} />
                </div>

                <div className="flex flex-wrap items-center gap-[8px] mb-[8px]">
                  <h3 className="font-['Sarabun',sans-serif] text-[26px] font-[number:var(--font-weight-medium)] text-card-foreground leading-[1.2]">
                    {brandData.name}
                  </h3>
                  {brand.verified && <VerifiedBadge />}
                  {brand.itp && <ITPBadge />}
                  {brand.isNew && <NewBadge />}
                  <SizeBadge size={brand.size} />
                </div>

                <div className="flex items-center gap-[6px] mb-[4px]">
                  <CountryFlag flag={brand.countryFlag} />
                  <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-card-foreground">
                    {brand.country}
                  </span>
                </div>

                <p className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-card-foreground">
                  {brand.categories}
                </p>
              </div>

              {/* Social links */}
              <div className="px-[24px] pb-[20px] flex flex-col gap-[10px]">
                <div className="flex items-center gap-[10px]">
                  <WebIcon />
                  <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground">
                    {brand.website}
                  </span>
                </div>
                <div className="flex items-center gap-[10px]">
                  <InstagramIcon />
                  <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground">
                    {brand.instagram}
                  </span>
                </div>
                <div className="flex items-center gap-[10px]">
                  <FacebookIcon />
                  <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground">
                    {brand.facebook}
                  </span>
                </div>
              </div>

              {/* Action buttons + D1 persistent Send proposal */}
              <div className="px-[24px] pb-[20px] flex items-center gap-[10px]">
                <button type="button" className="size-[38px] rounded-[var(--radius)] border border-sidebar-border bg-card flex items-center justify-center cursor-pointer hover:bg-muted transition-colors" aria-label="Save program">
                  <Heart className="size-[16px] text-foreground" />
                </button>
                <button type="button" className="size-[38px] rounded-[var(--radius)] border border-sidebar-border bg-card flex items-center justify-center cursor-pointer hover:bg-muted transition-colors" aria-label="Email brand">
                  <Mail className="size-[16px] text-foreground" />
                </button>
                <button type="button" className="size-[38px] rounded-[var(--radius)] border border-sidebar-border bg-card flex items-center justify-center cursor-pointer hover:bg-muted transition-colors" aria-label="Message brand">
                  <MessageCircle className="size-[16px] text-foreground" />
                </button>
                <button
                  type="button"
                  onClick={() => setProposalOpen(true)}
                  className="ml-auto h-[38px] px-[16px] rounded-[var(--radius)] bg-accent text-accent-foreground font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] cursor-pointer hover:opacity-90 transition-opacity inline-flex items-center gap-[8px]"
                >
                  <Send className="size-[14px]" aria-hidden="true" />
                  Send proposal
                </button>
              </div>

              <div className="h-px bg-sidebar-border mx-0" />

              {/* Promote Now */}
              <div className="p-[24px] flex flex-col gap-[10px]">
                <h3 className="font-['Sarabun',sans-serif] text-[22px] font-[number:var(--font-weight-medium)] text-card-foreground">
                  Promote Now
                </h3>
                <p className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-muted-foreground">
                  Share this link with your audience and earn everytime someone uses your link.
                </p>
                <div className="flex items-center h-[38px] px-[10px] rounded-[var(--radius)] border border-sidebar-border bg-card">
                  <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-card-foreground truncate flex-1">
                    {brand.trackingLink}
                  </span>
                  <button onClick={handleCopy} className="ml-[8px] cursor-pointer hover:opacity-70 transition-opacity" aria-label="Copy link">
                    <Copy className="size-[14px] text-muted-foreground" />
                  </button>
                </div>
                <button className="w-full h-[38px] rounded-[var(--radius)] bg-accent text-accent-foreground font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] cursor-pointer hover:opacity-90 transition-opacity">
                  {copied ? "Copied!" : "Get Link"}
                </button>
                <button className="w-full text-center font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground cursor-pointer hover:opacity-70 transition-opacity py-[4px]">
                  Customize
                </button>
              </div>

              <div className="h-px bg-sidebar-border mx-0" />

              {/* About */}
              <div className="p-[24px] flex flex-col gap-[16px]">
                <h3 className="font-['Sarabun',sans-serif] text-[length:var(--text-lg)] font-[number:var(--font-weight-medium)] text-card-foreground">
                  About
                </h3>
                <div>
                  <p className="font-['Sarabun',sans-serif] text-[16px] font-[number:var(--font-weight-medium)] text-card-foreground mb-[4px]">
                    Description
                  </p>
                  <p className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-card-foreground leading-[1.6]">
                    {brand.description}
                  </p>
                </div>
                <div>
                  <p className="font-['Sarabun',sans-serif] text-[16px] font-[number:var(--font-weight-medium)] text-card-foreground mb-[4px]">
                    Who we're looking for
                  </p>
                  <p className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-card-foreground leading-[1.6]">
                    {brand.lookingFor}
                  </p>
                </div>
                <div>
                  <p className="font-['Sarabun',sans-serif] text-[16px] font-[number:var(--font-weight-medium)] text-card-foreground mb-[8px]">
                    Qualifying business models
                  </p>
                  <div className="flex flex-wrap gap-[5px]">
                    {brand.businessModels.map((m) => (
                      <BusinessModelTag key={m} label={m} />
                    ))}
                  </div>
                </div>
              </div>

              <div className="h-px bg-sidebar-border mx-0" />

              {/* Stats */}
              <div className="p-[24px]">
                <div className="flex items-start gap-[24px]">
                  <StatItem label="Earnings Per Click" value={brand.epc} />
                  <div className="w-px h-[50px] bg-sidebar-border shrink-0" />
                  <StatItem label="Response Rate" value={brand.responseRate} />
                  <div className="w-px h-[50px] bg-sidebar-border shrink-0" />
                  <StatItem label="Approval Rate" value={brand.approvalRate} />
                  <div className="w-px h-[50px] bg-sidebar-border shrink-0" />
                  <StatItem label="Funding Status" value={brand.fundingStatus} />
                </div>
              </div>

              <div className="h-px bg-sidebar-border mx-0" />

              {/* Tabs */}
              <div className="p-[24px] pb-[20px]">
                <div className="bg-muted rounded-[100px] p-[4px] flex gap-[4px]">
                  <button
                    onClick={() => setActiveTab("promote")}
                    className={`flex-1 h-[30px] rounded-[30px] font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-center cursor-pointer transition-all ${
                      activeTab === "promote"
                        ? "bg-card text-card-foreground shadow-[0px_2px_2px_rgba(0,0,0,0.08)]"
                        : "bg-transparent text-card-foreground hover:opacity-80"
                    }`}
                  >
                    Promote
                  </button>
                  <button
                    onClick={() => setActiveTab("performance")}
                    className={`flex-1 h-[30px] rounded-[30px] font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-center cursor-pointer transition-all ${
                      activeTab === "performance"
                        ? "bg-card text-card-foreground shadow-[0px_2px_2px_rgba(0,0,0,0.08)]"
                        : "bg-transparent text-card-foreground hover:opacity-80"
                    }`}
                  >
                    Performance
                  </button>
                  <button
                    onClick={() => setActiveTab("details")}
                    className={`flex-1 h-[30px] rounded-[30px] font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-center cursor-pointer transition-all ${
                      activeTab === "details"
                        ? "bg-card text-card-foreground shadow-[0px_2px_2px_rgba(0,0,0,0.08)]"
                        : "bg-transparent text-card-foreground hover:opacity-80"
                    }`}
                  >
                    Details
                  </button>
                </div>
              </div>

              {activeTab === "promote" ? (
                <div className="px-[24px] pb-[24px] flex flex-col gap-[16px]">
                  <div className="flex items-center justify-between">
                    <p className="font-['Sarabun',sans-serif] text-[16px] font-[number:var(--font-weight-medium)] text-card-foreground">
                      Promote and earn
                    </p>
                    <button className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground cursor-pointer hover:opacity-70 transition-opacity">
                      View Terms
                    </button>
                  </div>

                  <div className="rounded-[var(--radius)] border border-sidebar-border p-[24px] flex flex-col">
                    {brand.earnItems.map((item, i) => (
                      <div key={item.title}>
                        <EarnItem {...item} />
                        {i < brand.earnItems.length - 1 && <div className="h-px bg-sidebar-border" />}
                      </div>
                    ))}
                  </div>
                </div>
              ) : activeTab === "performance" ? (
                <div className="px-[24px] pb-[24px] flex flex-col gap-[16px]">
                  {/* Key Metrics */}
                  <div className="grid grid-cols-3 gap-[12px]">
                    <div className="rounded-[var(--radius)] border border-sidebar-border p-[16px] bg-background-on-surface">
                      <div className="flex items-start justify-between mb-[8px]">
                        <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground">Total Revenue</span>
                        <TrendingUp className="size-[14px] text-status-success" />
                      </div>
                      <p className="font-['Sarabun',sans-serif] text-[24px] font-[number:var(--font-weight-medium)] text-card-foreground mb-[4px]">$12,845</p>
                      <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-status-success">+18.2% vs last month</span>
                      <div className="w-full mt-[12px] -mx-[16px] -mb-[16px] px-[16px] pb-[8px]">
                        <ResponsiveContainer width="100%" height={40}>
                          <LineChart data={[
                            { value: 820 },
                            { value: 1240 },
                            { value: 980 },
                            { value: 1580 },
                            { value: 1320 },
                            { value: 1890 },
                            { value: 2240 },
                            { value: 2100 },
                            { value: 2450 }
                          ]}>
                            <Line type="monotone" dataKey="value" stroke="#0066FF" strokeWidth={2} dot={false} />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                    
                    <div className="rounded-[var(--radius)] border border-sidebar-border p-[16px] bg-background-on-surface">
                      <div className="flex items-start justify-between mb-[8px]">
                        <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground">Conversions</span>
                        <TrendingUp className="size-[14px] text-status-success" />
                      </div>
                      <p className="font-['Sarabun',sans-serif] text-[24px] font-[number:var(--font-weight-medium)] text-card-foreground mb-[4px]">342</p>
                      <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-status-success">+12.5% vs last month</span>
                    </div>
                    
                    <div className="rounded-[var(--radius)] border border-sidebar-border p-[16px] bg-background-on-surface">
                      <div className="flex items-start justify-between mb-[8px]">
                        <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground">Click Rate</span>
                        <TrendingDown className="size-[14px] text-status-error" />
                      </div>
                      <p className="font-['Sarabun',sans-serif] text-[24px] font-[number:var(--font-weight-medium)] text-card-foreground mb-[4px]">4.8%</p>
                      <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-status-error">-2.1% vs last month</span>
                    </div>
                  </div>

                  {/* Revenue Chart */}
                  <div className="rounded-[var(--radius)] border border-sidebar-border p-[20px] bg-background-on-surface">
                    <div className="flex items-center justify-between mb-[16px]">
                      <p className="font-['Sarabun',sans-serif] text-[16px] font-[number:var(--font-weight-medium)] text-card-foreground">Revenue Trend</p>
                      <select className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-card-foreground bg-background-default border border-sidebar-border rounded-[var(--radius)] px-[8px] py-[4px] cursor-pointer">
                        <option>Last 30 days</option>
                        <option>Last 90 days</option>
                        <option>Last year</option>
                      </select>
                    </div>
                    <ResponsiveContainer width="100%" height={200}>
                      <AreaChart data={[
                        { date: 'Jan 1', revenue: 820 },
                        { date: 'Jan 8', revenue: 1240 },
                        { date: 'Jan 15', revenue: 980 },
                        { date: 'Jan 22', revenue: 1580 },
                        { date: 'Jan 29', revenue: 1320 },
                        { date: 'Feb 5', revenue: 1890 },
                        { date: 'Feb 12', revenue: 2240 }
                      ]}>
                        <defs>
                          <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="var(--interactive-default)" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="var(--interactive-default)" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--border-default)" />
                        <XAxis 
                          dataKey="date" 
                          tick={{ fill: 'var(--text-subdued)', fontFamily: 'var(--font-family)', fontSize: 'var(--text-sm)' }}
                          stroke="var(--border-default)"
                        />
                        <YAxis 
                          tick={{ fill: 'var(--text-subdued)', fontFamily: 'var(--font-family)', fontSize: 'var(--text-sm)' }}
                          stroke="var(--border-default)"
                        />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'var(--background-on-surface)',
                            border: '1px solid var(--border-default)',
                            borderRadius: 'var(--radius)',
                            fontFamily: 'var(--font-family)'
                          }}
                        />
                        <Area type="monotone" dataKey="revenue" stroke="var(--interactive-default)" strokeWidth={2} fillOpacity={1} fill="url(#colorRevenue)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Performance by Channel */}
                  <div className="rounded-[var(--radius)] border border-sidebar-border p-[20px] bg-background-on-surface">
                    <p className="font-['Sarabun',sans-serif] text-[16px] font-[number:var(--font-weight-medium)] text-card-foreground mb-[16px]">Performance by Channel</p>
                    <ResponsiveContainer width="100%" height={200}>
                      <BarChart data={[
                        { channel: 'Instagram', conversions: 145, revenue: 5240 },
                        { channel: 'TikTok', conversions: 98, revenue: 3580 },
                        { channel: 'YouTube', conversions: 67, revenue: 2890 },
                        { channel: 'Blog', conversions: 32, revenue: 1135 }
                      ]}>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--border-default)" />
                        <XAxis 
                          dataKey="channel" 
                          tick={{ fill: 'var(--text-subdued)', fontFamily: 'var(--font-family)', fontSize: 'var(--text-sm)' }}
                          stroke="var(--border-default)"
                        />
                        <YAxis 
                          tick={{ fill: 'var(--text-subdued)', fontFamily: 'var(--font-family)', fontSize: 'var(--text-sm)' }}
                          stroke="var(--border-default)"
                        />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'var(--background-on-surface)',
                            border: '1px solid var(--border-default)',
                            borderRadius: 'var(--radius)',
                            fontFamily: 'var(--font-family)'
                          }}
                        />
                        <Bar dataKey="conversions" fill="var(--interactive-default)" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Detailed Metrics Grid */}
                  <div className="rounded-[var(--radius)] border border-sidebar-border p-[20px] bg-background-on-surface">
                    <p className="font-['Sarabun',sans-serif] text-[16px] font-[number:var(--font-weight-medium)] text-card-foreground mb-[16px]">Detailed Metrics</p>
                    <div className="grid grid-cols-2 gap-[16px]">
                      <div className="flex items-center justify-between py-[8px] border-b border-sidebar-border">
                        <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-muted-foreground">Total Clicks</span>
                        <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground">7,142</span>
                      </div>
                      <div className="flex items-center justify-between py-[8px] border-b border-sidebar-border">
                        <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-muted-foreground">Avg Order Value</span>
                        <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground">$37.56</span>
                      </div>
                      <div className="flex items-center justify-between py-[8px] border-b border-sidebar-border">
                        <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-muted-foreground">Conversion Rate</span>
                        <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground">4.79%</span>
                      </div>
                      <div className="flex items-center justify-between py-[8px] border-b border-sidebar-border">
                        <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-muted-foreground">Return Rate</span>
                        <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground">2.3%</span>
                      </div>
                      <div className="flex items-center justify-between py-[8px]">
                        <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-muted-foreground">Pending Commission</span>
                        <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground">$2,845</span>
                      </div>
                      <div className="flex items-center justify-between py-[8px]">
                        <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-muted-foreground">Paid Commission</span>
                        <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground">$10,000</span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="px-[24px] pb-[24px] flex flex-col gap-[20px]">
                  <div className="rounded-[var(--radius)] border border-sidebar-border p-[24px] flex flex-col gap-[16px] bg-background-on-surface">
                    <p className="font-['Sarabun',sans-serif] text-[16px] font-[number:var(--font-weight-medium)] text-card-foreground">
                      Commission &amp; terms
                    </p>
                    <p className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground">
                      Visible on Details so you can decide without switching to Promote.
                    </p>
                    <div className="flex flex-col gap-[8px]">
                      {brand.earnItems.map((item) => (
                        <div key={item.title} className="flex items-center justify-between py-[4px]">
                          <div>
                            <p className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground">{item.title}</p>
                            <p className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground">{item.subtitle}</p>
                          </div>
                          <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground">
                            {item.earnLabel} {item.earnValue}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-[var(--radius)] border border-sidebar-border p-[24px] flex flex-col gap-[16px]">
                    <p className="font-['Sarabun',sans-serif] text-[16px] font-[number:var(--font-weight-medium)] text-card-foreground">
                      Program Details
                    </p>
                    <div className="flex flex-col gap-[12px]">
                      {brand.programDetails.map((d) => (
                        <div key={d.label} className="flex items-center justify-between py-[4px]">
                          <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-muted-foreground">{d.label}</span>
                          <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground">{d.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-[var(--radius)] border border-sidebar-border p-[24px] flex flex-col gap-[16px]">
                    <p className="font-['Sarabun',sans-serif] text-[16px] font-[number:var(--font-weight-medium)] text-card-foreground">
                      Performance Summary
                    </p>
                    <div className="flex flex-col gap-[12px]">
                      {brand.performanceSummary.map((d) => (
                        <div key={d.label} className="flex items-center justify-between py-[4px]">
                          <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-muted-foreground">{d.label}</span>
                          <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground">{d.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-[var(--radius)] border border-sidebar-border p-[24px] flex flex-col gap-[16px]">
                    <p className="font-['Sarabun',sans-serif] text-[16px] font-[number:var(--font-weight-medium)] text-card-foreground">
                      Contact
                    </p>
                    <div className="flex flex-col gap-[12px]">
                      {brand.contact.map((d) => (
                        <div key={d.label} className="flex items-center justify-between py-[4px]">
                          <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-muted-foreground">{d.label}</span>
                          <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground">{d.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="shrink-0 border-t border-sidebar-border px-[24px] py-[16px] flex items-center gap-[16px] bg-card">
          <div className="min-w-0 flex-1">
            <p className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground">Sale commission</p>
            <p className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground truncate">
              {brand.earnItems[0] ? `${brand.earnItems[0].earnValue} · ${brand.programDetails.find((d) => d.label === "Deal runtime")?.value ?? "Ongoing"}` : "See terms"}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setProposalOpen(true)}
            className="h-[38px] px-[20px] rounded-[var(--radius)] bg-accent text-accent-foreground font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] cursor-pointer hover:opacity-90 transition-opacity shrink-0"
          >
            Send proposal
          </button>
        </div>
      </div>

      {proposalOpen && (
        <div className="fixed inset-0 z-[1100] flex items-center justify-center p-[24px]" role="presentation">
          <div className="absolute inset-0 bg-[rgba(0,0,0,0.5)]" onClick={() => setProposalOpen(false)} />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="send-proposal-title"
            className="relative w-full max-w-[520px] bg-card rounded-[var(--radius)] border border-sidebar-border p-[24px] flex flex-col gap-[16px] shadow-lg"
          >
            {proposalSent ? (
              <>
                <h2 id="send-proposal-title" className="font-['Sarabun',sans-serif] text-[22px] font-[number:var(--font-weight-medium)] text-card-foreground">
                  Proposal sent
                </h2>
                <p className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-muted-foreground">
                  {brandData.name} will review your proposal. This is a pipeline-test prototype — nothing is submitted to production.
                </p>
                <button
                  type="button"
                  onClick={() => { setProposalOpen(false); setProposalSent(false); }}
                  className="h-[38px] rounded-[var(--radius)] bg-accent text-accent-foreground font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] cursor-pointer"
                >
                  Done
                </button>
              </>
            ) : (
              <>
                <div className="flex items-start justify-between gap-[12px]">
                  <div>
                    <h2 id="send-proposal-title" className="font-['Sarabun',sans-serif] text-[22px] font-[number:var(--font-weight-medium)] text-card-foreground">
                      Send proposal
                    </h2>
                    <p className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-muted-foreground mt-[4px]">
                      {brandData.name} · Sale {brand.earnItems[0]?.earnValue ?? "—"} · {brand.programDetails.find((d) => d.label === "Deal runtime")?.value}
                    </p>
                  </div>
                  <button type="button" onClick={() => setProposalOpen(false)} className="size-[38px] rounded-full border border-sidebar-border flex items-center justify-center cursor-pointer hover:bg-muted" aria-label="Close send proposal">
                    <X className="size-[14px]" />
                  </button>
                </div>
                <label htmlFor="proposal-message" className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground">
                  Pitch to the brand
                </label>
                <textarea
                  id="proposal-message"
                  value={proposalMessage}
                  onChange={(e) => setProposalMessage(e.target.value)}
                  rows={5}
                  placeholder="How you will promote this program…"
                  className="w-full rounded-[var(--radius)] border border-sidebar-border bg-card p-[12px] font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-card-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
                <div className="flex justify-end gap-[8px]">
                  <button
                    type="button"
                    onClick={() => setProposalOpen(false)}
                    className="h-[38px] px-[16px] rounded-[var(--radius)] border border-sidebar-border font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] cursor-pointer hover:bg-muted"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => setProposalSent(true)}
                    className="h-[38px] px-[16px] rounded-[var(--radius)] bg-accent text-accent-foreground font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] cursor-pointer hover:opacity-90"
                  >
                    Submit proposal
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
