import { useState } from "react";
import {
  BarChart,
  Bar,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Treemap,
  ZAxis,
} from "recharts";
import { ChevronDown, Share2, ChevronLeft, ChevronRight } from "lucide-react";
import { useBrandProfile } from "../BrandProfileContext";
import imgBrandAdidasPng from "figma:asset/7582cfd7dca9a384cd94bd5dbf01449baba1c8d7.png";
import imgBrandAdidas from "../../../imports/svg-aqlzfz1cz9";
import imgLogoCalvinKlein from "../../../imports/Group40391-1/28392af648c9119a3a661cc089686bb4ab5b9df5.png";
import imgLogoAdidas from "../../../imports/Group40391-1/7582cfd7dca9a384cd94bd5dbf01449baba1c8d7.png";
import imgLogoLevis from "../../../imports/Group40391-1/67ebe0da87e1da7484e3d8089b50b34a7112d635.png";
import imgLogoTarget from "../../../imports/Group40391-1/05ab10512292e03072fa57155ce0bc63883f34e0.png";
import imgLogoNordstrom from "../../../imports/Group40391-1/6ef01cbee4c44edf37abf6760baba6bb8412e78d.png";
import imgImage1 from "figma:asset/090037047b47fcf269ea477dca5c009bdd760a12.png";
import imgImage3 from "figma:asset/ad84e8d3e08091c1abfe29765c8094196d7178e9.png";
import imgImage4 from "figma:asset/327d089160f66808215b90ac78abe70fb39f753d.png";
import imgImage5 from "figma:asset/6ef01cbee4c44edf37abf6760baba6bb8412e78d.png";
import imgImage6 from "figma:asset/b51558c4d2174d3e4e4a99cdd735b86a9db68514.png";
import imgBrandIgn from "figma:asset/277f2dd94a9b9e2481a140355aa8f21ac39c719b.png";
import imgBrandForbes from "figma:asset/f93f23f7a1ae9a678838c0ef5a5e88e1e06811b0.png";
import imgBrandTripadvisor from "figma:asset/9f4083ba509f2a3e13ca43a495ba645f275afb2a.png";
import imgHmgoepprod12 from "figma:asset/da2c326266382272bd777547f0440413e7392721.png";
import imgScreenShot from "figma:asset/ba00cd4daaaf72162991719bf3ab065eebb0d5ca.png";
import imgContent from "figma:asset/df34183f7f4c57d26f8c72b864a72635b7271a50.png";
import imgContent1 from "figma:asset/b1ab5270e1f9530b82bb08c9244d96c2ce0807cd.png";
import imgPartnerProfile from "figma:asset/43bbffe482e422b15474d678064e94f422cad56a.png";

// Top Programs data for bar chart
const topProgramsData = [
  { name: "Program 1", earning: 280, saleAmount: 90 },
  { name: "Program 2", earning: 260, saleAmount: 110 },
  { name: "Program 3", earning: 250, saleAmount: 105 },
  { name: "Program 4", earning: 240, saleAmount: 95 },
  { name: "Program 5", earning: 235, saleAmount: 100 },
  { name: "Program 6", earning: 230, saleAmount: 85 },
  { name: "Program 7", earning: 225, saleAmount: 92 },
];

// Campaign Efficiency scatter data
const campaignEfficiencyData = [
  { x: 10, y: 45, size: 300, campaign: "Summer Sale", earnings: "$8,200" },
  { x: 15, y: 52, size: 180, campaign: "Spring Launch", earnings: "$5,400" },
  { x: 20, y: 38, size: 250, campaign: "Holiday Special", earnings: "$7,100" },
  { x: 25, y: 65, size: 450, campaign: "Back to School", earnings: "$12,800" },
  { x: 30, y: 42, size: 200, campaign: "Flash Sale", earnings: "$5,900" },
  { x: 35, y: 58, size: 380, campaign: "New Collection", earnings: "$10,500" },
  { x: 40, y: 48, size: 280, campaign: "Weekend Deal", earnings: "$8,100" },
  { x: 42, y: 72, size: 520, campaign: "Black Friday", earnings: "$18,200" },
  { x: 45, y: 35, size: 150, campaign: "Clearance", earnings: "$4,200" },
  { x: 48, y: 62, size: 340, campaign: "VIP Launch", earnings: "$9,800" },
  { x: 52, y: 50, size: 290, campaign: "Fall Preview", earnings: "$8,400" },
  { x: 55, y: 68, size: 410, campaign: "Anniversary", earnings: "$11,900" },
  { x: 58, y: 44, size: 230, campaign: "Mid-Season", earnings: "$6,700" },
  { x: 60, y: 75, size: 580, campaign: "Cyber Monday", earnings: "$22,400" },
];

// Social platforms data
const socialPlatformsData = [
  { platform: "Instagram", posts: "36,250", clicks: "5,000", conversionRate: "2.5%" },
  { platform: "TikTok", posts: "1,200", clicks: "450", conversionRate: "1.2%" },
  { platform: "YouTube", posts: "1,881", clicks: "983", conversionRate: "3.6%" },
];

// Earnings by country treemap data
const earningsByCountryData = [
  { name: "China", size: 4500, fill: "#2563EB" },
  { name: "United Kingdom", size: 3200, fill: "#EC4899" },
  { name: "USA", size: 2800, fill: "#10B981" },
  { name: "France", size: 2200, fill: "#F59E0B" },
  { name: "Germany", size: 1800, fill: "#8B5CF6" },
  { name: "Spain", size: 1500, fill: "#06B6D4" },
  { name: "Italy", size: 1200, fill: "#EF4444" },
  { name: "Australia", size: 1000, fill: "#F97316" },
  { name: "United Arab Emirates", size: 800, fill: "#14B8A6" },
];

// By Program data
const byProgramData = [
  {
    brand: "Adidas",
    logo: imgLogoAdidas,
    posts: 201,
    products: 102,
    clicks: "36,509",
    actions: "5,798",
    saleAmount: "$1,204,680",
    epc: "$2.80",
    aov: "$103.60",
    conversionRate: "1.5%",
    actionEarnings: "$350,000",
    growth: "+2.6%",
  },
  {
    brand: "Calvin Klein",
    logo: imgLogoCalvinKlein,
    posts: 9,
    products: 8,
    clicks: "1,086",
    actions: "378",
    saleAmount: "$165,000.00",
    epc: "$2.22",
    aov: "$60.57",
    conversionRate: "2.8%",
    actionEarnings: "$88,000.00",
    growth: "+0.5%",
  },
  {
    brand: "Levi's",
    logo: imgLogoLevis,
    posts: 2,
    products: 8,
    clicks: "1,881",
    actions: "312",
    saleAmount: "$88,000.00",
    epc: "$0.98",
    aov: "$14.32",
    conversionRate: "5.8%",
    actionEarnings: "$96,000.00",
    growth: "+1.5%",
  },
  {
    brand: "Target",
    logo: imgLogoTarget,
    posts: 3,
    products: 3,
    clicks: "3,831",
    actions: "873",
    saleAmount: "$225,000.00",
    epc: "$5.32",
    aov: "$37.32",
    conversionRate: "2.8%",
    actionEarnings: "$250,000.00",
    growth: "+0.6%",
  },
  {
    brand: "NordStrom",
    logo: imgLogoNordstrom,
    posts: 5,
    products: 9,
    clicks: "5,819",
    actions: "506",
    saleAmount: "$22,390.00",
    epc: "$0.76",
    aov: "$93.16",
    conversionRate: "1.4%",
    actionEarnings: "$66,000.00",
    growth: "+1.2%",
  },
];

// By Campaign data
const byCampaignData = [
  {
    brand: "Adidas",
    logo: imgLogoAdidas,
    posts: 201,
    products: 102,
    clicks: "36,509",
    actions: "5,798",
    saleAmount: "$1,204,680",
    epc: "$2.80",
    aov: "$103.60",
    conversionRate: "1.5%",
    actionEarnings: "$350,000",
    growth: "+2.6%",
  },
  {
    brand: "Calvin Klein",
    logo: imgLogoCalvinKlein,
    posts: 9,
    products: 5,
    clicks: "1,086",
    actions: "378",
    saleAmount: "$165,000.00",
    epc: "$2.21",
    aov: "$43.57",
    conversionRate: "2.7%",
    actionEarnings: "$88,000.00",
    growth: "+2.2%",
  },
  {
    brand: "Levi's",
    logo: imgLogoLevis,
    posts: 7,
    products: 3,
    clicks: "7,891",
    actions: "955",
    saleAmount: "$350,000.00",
    epc: "$0.88",
    aov: "$29.67",
    conversionRate: "4.6%",
    actionEarnings: "$96,000.00",
    growth: "+1.5%",
  },
  {
    brand: "Target",
    logo: imgLogoTarget,
    posts: 9,
    products: 9,
    clicks: "4,831",
    actions: "973",
    saleAmount: "$220,000.00",
    epc: "$5.32",
    aov: "$31.32",
    conversionRate: "1.8%",
    actionEarnings: "$250,000.00",
    growth: "+0.6%",
  },
  {
    brand: "NordStrom",
    logo: imgLogoNordstrom,
    posts: "1,819",
    products: 9,
    clicks: "1,819",
    actions: "999",
    saleAmount: "$221,890.00",
    epc: "$0.76",
    aov: "$0.76",
    conversionRate: "1.6%",
    actionEarnings: "$68,000.00",
    growth: "+1.2%",
  },
];

// Top performing posts data
const topPerformingPostsData = [
  {
    post: "Adidas Stan Smith Green Sneakers Review",
    image: imgHmgoepprod12,
    views: "2,999",
    likes: "2,899",
    comments: "2,999",
    reach: "36,000",
    clicks: "3,099",
    engagement: "9,999",
  },
  {
    post: "Calvin Klein Summer Collection Haul",
    image: imgScreenShot,
    views: "1,999",
    likes: "1,899",
    comments: "1,999",
    reach: "24,000",
    clicks: "2,099",
    engagement: "6,999",
  },
  {
    post: "Levi's 721 Timeless Denim Jeans Review",
    image: imgContent,
    views: "1,491",
    likes: "1,391",
    comments: "1,491",
    reach: "18,000",
    clicks: "1,591",
    engagement: "4,991",
  },
  {
    post: "Target Fall Fashion Must-Haves",
    image: imgContent1,
    views: "4,231",
    likes: "4,131",
    comments: "4,231",
    reach: "51,000",
    clicks: "4,331",
    engagement: "14,231",
  },
  {
    post: "Lyfe, The Timeless Dress You Need",
    image: imgPartnerProfile,
    views: "3,819",
    likes: "3,719",
    comments: "3,819",
    reach: "46,000",
    clicks: "3,919",
    engagement: "12,819",
  },
];

// Recommended brands
const recommendedBrands = [
  { name: "IGN (12/7834)", logo: imgBrandIgn, earnUpTo: "10%" },
  { name: "Best Buy (12/7834)", logo: imgImage3, earnUpTo: "10%" },
  { name: "Forbes (12/7834)", logo: imgBrandForbes, earnUpTo: "10%" },
  { name: "Tripadvisor (12/7834)", logo: imgBrandTripadvisor, earnUpTo: "10%" },
  { name: "Klook (12/7834)", logo: imgImage5, earnUpTo: "10%" },
  { name: "Walmart (12/7834)", logo: imgImage1, earnUpTo: "10%" },
];

export function EarningsDriversPage() {
  const { openBrandProfile } = useBrandProfile();

  return (
    <div
      className="flex flex-col gap-[var(--space-24)] p-[var(--space-32)] w-full overflow-auto"
      style={{ fontFamily: "var(--font-family)" }}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3
            className="text-card-foreground mb-[var(--space-4)]"
            style={{
              fontSize: "var(--text-lg)",
              fontWeight: "var(--font-weight-medium)",
              fontFamily: "var(--font-family)",
            }}
          >
            Earnings Drivers
          </h3>
          <p
            className="text-muted-foreground"
            style={{
              fontSize: "var(--text-base)",
              fontFamily: "var(--font-family)",
            }}
          >
            Your highest performing drivers over the past week and month
          </p>
        </div>
        <div className="flex gap-[var(--space-8)] items-center">
          <button
            className="h-[40px] px-[var(--button-padding-lr-default)] rounded-[var(--button-radius)] bg-background-disabled text-text-default flex items-center gap-[var(--space-8)] cursor-pointer hover:bg-background-hover transition-colors"
            style={{
              fontSize: "var(--text-base)",
              fontWeight: "var(--font-weight-medium)",
              fontFamily: "var(--font-family)",
              border: "1px solid var(--border-default)",
            }}
          >
            <span>USD</span>
            <ChevronDown className="size-[14px]" />
          </button>
          <button
            className="h-[40px] px-[var(--button-padding-lr-default)] rounded-[var(--button-radius)] flex items-center gap-[var(--space-8)] cursor-pointer hover:bg-background-hover transition-colors"
            style={{
              fontSize: "var(--text-base)",
              fontWeight: "var(--font-weight-medium)",
              fontFamily: "var(--font-family)",
              backgroundColor: "var(--background-default)",
              border: "1px solid var(--border-default)",
              color: "var(--text-default)",
            }}
          >
            <Share2 className="size-[14px]" />
            <span>Share</span>
          </button>
        </div>
      </div>

      {/* Date range and filters */}
      <div className="flex gap-[var(--space-8)] items-center">
        <button
          className="h-[40px] px-[var(--button-padding-lr-default)] rounded-[var(--button-radius)] cursor-pointer"
          style={{
            fontSize: "var(--text-base)",
            fontWeight: "var(--font-weight-medium)",
            fontFamily: "var(--font-family)",
            backgroundColor: "var(--background-disabled)",
            color: "var(--text-default)",
          }}
        > Jan 01, 2026 - Jan 31, 2026</button>
        <button
          className="h-[40px] px-[var(--button-padding-lr-default)] rounded-[var(--button-radius)] cursor-pointer"
          style={{
            fontSize: "var(--text-base)",
            fontWeight: "var(--font-weight-medium)",
            fontFamily: "var(--font-family)",
            backgroundColor: "var(--background-disabled)",
            color: "var(--text-default)",
          }}
        >
          All Programs
        </button>
        <button
          className="h-[40px] px-[var(--button-padding-lr-default)] rounded-[var(--button-radius)] cursor-pointer"
          style={{
            fontSize: "var(--text-base)",
            fontWeight: "var(--font-weight-medium)",
            fontFamily: "var(--font-family)",
            backgroundColor: "var(--background-disabled)",
            color: "var(--text-default)",
          }}
        >
          Program
        </button>
        <button
          className="h-[40px] px-[var(--button-padding-lr-default)] rounded-[var(--button-radius)] cursor-pointer"
          style={{
            fontSize: "var(--text-base)",
            fontWeight: "var(--font-weight-medium)",
            fontFamily: "var(--font-family)",
            backgroundColor: "var(--background-disabled)",
            color: "var(--text-default)",
          }}
        >
          Campaign
        </button>
        <button
          className="h-[40px] px-[var(--button-padding-lr-default)] rounded-[var(--button-radius)] cursor-pointer"
          style={{
            fontSize: "var(--text-base)",
            fontWeight: "var(--font-weight-medium)",
            fontFamily: "var(--font-family)",
            backgroundColor: "var(--background-disabled)",
            color: "var(--text-default)",
          }}
        >
          Deal All
        </button>
      </div>

      {/* Top metrics cards */}
      <div className="grid grid-cols-3 gap-[var(--space-16)]">
        <div className="bg-card rounded-[var(--radius)] border border-sidebar-border p-[var(--space-16)]">
          <h4
            className="text-muted-foreground mb-[var(--space-8)]"
            style={{
              fontSize: "var(--text-sm)",
              fontFamily: "var(--font-family)",
            }}
          >
            Active Programs
          </h4>
          <p
            className="text-card-foreground mb-[var(--space-4)]"
            style={{
              fontSize: "var(--text-xl)",
              fontWeight: "var(--font-weight-medium)",
              fontFamily: "var(--font-family)",
            }}
          >
            32
          </p>
          <span
            className="text-text-subdued"
            style={{
              fontSize: "var(--text-sm)",
              fontFamily: "var(--font-family)",
            }}
          >
            +7.3k 7k programs
          </span>
        </div>

        <div className="bg-card rounded-[var(--radius)] border border-sidebar-border p-[var(--space-16)]">
          <h4
            className="text-muted-foreground mb-[var(--space-8)]"
            style={{
              fontSize: "var(--text-sm)",
              fontFamily: "var(--font-family)",
            }}
          >
            Top Earning Program
          </h4>
          <p
            className="text-card-foreground mb-[var(--space-4)]"
            style={{
              fontSize: "var(--text-xl)",
              fontWeight: "var(--font-weight-medium)",
              fontFamily: "var(--font-family)",
            }}
          >
            Adidas
          </p>
          <span
            className="text-text-subdued"
            style={{
              fontSize: "var(--text-sm)",
              fontFamily: "var(--font-family)",
            }}
          >
            $1,001 earned
          </span>
        </div>

        <div className="bg-card rounded-[var(--radius)] border border-sidebar-border p-[var(--space-16)]">
          <h4
            className="text-muted-foreground mb-[var(--space-8)]"
            style={{
              fontSize: "var(--text-sm)",
              fontFamily: "var(--font-family)",
            }}
          >
            Top Earning Product
          </h4>
          <p
            className="text-card-foreground mb-[var(--space-4)]"
            style={{
              fontSize: "var(--text-xl)",
              fontWeight: "var(--font-weight-medium)",
              fontFamily: "var(--font-family)",
            }}
          >
            UltraBoost 23
          </p>
          <span
            className="text-text-subdued"
            style={{
              fontSize: "var(--text-sm)",
              fontFamily: "var(--font-family)",
            }}
          >
            $1,001 earned
          </span>
        </div>
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-2 gap-[var(--space-16)]">
        {/* Top Programs bar chart */}
        <div className="bg-card rounded-[var(--radius)] border border-sidebar-border p-[var(--space-24)]">
          <h4
            className="text-card-foreground mb-[var(--space-16)]"
            style={{
              fontSize: "var(--text-base)",
              fontWeight: "var(--font-weight-medium)",
              fontFamily: "var(--font-family)",
            }}
          >
            Top Earning Programs
          </h4>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={topProgramsData} barSize={24} barGap={8} barCategoryGap="20%">
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-default)" vertical={false} />
              <XAxis
                type="category"
                dataKey="name"
                tick={{
                  fill: "var(--text-subdued)",
                  fontFamily: "var(--font-family)",
                  fontSize: "var(--text-sm)",
                }}
                axisLine={{ stroke: "var(--border-default)" }}
                tickLine={false}
              />
              <YAxis
                type="number"
                tick={{
                  fill: "var(--text-subdued)",
                  fontFamily: "var(--font-family)",
                  fontSize: "var(--text-sm)",
                }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--card)",
                  borderColor: "var(--border-default)",
                  borderRadius: "var(--radius)",
                  fontFamily: "var(--font-family)",
                  fontSize: "var(--text-sm)",
                }}
              />
              <Legend
                wrapperStyle={{
                  fontFamily: "var(--font-family)",
                  fontSize: "var(--text-sm)",
                }}
              />
              <Bar key="bar-earning" dataKey="earning" fill="#3B82F6" name="Action Earnings" radius={[4, 4, 0, 0]} />
              <Bar key="bar-saleAmount" dataKey="saleAmount" fill="#F472B6" name="Sale Amount" radius={[4, 4, 0, 0]} stroke="#EC4899" strokeWidth={2} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Campaign Efficiency scatter chart */}
        <div className="bg-card rounded-[var(--radius)] border border-sidebar-border p-[var(--space-24)]">
          <div className="flex items-center justify-between mb-[var(--space-16)]">
            <h4
              className="text-card-foreground"
              style={{
                fontSize: "var(--text-base)",
                fontWeight: "var(--font-weight-medium)",
                fontFamily: "var(--font-family)",
              }}
            >
              Campaign Efficiency
            </h4>
            <div className="flex gap-[var(--space-12)] items-center">
              <div className="flex items-center gap-[var(--space-4)]">
                <span
                  className="text-text-subdued"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontFamily: "var(--font-family)",
                  }}
                >
                  $0
                </span>
              </div>
              <div className="flex items-center gap-[var(--space-4)]">
                <div className="size-[9px] rounded-full" style={{ backgroundColor: "var(--interactive-default)" }} />
                <div className="size-[14px] rounded-full" style={{ backgroundColor: "var(--interactive-default)" }} />
                <div className="size-[19px] rounded-full" style={{ backgroundColor: "var(--interactive-default)" }} />
              </div>
              <div className="flex items-center gap-[var(--space-4)]">
                <span
                  className="text-text-subdued"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontFamily: "var(--font-family)",
                  }}
                >
                  $30K
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-end mb-[var(--space-4)]">
            <span
              className="text-text-subdued"
              style={{
                fontSize: "var(--text-sm)",
                fontFamily: "var(--font-family)",
              }}
            >
              Action Earnings
            </span>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-default)" />
              <XAxis
                type="number"
                dataKey="x"
                tick={{
                  fill: "var(--text-subdued)",
                  fontFamily: "var(--font-family)",
                  fontSize: "var(--text-sm)",
                }}
                axisLine={{ stroke: "var(--border-default)" }}
                tickLine={false}
                tickFormatter={(value) => `${value}%`}
                label={{
                  value: "Conversion Rate",
                  position: "insideBottom",
                  offset: -5,
                  style: {
                    fill: "var(--text-subdued)",
                    fontFamily: "var(--font-family)",
                    fontSize: "var(--text-sm)",
                  },
                }}
              />
              <YAxis
                type="number"
                dataKey="y"
                tick={{
                  fill: "var(--text-subdued)",
                  fontFamily: "var(--font-family)",
                  fontSize: "var(--text-sm)",
                }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(value) => `$${value}`}
                label={{
                  value: "EPC",
                  angle: -90,
                  position: "insideLeft",
                  style: {
                    fill: "var(--text-subdued)",
                    fontFamily: "var(--font-family)",
                    fontSize: "var(--text-sm)",
                  },
                }}
              />
              <ZAxis type="number" dataKey="size" range={[50, 800]} />
              <Tooltip
                cursor={{ strokeDasharray: "3 3" }}
                content={({ active, payload }) => {
                  if (!active || !payload || !payload.length) return null;
                  const data = payload[0].payload;
                  return (
                    <div
                      className="p-[var(--space-12)] rounded-[var(--radius)]"
                      style={{
                        backgroundColor: "var(--card)",
                        border: "1px solid var(--border-default)",
                        boxShadow: "var(--elevation-sm)",
                      }}
                    >
                      <p
                        className="mb-[var(--space-4)]"
                        style={{
                          fontFamily: "var(--font-family)",
                          fontSize: "var(--text-sm)",
                          fontWeight: "var(--font-weight-medium)",
                          color: "var(--text-default)",
                        }}
                      >
                        {data.campaign}
                      </p>
                      <div
                        style={{
                          fontFamily: "var(--font-family)",
                          fontSize: "var(--text-sm)",
                          color: "var(--text-subdued)",
                        }}
                      >
                        <p>Conversion Rate: {data.x}%</p>
                        <p>EPC: ${data.y}</p>
                        <p>Earnings: {data.earnings}</p>
                      </div>
                    </div>
                  );
                }}
              />
              <Scatter
                key="scatter-campaigns"
                data={campaignEfficiencyData}
                fill="var(--interactive-default)"
                fillOpacity={0.8}
                style={{
                  filter: "drop-shadow(0px 1px 4px rgba(0, 0, 0, 0.1))",
                }}
              />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Social Platforms and Earnings by Country */}
      <div className="grid grid-cols-2 gap-[var(--space-16)]">
        {/* Social Platforms table */}
        <div className="bg-card rounded-[var(--radius)] border border-sidebar-border overflow-hidden">
          <div className="px-[var(--space-24)] py-[var(--space-16)] border-b border-sidebar-border">
            <h4
              className="text-card-foreground"
              style={{
                fontSize: "var(--text-base)",
                fontWeight: "var(--font-weight-medium)",
                fontFamily: "var(--font-family)",
              }}
            >
              Social Platforms
            </h4>
          </div>
          <table className="w-full">
            <thead>
              <tr className="border-b border-sidebar-border">
                <th
                  className="text-left px-[var(--space-24)] py-[var(--space-16)]"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontWeight: "var(--font-weight-medium)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  Social Platform
                </th>
                <th
                  className="text-right px-[var(--space-24)] py-[var(--space-16)]"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontWeight: "var(--font-weight-medium)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  Posts
                </th>
                <th
                  className="text-right px-[var(--space-24)] py-[var(--space-16)]"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontWeight: "var(--font-weight-medium)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  Clicks
                </th>
                <th
                  className="text-right px-[var(--space-24)] py-[var(--space-16)]"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontWeight: "var(--font-weight-medium)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  Conversion Rate
                </th>
              </tr>
            </thead>
            <tbody>
              {socialPlatformsData.map((platform, idx) => (
                <tr
                  key={idx}
                  className="border-b border-sidebar-border last:border-b-0 hover:bg-muted/40 transition-colors"
                >
                  <td
                    className="px-[var(--space-24)] py-[var(--space-16)] text-text-interactive underline cursor-pointer"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontWeight: "var(--font-weight-medium)",
                      fontFamily: "var(--font-family)",
                      color: "var(--text-interactive)",
                    }}
                  >
                    {platform.platform}
                  </td>
                  <td
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontFamily: "var(--font-family)",
                      color: "var(--text-default)",
                    }}
                  >
                    {platform.posts}
                  </td>
                  <td
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontFamily: "var(--font-family)",
                      color: "var(--text-default)",
                    }}
                  >
                    {platform.clicks}
                  </td>
                  <td
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontFamily: "var(--font-family)",
                      color: "var(--text-default)",
                    }}
                  >
                    {platform.conversionRate}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Earnings by Country treemap */}
        <div className="bg-card rounded-[var(--radius)] border border-sidebar-border p-[var(--space-24)]">
          <h4
            className="text-card-foreground mb-[var(--space-16)]"
            style={{
              fontSize: "var(--text-base)",
              fontWeight: "var(--font-weight-medium)",
              fontFamily: "var(--font-family)",
            }}
          >
            Earnings By Country
          </h4>
          <ResponsiveContainer width="100%" height={240}>
            <Treemap
              data={earningsByCountryData}
              dataKey="size"
              stroke="var(--background-default)"
              fill="#3B82F6"
              content={({ x, y, width, height, name, fill, index }: any) => (
                <g key={`treemap-${name}-${index}`}>
                  <rect x={x} y={y} width={width} height={height} fill={fill} />
                  <text
                    x={x + width / 2}
                    y={y + height / 2}
                    textAnchor="middle"
                    fill="white"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontFamily: "var(--font-family)",
                      fontWeight: "var(--font-weight-medium)",
                    }}
                  >
                    {name}
                  </text>
                </g>
              )}
            />
          </ResponsiveContainer>
        </div>
      </div>

      {/* By Program table */}
      <div className="bg-card rounded-[var(--radius)] border border-sidebar-border overflow-hidden">
        <div className="px-[var(--space-24)] py-[var(--space-16)] border-b border-sidebar-border">
          <h4
            className="text-card-foreground"
            style={{
              fontSize: "var(--text-base)",
              fontWeight: "var(--font-weight-medium)",
              fontFamily: "var(--font-family)",
            }}
          >
            By Program
          </h4>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-sidebar-border">
                <th
                  className="text-left px-[var(--space-24)] py-[var(--space-16)]"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontWeight: "var(--font-weight-medium)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  Program
                </th>
                <th
                  className="text-right px-[var(--space-24)] py-[var(--space-16)]"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontWeight: "var(--font-weight-medium)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  Posts
                </th>
                <th
                  className="text-right px-[var(--space-24)] py-[var(--space-16)]"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontWeight: "var(--font-weight-medium)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  Products
                </th>
                <th
                  className="text-right px-[var(--space-24)] py-[var(--space-16)]"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontWeight: "var(--font-weight-medium)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  Clicks
                </th>
                <th
                  className="text-right px-[var(--space-24)] py-[var(--space-16)]"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontWeight: "var(--font-weight-medium)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  Actions
                </th>
                <th
                  className="text-right px-[var(--space-24)] py-[var(--space-16)]"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontWeight: "var(--font-weight-medium)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  Sale Amount
                </th>
                <th
                  className="text-right px-[var(--space-24)] py-[var(--space-16)]"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontWeight: "var(--font-weight-medium)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  EPC
                </th>
                <th
                  className="text-right px-[var(--space-24)] py-[var(--space-16)]"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontWeight: "var(--font-weight-medium)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  AOV
                </th>
                <th
                  className="text-right px-[var(--space-24)] py-[var(--space-16)]"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontWeight: "var(--font-weight-medium)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  Conversion Rate
                </th>
                <th
                  className="text-right px-[var(--space-24)] py-[var(--space-16)]"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontWeight: "var(--font-weight-medium)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  Action Earnings
                </th>
                <th
                  className="text-right px-[var(--space-24)] py-[var(--space-16)]"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontWeight: "var(--font-weight-medium)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  Growth
                </th>
              </tr>
            </thead>
            <tbody>
              {byProgramData.map((program, idx) => (
                <tr
                  key={idx}
                  className="border-b border-sidebar-border last:border-b-0 hover:bg-muted/40 transition-colors cursor-pointer"
                  onClick={() => openBrandProfile({ name: program.brand })}
                >
                  <td className="px-[var(--space-24)] py-[var(--space-16)]">
                    <div className="flex items-center gap-[var(--space-8)]">
                      <div
                        className="bg-card rounded-[var(--avatar-square-radius)] size-[32px] flex items-center justify-center shrink-0 overflow-hidden p-[var(--space-4)]"
                        style={{ border: "1px solid var(--border-default)" }}
                      >
                        <img
                          src={program.logo}
                          alt={program.brand}
                          className="max-w-full max-h-full object-contain"
                        />
                      </div>
                      <span
                        className="text-text-default"
                        style={{
                          fontSize: "var(--text-sm)",
                          fontWeight: "var(--font-weight-medium)",
                          fontFamily: "var(--font-family)",
                        }}
                      >
                        {program.brand}
                      </span>
                    </div>
                  </td>
                  <td
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontFamily: "var(--font-family)",
                      color: "var(--text-default)",
                    }}
                  >
                    {program.posts}
                  </td>
                  <td
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontFamily: "var(--font-family)",
                      color: "var(--text-default)",
                    }}
                  >
                    {program.products}
                  </td>
                  <td
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontFamily: "var(--font-family)",
                      color: "var(--text-default)",
                    }}
                  >
                    {program.clicks}
                  </td>
                  <td
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right text-text-interactive underline"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontWeight: "var(--font-weight-medium)",
                      fontFamily: "var(--font-family)",
                      color: "var(--text-interactive)",
                    }}
                  >
                    {program.actions}
                  </td>
                  <td
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontFamily: "var(--font-family)",
                      color: "var(--text-default)",
                    }}
                  >
                    {program.saleAmount}
                  </td>
                  <td
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontFamily: "var(--font-family)",
                      color: "var(--text-default)",
                    }}
                  >
                    {program.epc}
                  </td>
                  <td
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontFamily: "var(--font-family)",
                      color: "var(--text-default)",
                    }}
                  >
                    {program.aov}
                  </td>
                  <td
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontFamily: "var(--font-family)",
                      color: "var(--text-default)",
                    }}
                  >
                    {program.conversionRate}
                  </td>
                  <td
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontWeight: "var(--font-weight-medium)",
                      fontFamily: "var(--font-family)",
                      color: "var(--text-default)",
                    }}
                  >
                    {program.actionEarnings}
                  </td>
                  <td
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right text-status-success"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontFamily: "var(--font-family)",
                      color: "var(--status-success)",
                    }}
                  >
                    {program.growth}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-[var(--space-24)] py-[var(--space-16)] border-t border-sidebar-border">
          <div className="flex items-center justify-between">
            <p
              className="text-text-default"
              style={{
                fontSize: "var(--text-base)",
                fontFamily: "var(--font-family)",
              }}
            >
              Displaying 1 - 10 of 57
            </p>
            <div className="flex items-center gap-[var(--space-8)]">
              <button
                className="size-[32px] rounded-full flex items-center justify-center border border-border hover:bg-muted transition-colors"
                style={{
                  backgroundColor: "var(--background-default)",
                }}
              >
                <ChevronLeft className="size-[16px]" />
              </button>
              <span
                className="text-text-default"
                style={{
                  fontSize: "var(--text-base)",
                  fontFamily: "var(--font-family)",
                }}
              >
                Page 1
              </span>
              <button
                className="size-[32px] rounded-full flex items-center justify-center border border-border hover:bg-muted transition-colors"
                style={{
                  backgroundColor: "var(--background-default)",
                }}
              >
                <ChevronRight className="size-[16px]" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* By Campaign table */}
      <div className="bg-card rounded-[var(--radius)] border border-sidebar-border overflow-hidden">
        <div className="px-[var(--space-24)] py-[var(--space-16)] border-b border-sidebar-border">
          <h4
            className="text-card-foreground"
            style={{
              fontSize: "var(--text-base)",
              fontWeight: "var(--font-weight-medium)",
              fontFamily: "var(--font-family)",
            }}
          >
            By Campaign
          </h4>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-sidebar-border">
                <th
                  className="text-left px-[var(--space-24)] py-[var(--space-16)]"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontWeight: "var(--font-weight-medium)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  Campaign
                </th>
                <th
                  className="text-right px-[var(--space-24)] py-[var(--space-16)]"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontWeight: "var(--font-weight-medium)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  Posts
                </th>
                <th
                  className="text-right px-[var(--space-24)] py-[var(--space-16)]"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontWeight: "var(--font-weight-medium)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  Products
                </th>
                <th
                  className="text-right px-[var(--space-24)] py-[var(--space-16)]"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontWeight: "var(--font-weight-medium)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  Clicks
                </th>
                <th
                  className="text-right px-[var(--space-24)] py-[var(--space-16)]"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontWeight: "var(--font-weight-medium)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  Actions
                </th>
                <th
                  className="text-right px-[var(--space-24)] py-[var(--space-16)]"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontWeight: "var(--font-weight-medium)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  Sale Amount
                </th>
                <th
                  className="text-right px-[var(--space-24)] py-[var(--space-16)]"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontWeight: "var(--font-weight-medium)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  EPC
                </th>
                <th
                  className="text-right px-[var(--space-24)] py-[var(--space-16)]"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontWeight: "var(--font-weight-medium)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  AOV
                </th>
                <th
                  className="text-right px-[var(--space-24)] py-[var(--space-16)]"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontWeight: "var(--font-weight-medium)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  Conversion Rate
                </th>
                <th
                  className="text-right px-[var(--space-24)] py-[var(--space-16)]"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontWeight: "var(--font-weight-medium)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  Action Earnings
                </th>
                <th
                  className="text-right px-[var(--space-24)] py-[var(--space-16)]"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontWeight: "var(--font-weight-medium)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  Growth
                </th>
              </tr>
            </thead>
            <tbody>
              {byCampaignData.map((campaign, idx) => (
                <tr
                  key={idx}
                  className="border-b border-sidebar-border last:border-b-0 hover:bg-muted/40 transition-colors cursor-pointer"
                  onClick={() => openBrandProfile({ name: campaign.brand })}
                >
                  <td className="px-[var(--space-24)] py-[var(--space-16)]">
                    <div className="flex items-center gap-[var(--space-8)]">
                      <div
                        className="bg-card rounded-[var(--avatar-square-radius)] size-[32px] flex items-center justify-center shrink-0 overflow-hidden"
                        style={{ border: "1px solid var(--border-default)" }}
                      >
                        <img
                          src={campaign.logo}
                          alt={campaign.brand}
                          className="size-full object-cover"
                        />
                      </div>
                      <span
                        className="text-text-default"
                        style={{
                          fontSize: "var(--text-sm)",
                          fontWeight: "var(--font-weight-medium)",
                          fontFamily: "var(--font-family)",
                        }}
                      >
                        {campaign.brand}
                      </span>
                    </div>
                  </td>
                  <td
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontFamily: "var(--font-family)",
                      color: "var(--text-default)",
                    }}
                  >
                    {campaign.posts}
                  </td>
                  <td
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontFamily: "var(--font-family)",
                      color: "var(--text-default)",
                    }}
                  >
                    {campaign.products}
                  </td>
                  <td
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontFamily: "var(--font-family)",
                      color: "var(--text-default)",
                    }}
                  >
                    {campaign.clicks}
                  </td>
                  <td
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right text-text-interactive underline"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontWeight: "var(--font-weight-medium)",
                      fontFamily: "var(--font-family)",
                      color: "var(--text-interactive)",
                    }}
                  >
                    {campaign.actions}
                  </td>
                  <td
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontFamily: "var(--font-family)",
                      color: "var(--text-default)",
                    }}
                  >
                    {campaign.saleAmount}
                  </td>
                  <td
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontFamily: "var(--font-family)",
                      color: "var(--text-default)",
                    }}
                  >
                    {campaign.epc}
                  </td>
                  <td
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontFamily: "var(--font-family)",
                      color: "var(--text-default)",
                    }}
                  >
                    {campaign.aov}
                  </td>
                  <td
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontFamily: "var(--font-family)",
                      color: "var(--text-default)",
                    }}
                  >
                    {campaign.conversionRate}
                  </td>
                  <td
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontWeight: "var(--font-weight-medium)",
                      fontFamily: "var(--font-family)",
                      color: "var(--text-default)",
                    }}
                  >
                    {campaign.actionEarnings}
                  </td>
                  <td
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right text-status-success"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontFamily: "var(--font-family)",
                      color: "var(--status-success)",
                    }}
                  >
                    {campaign.growth}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-[var(--space-24)] py-[var(--space-16)] border-t border-sidebar-border">
          <div className="flex items-center justify-between">
            <p
              className="text-text-default"
              style={{
                fontSize: "var(--text-base)",
                fontFamily: "var(--font-family)",
              }}
            >
              Displaying 1 - 10 of 57
            </p>
            <div className="flex items-center gap-[var(--space-8)]">
              <button
                className="size-[32px] rounded-full flex items-center justify-center border border-border hover:bg-muted transition-colors"
                style={{
                  backgroundColor: "var(--background-default)",
                }}
              >
                <ChevronLeft className="size-[16px]" />
              </button>
              <span
                className="text-text-default"
                style={{
                  fontSize: "var(--text-base)",
                  fontFamily: "var(--font-family)",
                }}
              >
                Page 1
              </span>
              <button
                className="size-[32px] rounded-full flex items-center justify-center border border-border hover:bg-muted transition-colors"
                style={{
                  backgroundColor: "var(--background-default)",
                }}
              >
                <ChevronRight className="size-[16px]" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Top Performing Posts table */}
      <div className="bg-card rounded-[var(--radius)] border border-sidebar-border overflow-hidden">
        <div className="px-[var(--space-24)] py-[var(--space-16)] border-b border-sidebar-border">
          <h4
            className="text-card-foreground"
            style={{
              fontSize: "var(--text-base)",
              fontWeight: "var(--font-weight-medium)",
              fontFamily: "var(--font-family)",
            }}
          >
            Top Performing Posts
          </h4>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-sidebar-border">
                <th
                  className="text-left px-[var(--space-24)] py-[var(--space-16)]"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontWeight: "var(--font-weight-medium)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  Posts
                </th>
                <th
                  className="text-right px-[var(--space-24)] py-[var(--space-16)]"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontWeight: "var(--font-weight-medium)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  Views
                </th>
                <th
                  className="text-right px-[var(--space-24)] py-[var(--space-16)]"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontWeight: "var(--font-weight-medium)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  Likes
                </th>
                <th
                  className="text-right px-[var(--space-24)] py-[var(--space-16)]"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontWeight: "var(--font-weight-medium)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  Comments
                </th>
                <th
                  className="text-right px-[var(--space-24)] py-[var(--space-16)]"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontWeight: "var(--font-weight-medium)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  Reach
                </th>
                <th
                  className="text-right px-[var(--space-24)] py-[var(--space-16)]"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontWeight: "var(--font-weight-medium)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  Clicks
                </th>
                <th
                  className="text-right px-[var(--space-24)] py-[var(--space-16)]"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontWeight: "var(--font-weight-medium)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  Engagement
                </th>
              </tr>
            </thead>
            <tbody>
              {topPerformingPostsData.map((post, idx) => (
                <tr
                  key={idx}
                  className="border-b border-sidebar-border last:border-b-0 hover:bg-muted/40 transition-colors"
                >
                  <td className="px-[var(--space-24)] py-[var(--space-16)]">
                    <div className="flex items-center gap-[var(--space-8)]">
                      <div
                        className="bg-card rounded-[var(--radius)] size-[48px] flex items-center justify-center shrink-0 overflow-hidden"
                        style={{ border: "1px solid var(--border-default)" }}
                      >
                        <img
                          src={post.image}
                          alt={post.post}
                          className="size-full object-cover"
                        />
                      </div>
                      <span
                        className="text-text-default"
                        style={{
                          fontSize: "var(--text-sm)",
                          fontFamily: "var(--font-family)",
                        }}
                      >
                        {post.post}
                      </span>
                    </div>
                  </td>
                  <td
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontFamily: "var(--font-family)",
                      color: "var(--text-default)",
                    }}
                  >
                    {post.views}
                  </td>
                  <td
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontFamily: "var(--font-family)",
                      color: "var(--text-default)",
                    }}
                  >
                    {post.likes}
                  </td>
                  <td
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontFamily: "var(--font-family)",
                      color: "var(--text-default)",
                    }}
                  >
                    {post.comments}
                  </td>
                  <td
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontFamily: "var(--font-family)",
                      color: "var(--text-default)",
                    }}
                  >
                    {post.reach}
                  </td>
                  <td
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontFamily: "var(--font-family)",
                      color: "var(--text-default)",
                    }}
                  >
                    {post.clicks}
                  </td>
                  <td
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontFamily: "var(--font-family)",
                      color: "var(--text-default)",
                    }}
                  >
                    {post.engagement}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-[var(--space-24)] py-[var(--space-16)] border-t border-sidebar-border">
          <div className="flex items-center justify-between">
            <p
              className="text-text-default"
              style={{
                fontSize: "var(--text-base)",
                fontFamily: "var(--font-family)",
              }}
            >
              Displaying 1 - 10 of 57
            </p>
            <div className="flex items-center gap-[var(--space-8)]">
              <button
                className="size-[32px] rounded-full flex items-center justify-center border border-border hover:bg-muted transition-colors"
                style={{
                  backgroundColor: "var(--background-default)",
                }}
              >
                <ChevronLeft className="size-[16px]" />
              </button>
              <span
                className="text-text-default"
                style={{
                  fontSize: "var(--text-base)",
                  fontFamily: "var(--font-family)",
                }}
              >
                Page 1
              </span>
              <button
                className="size-[32px] rounded-full flex items-center justify-center border border-border hover:bg-muted transition-colors"
                style={{
                  backgroundColor: "var(--background-default)",
                }}
              >
                <ChevronRight className="size-[16px]" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Brands To Join */}
      <div className="bg-card rounded-[var(--radius)] border border-sidebar-border p-[var(--space-24)]">
        <h4
          className="text-card-foreground mb-[var(--space-16)]"
          style={{
            fontSize: "var(--text-base)",
            fontWeight: "var(--font-weight-medium)",
            fontFamily: "var(--font-family)",
          }}
        >
          Recommended Brands To Join
        </h4>
        <div className="grid grid-cols-6 gap-[var(--space-16)]">
          {recommendedBrands.map((brand, idx) => (
            <div
              key={idx}
              className="bg-background-default rounded-[var(--radius)] border border-sidebar-border p-[var(--space-16)] flex flex-col items-center gap-[var(--space-8)] cursor-pointer hover:bg-muted/40 transition-colors"
            >
              <div
                className="bg-card rounded-[var(--radius)] size-[198px] flex items-center justify-center overflow-hidden"
                style={{ border: "1px solid var(--border-default)" }}
              >
                <img src={brand.logo} alt={brand.name} className="size-full object-cover" />
              </div>
              <p
                className="text-card-foreground text-center"
                style={{
                  fontSize: "var(--text-base)",
                  fontWeight: "var(--font-weight-medium)",
                  fontFamily: "var(--font-family)",
                }}
              >
                {brand.name}
              </p>
              <p
                className="text-text-default"
                style={{
                  fontSize: "var(--text-sm)",
                  fontFamily: "var(--font-family)",
                }}
              >
                Earn up to <strong>{brand.earnUpTo}</strong>
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
