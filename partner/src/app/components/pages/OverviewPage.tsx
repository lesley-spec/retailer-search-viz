import { useState } from "react";
import {
  LineChart,
  Line,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Cell,
  ZAxis,
} from "recharts";
import { ChevronDown, Share2, ChevronLeft, ChevronRight } from "lucide-react";
import { useBrandProfile } from "../BrandProfileContext";
import TrendWidget from "../../../imports/Widget-1/Widget-148-621";
import imgBrandAdidas from "../../../imports/svg-aqlzfz1cz9";
import imgBrandIgn from "figma:asset/277f2dd94a9b9e2481a140355aa8f21ac39c719b.png";
import imgImage3 from "figma:asset/ad84e8d3e08091c1abfe29765c8094196d7178e9.png";
import imgImage4 from "figma:asset/327d089160f66808215b90ac78abe70fb39f753d.png";
import imgImage5 from "figma:asset/6ef01cbee4c44edf37abf6760baba6bb8412e78d.png";
import imgImage6 from "figma:asset/b51558c4d2174d3e4e4a99cdd735b86a9db68514.png";
import imgImage1 from "figma:asset/090037047b47fcf269ea477dca5c009bdd760a12.png";

// Import Figma brand logos
import imgLogoAdidas from "../../../imports/Group40391-1/7582cfd7dca9a384cd94bd5dbf01449baba1c8d7.png";
import imgLogoCalvinKlein from "../../../imports/Group40391-1/28392af648c9119a3a661cc089686bb4ab5b9df5.png";
import imgLogoLevis from "../../../imports/Group40391-1/67ebe0da87e1da7484e3d8089b50b34a7112d635.png";
import imgLogoTarget from "../../../imports/Group40391-1/05ab10512292e03072fa57155ce0bc63883f34e0.png";
import imgLogoNordstrom from "../../../imports/Group40391-1/6ef01cbee4c44edf37abf6760baba6bb8412e78d.png";

// Helper function to get Figma logo for a brand
const getBrandLogo = (brandName: string) => {
  const logoMap: { [key: string]: string } = {
    "Adidas": imgLogoAdidas,
    "Calvin Klein": imgLogoCalvinKlein,
    "Levi's": imgLogoLevis,
    "Target": imgLogoTarget,
    "NordStrom": imgLogoNordstrom,
  };
  return logoMap[brandName] || "";
};

// Sample data for the trend chart
const trendData = [
  { date: "Oct 11", views: 8500, likes: 4200, comments: 2100 },
  { date: "", views: 7200, likes: 3800, comments: 1900 },
  { date: "", views: 9100, likes: 4800, comments: 2400 },
  { date: "", views: 8800, likes: 4500, comments: 2250 },
  { date: "", views: 7500, likes: 4000, comments: 2000 },
  { date: "", views: 8200, likes: 4300, comments: 2150 },
  { date: "", views: 9500, likes: 5100, comments: 2550 },
  { date: "", views: 9200, likes: 4900, comments: 2450 },
  { date: "Feb 18", views: 9000, likes: 4800, comments: 2400 },
];

// Sample data for the scatter chart (Program Efficiency)
const scatterData = [
  { x: 10, y: 65, size: 400, program: "Target", epc: "$2.40" },
  { x: 15, y: 58, size: 200, program: "Nike", epc: "$1.80" },
  { x: 20, y: 70, size: 150, program: "H&M", epc: "$1.20" },
  { x: 25, y: 55, size: 300, program: "Gap", epc: "$2.10" },
  { x: 30, y: 62, size: 180, program: "Zara", epc: "$1.50" },
  { x: 35, y: 48, size: 250, program: "Old Navy", epc: "$1.90" },
  { x: 40, y: 72, size: 500, program: "Adidas", epc: "$3.20" },
  { x: 42, y: 45, size: 120, program: "Uniqlo", epc: "$0.90" },
  { x: 45, y: 68, size: 350, program: "Levi's", epc: "$2.60" },
  { x: 48, y: 52, size: 280, program: "Macy's", epc: "$2.00" },
  { x: 52, y: 75, size: 450, program: "Nordstrom", epc: "$2.90" },
  { x: 55, y: 50, size: 200, program: "JCPenney", epc: "$1.60" },
  { x: 58, y: 65, size: 600, program: "Calvin Klein", epc: "$3.80" },
  { x: 60, y: 58, size: 220, program: "Tommy Hilfiger", epc: "$1.70" },
  { x: 65, y: 70, size: 380, program: "Ralph Lauren", epc: "$2.70" },
];

// Top performers data
const topPerformersByEarnings = [
  {
    brand: "Adidas",
    logo: imgImage1,
    campaigns: 30,
    posts: 201,
    products: 102,
    clicks: "36,509",
    actions: "5,798",
    saleAmount: "$1,204,680",
    epc: "$2.80",
    aov: "$103.60",
    cr: "1.5%",
    earnings: "$201,000",
  },
  {
    brand: "Calvin Klein",
    logo: imgImage3,
    campaigns: 8,
    posts: 5,
    products: 4,
    clicks: "2,456",
    actions: "698",
    saleAmount: "$156,890",
    epc: "$7.67",
    aov: "$22.88",
    cr: "3.8%",
    earnings: "360,000",
  },
  {
    brand: "Levi's",
    logo: imgImage4,
    campaigns: 3,
    posts: 4,
    products: 3,
    clicks: "1,991",
    actions: "590",
    saleAmount: "$30,990",
    epc: "$0.12",
    aov: "$12.16",
    cr: "4.6%",
    earnings: "395,000",
  },
  {
    brand: "Target",
    logo: imgImage5,
    campaigns: 8,
    posts: 3,
    products: 2,
    clicks: "4,321",
    actions: "479",
    saleAmount: "$89,999",
    epc: "$0.12",
    aov: "$12.16",
    cr: "3.3%",
    earnings: "360,000",
  },
  {
    brand: "NordStrom",
    logo: imgImage6,
    campaigns: 3,
    posts: 2,
    products: 1,
    clicks: "9,876",
    actions: "506",
    saleAmount: "$22,390",
    epc: "$0.76",
    aov: "$93.16",
    cr: "1.8%",
    earnings: "468,000",
  },
];

const topPerformersBySocial = [
  {
    brand: "Adidas",
    logo: imgImage1,
    campaigns: 30,
    posts: 201,
    products: 102,
    views: "36,509",
    comments: "36,509",
    reach: "36,509",
    clicks: "36,509",
    actions: "6,190",
    earnings: "$201,000",
  },
  {
    brand: "Calvin Klein",
    logo: imgImage3,
    campaigns: 4,
    posts: 4,
    products: 3,
    views: "2,456",
    comments: "2,456",
    reach: "2,456",
    clicks: "2,456",
    actions: "612",
    earnings: "560,000.00",
  },
  {
    brand: "Levi's",
    logo: imgImage4,
    campaigns: 3,
    posts: 3,
    products: 3,
    views: "7,891",
    comments: "7,891",
    reach: "7,891",
    clicks: "7,891",
    actions: "855",
    earnings: "746,000.00",
  },
  {
    brand: "Target",
    logo: imgImage5,
    campaigns: 2,
    posts: 2,
    products: 2,
    views: "4,321",
    comments: "4,321",
    reach: "4,321",
    clicks: "4,321",
    actions: "493",
    earnings: "582,000.00",
  },
  {
    brand: "NordStrom",
    logo: imgImage6,
    campaigns: 1,
    posts: 1,
    products: 1,
    views: "9,876",
    comments: "9,876",
    reach: "9,876",
    clicks: "9,876",
    actions: "569",
    earnings: "688,000.00",
  },
];

// Recommended brands data
const recommendedBrands = [
  {
    name: "IGN (12/7834)",
    logo: imgBrandIgn,
    earnUpTo: "10%",
    commission: "10%",
  },
  {
    name: "Best Buy (12/7834)",
    logo: imgImage3,
    earnUpTo: "10%",
    commission: "10%",
  },
  {
    name: "Forbes (12/7834)",
    logo: imgImage4,
    earnUpTo: "10%",
    commission: "10%",
  },
  {
    name: "Tripadvisor (12/7834)",
    logo: imgImage5,
    earnUpTo: "10%",
    commission: "10%",
  },
  {
    name: "Klook (12/7834)",
    logo: imgImage6,
    earnUpTo: "10%",
    commission: "10%",
  },
  {
    name: "Walmart (12/7834)",
    logo: imgImage1,
    earnUpTo: "10%",
    commission: "10%",
  },
];

// Engagement Trend Chart Component
function EngagementTrendChart() {
  const [visibleLines, setVisibleLines] = useState({
    views: true,
    likes: true,
    comments: true,
  });
  const [hoveredLine, setHoveredLine] = useState<string | null>(null);

  const handleLegendClick = (dataKey: string) => {
    setVisibleLines((prev) => ({
      ...prev,
      [dataKey]: !prev[dataKey],
    }));
  };

  const CustomLegend = ({ payload }: any) => {
    return (
      <div className="flex gap-[var(--space-16)] justify-center mb-[var(--space-8)]">
        {payload.map((entry: any) => {
          const isActive = visibleLines[entry.dataKey as keyof typeof visibleLines];
          return (
            <div
              key={entry.dataKey}
              className="flex items-center gap-[var(--space-4)] cursor-pointer transition-opacity hover:opacity-70"
              onClick={() => handleLegendClick(entry.dataKey)}
            >
              <div
                className="w-[12px] h-[12px] rounded-full transition-all"
                style={{
                  backgroundColor: isActive ? entry.color : "#ccc",
                  transform: isActive ? "scale(1)" : "scale(0.8)",
                }}
              />
              <span
                style={{
                  fontFamily: "var(--font-family)",
                  fontSize: "var(--text-sm)",
                  color: isActive ? "var(--text-default)" : "var(--text-disabled)",
                }}
              >
                {entry.value}
              </span>
            </div>
          );
        })}
      </div>
    );
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload) return null;

    return (
      <div
        className="p-[var(--space-8)] rounded-[var(--radius)]"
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
          {label}
        </p>
        {payload.map((entry: any) => {
          if (!visibleLines[entry.dataKey as keyof typeof visibleLines]) return null;
          return (
            <div key={entry.dataKey} className="flex items-center gap-[6px] mb-[2px]">
              <div
                className="w-[8px] h-[8px] rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              <span
                style={{
                  fontFamily: "var(--font-family)",
                  fontSize: "var(--text-sm)",
                  color: "var(--text-default)",
                }}
              >
                {entry.name}: {entry.value.toLocaleString()}
              </span>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="bg-card rounded-[var(--radius)] border border-sidebar-border p-[var(--space-24)]">
      <h4
        className="text-card-foreground mb-[var(--space-16)]"
        style={{
          fontSize: "var(--text-base)",
          fontWeight: "var(--font-weight-medium)",
          fontFamily: "var(--font-family)",
        }}
      >
        Engagement Trend
      </h4>
      <ResponsiveContainer width="100%" height={240}>
        <LineChart data={trendData}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-default)" vertical={false} />
          <XAxis
            dataKey="date"
            tick={{
              fill: "var(--text-subdued)",
              fontFamily: "var(--font-family)",
              fontSize: "var(--text-sm)",
            }}
            axisLine={{ stroke: "var(--border-default)" }}
            tickLine={false}
          />
          <YAxis
            tick={{
              fill: "var(--text-subdued)",
              fontFamily: "var(--font-family)",
              fontSize: "var(--text-sm)",
            }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend content={<CustomLegend />} />
          {visibleLines.views && (
            <Line
              type="monotone"
              dataKey="views"
              stroke={hoveredLine === "views" ? "#3D86FF" : "#1D66DE"}
              strokeWidth={hoveredLine === "views" ? 3 : 2}
              dot={false}
              name="Views"
              onMouseEnter={() => setHoveredLine("views")}
              onMouseLeave={() => setHoveredLine(null)}
              style={{
                filter: hoveredLine === "views" ? "drop-shadow(0 0 4px rgba(29,102,222,0.6))" : "none",
                cursor: "pointer",
              }}
            />
          )}
          {visibleLines.likes && (
            <Line
              type="monotone"
              dataKey="likes"
              stroke={hoveredLine === "likes" ? "#E951A0" : "#D73184"}
              strokeWidth={hoveredLine === "likes" ? 3 : 2}
              dot={false}
              name="Likes"
              onMouseEnter={() => setHoveredLine("likes")}
              onMouseLeave={() => setHoveredLine(null)}
              style={{
                filter: hoveredLine === "likes" ? "drop-shadow(0 0 4px rgba(215,49,132,0.6))" : "none",
                cursor: "pointer",
              }}
            />
          )}
          {visibleLines.comments && (
            <Line
              type="monotone"
              dataKey="comments"
              stroke={hoveredLine === "comments" ? "#FFC933" : "#ECB41A"}
              strokeWidth={hoveredLine === "comments" ? 3 : 2}
              dot={false}
              name="Comments"
              onMouseEnter={() => setHoveredLine("comments")}
              onMouseLeave={() => setHoveredLine(null)}
              style={{
                filter: hoveredLine === "comments" ? "drop-shadow(0 0 4px rgba(236,180,26,0.6))" : "none",
                cursor: "pointer",
              }}
            />
          )}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

function MetricCard({
  label,
  value,
  change,
  trend,
}: {
  label: string;
  value: string;
  change: string;
  trend: "up" | "down";
}) {
  const isPositive = trend === "up";
  return (
    <div className="bg-card rounded-[var(--radius)] border border-sidebar-border p-[var(--space-16)] flex-1">
      <p
        className="text-muted-foreground mb-[var(--space-8)]"
        style={{
          fontSize: "var(--text-sm)",
          fontFamily: "var(--font-family)",
        }}
      >
        {label}
      </p>
      <p
        className="text-card-foreground mb-[var(--space-4)]"
        style={{
          fontSize: "var(--text-xl)",
          fontWeight: "var(--font-weight-medium)",
          fontFamily: "var(--font-family)",
        }}
      >
        {value}
      </p>
      <div className="flex items-center gap-[var(--space-4)]">
        <span
          className={isPositive ? "text-status-success" : "text-status-error"}
          style={{
            fontSize: "var(--text-sm)",
            fontWeight: "var(--font-weight-medium)",
            fontFamily: "var(--font-family)",
          }}
        >
          {change}
        </span>
      </div>
    </div>
  );
}

export function OverviewPage() {
  const [activeTab, setActiveTab] = useState("All");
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
            Overview
          </h3>
          <p
            className="text-muted-foreground"
            style={{
              fontSize: "var(--text-base)",
              fontFamily: "var(--font-family)",
            }}
          >
            Your overall performance for the past 6 months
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
            className="h-[40px] px-[var(--button-padding-lr-default)] rounded-[var(--button-radius)] bg-interactive-default text-interactive-default hover:bg-interactive-hover transition-colors flex items-center gap-[var(--space-8)] cursor-pointer"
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

      {/* Filter tabs */}
      <div className="flex gap-[var(--space-8)] items-center">
        <button
          className="h-[40px] px-[var(--button-padding-lr-default)] rounded-[var(--button-radius)] flex items-center gap-[var(--space-8)] cursor-pointer"
          style={{
            fontSize: "var(--text-base)",
            fontWeight: "var(--font-weight-medium)",
            fontFamily: "var(--font-family)",
            backgroundColor: "var(--background-disabled)",
            color: "var(--text-default)",
          }}
        >
          <span>Sep 01, 2024 - Mar 28, 2025</span>
          <ChevronDown className="size-[14px]" />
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
          Progress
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
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-7 gap-[var(--space-16)]">
        <MetricCard label="Action Earnings" value="$201K" change="+13.1%" trend="up" />
        <MetricCard label="Clicks" value="$103K" change="+113%" trend="up" />
        <MetricCard label="Actions" value="5.7K" change="+2.3%" trend="up" />
        <MetricCard label="AOV" value="$103.40" change="+16.3%" trend="up" />
        <MetricCard label="Sale Amount" value="$1.2M" change="+16.1%" trend="up" />
        <MetricCard label="EPC" value="$3.40" change="+16.2%" trend="up" />
        <MetricCard label="Conversion Rate" value="10.40" change="+16.2%" trend="up" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-2 gap-[var(--space-16)]">
        {/* Trend chart */}
        <TrendWidget />

        {/* Program Efficiency scatter chart */}
        <div className="bg-card rounded-[var(--radius)] border border-sidebar-border p-[var(--space-24)]">
          <h4
            className="text-card-foreground mb-[var(--space-16)]"
            style={{
              fontSize: "var(--text-base)",
              fontWeight: "var(--font-weight-medium)",
              fontFamily: "var(--font-family)",
            }}
          >
            Program Efficiency
          </h4>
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
                label={{
                  value: "Conversion Rate (%)",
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
                        {data.program}
                      </p>
                      <div
                        style={{
                          fontFamily: "var(--font-family)",
                          fontSize: "var(--text-sm)",
                          color: "var(--text-subdued)",
                        }}
                      >
                        <p>Conversion Rate: {data.x}%</p>
                        <p>EPC: {data.epc}</p>
                      </div>
                    </div>
                  );
                }}
              />
              <Scatter 
                data={scatterData} 
                fill="var(--interactive-default)"
                fillOpacity={0.7}
                style={{
                  filter: "drop-shadow(0px 1px 4px rgba(0, 0, 0, 0.1))",
                }}
              />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Performing Programs by Action Earnings */}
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
            Top Performing Programs by Action Earnings
          </h4>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr
                className="border-b border-sidebar-border"
                style={{ backgroundColor: "var(--background-subdued)" }}
              >
                <th
                  className="text-left px-[var(--space-24)] py-[var(--space-16)]"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontWeight: "var(--font-weight-medium)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  Brand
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
                  Campaigns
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
                  CR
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
              </tr>
            </thead>
            <tbody>
              {/* Totals Row */}
              <tr
                className="border-b border-sidebar-border"
                style={{ backgroundColor: "var(--background-subdued)" }}
              >
                <td className="px-[var(--space-24)] py-[var(--space-16)]">
                  <span
                    style={{
                      fontFamily: "var(--font-family)",
                      fontSize: "var(--text-sm)",
                      fontWeight: "var(--font-weight-medium)",
                      color: "var(--foreground)",
                    }}
                  >
                    Totals
                  </span>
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
                  52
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
                  215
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
                  112
                </td>
                <td
                  className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  55,153
                </td>
                <td
                  className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  8,071
                </td>
                <td
                  className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  $1,504,949
                </td>
                <td
                  className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  $2.73
                </td>
                <td
                  className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  $66.80
                </td>
                <td
                  className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  14.6%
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
                  $1,584,000
                </td>
              </tr>
              {topPerformersByEarnings.map((performer, idx) => (
                <tr
                  key={idx}
                  className="border-b border-sidebar-border last:border-b-0 hover:bg-muted/40 transition-colors cursor-pointer"
                  onClick={() => openBrandProfile({ name: performer.brand })}
                  style={{
                    backgroundColor: "var(--background-default)",
                  }}
                >
                  <td className="px-[var(--space-24)] py-[var(--space-16)]">
                    <div className="flex items-center gap-[var(--space-8)]">
                      <div
                        className="bg-card rounded-[var(--avatar-square-radius)] size-[32px] flex items-center justify-center shrink-0 overflow-hidden"
                        style={{ border: "1px solid var(--border-default)" }}
                      >
                        <img
                          src={getBrandLogo(performer.brand)}
                          alt={performer.brand}
                          className="size-full object-cover"
                        />
                      </div>
                      <span
                        className="hover:opacity-70 transition-opacity"
                        style={{
                          fontFamily: "var(--font-family)",
                          fontSize: "var(--text-sm)",
                          fontWeight: "var(--font-weight-medium)",
                          color: "var(--foreground)",
                        }}
                      >
                        {performer.brand}
                      </span>
                    </div>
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
                    {performer.campaigns}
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
                    {performer.posts}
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
                    {performer.products}
                  </td>
                  <td
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontFamily: "var(--font-family)",
                      color: "var(--text-default)",
                    }}
                  >
                    {performer.clicks}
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
                    {performer.actions}
                  </td>
                  <td
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontFamily: "var(--font-family)",
                      color: "var(--text-default)",
                    }}
                  >
                    {performer.saleAmount}
                  </td>
                  <td
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontFamily: "var(--font-family)",
                      color: "var(--text-default)",
                    }}
                  >
                    {performer.epc}
                  </td>
                  <td
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontFamily: "var(--font-family)",
                      color: "var(--text-default)",
                    }}
                  >
                    {performer.aov}
                  </td>
                  <td
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontFamily: "var(--font-family)",
                      color: "var(--text-default)",
                    }}
                  >
                    {performer.cr}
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
                    {performer.earnings}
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

      {/* Additional metric row */}
      <div className="grid grid-cols-6 gap-[var(--space-16)]">
        <div className="bg-card rounded-[var(--radius)] border border-sidebar-border p-[var(--space-16)]">
          <h4
            className="text-card-foreground mb-[var(--space-8)]"
            style={{
              fontSize: "var(--text-base)",
              fontWeight: "var(--font-weight-medium)",
              fontFamily: "var(--font-family)",
            }}
          >
            Campaigns
          </h4>
          <p
            className="text-card-foreground mb-[var(--space-4)]"
            style={{
              fontSize: "var(--text-xl)",
              fontWeight: "var(--font-weight-medium)",
              fontFamily: "var(--font-family)",
            }}
          >
            30
          </p>
          <span
            className="text-status-success"
            style={{
              fontSize: "var(--text-sm)",
              fontWeight: "var(--font-weight-medium)",
              fontFamily: "var(--font-family)",
            }}
          >
            +13.1%
          </span>
        </div>
        <div className="bg-card rounded-[var(--radius)] border border-sidebar-border p-[var(--space-16)]">
          <h4
            className="text-card-foreground mb-[var(--space-8)]"
            style={{
              fontSize: "var(--text-base)",
              fontWeight: "var(--font-weight-medium)",
              fontFamily: "var(--font-family)",
            }}
          >
            Posts
          </h4>
          <p
            className="text-card-foreground mb-[var(--space-4)]"
            style={{
              fontSize: "var(--text-xl)",
              fontWeight: "var(--font-weight-medium)",
              fontFamily: "var(--font-family)",
            }}
          >
            201
          </p>
          <span
            className="text-status-success"
            style={{
              fontSize: "var(--text-sm)",
              fontWeight: "var(--font-weight-medium)",
              fontFamily: "var(--font-family)",
            }}
          >
            +16.2%
          </span>
        </div>
        <div className="bg-card rounded-[var(--radius)] border border-sidebar-border p-[var(--space-16)]">
          <h4
            className="text-card-foreground mb-[var(--space-8)]"
            style={{
              fontSize: "var(--text-base)",
              fontWeight: "var(--font-weight-medium)",
              fontFamily: "var(--font-family)",
            }}
          >
            Views
          </h4>
          <p
            className="text-card-foreground mb-[var(--space-4)]"
            style={{
              fontSize: "var(--text-xl)",
              fontWeight: "var(--font-weight-medium)",
              fontFamily: "var(--font-family)",
            }}
          >
            92K
          </p>
          <span
            className="text-status-success"
            style={{
              fontSize: "var(--text-sm)",
              fontWeight: "var(--font-weight-medium)",
              fontFamily: "var(--font-family)",
            }}
          >
            +113%
          </span>
        </div>
        <div className="bg-card rounded-[var(--radius)] border border-sidebar-border p-[var(--space-16)]">
          <h4
            className="text-card-foreground mb-[var(--space-8)]"
            style={{
              fontSize: "var(--text-base)",
              fontWeight: "var(--font-weight-medium)",
              fontFamily: "var(--font-family)",
            }}
          >
            Likes
          </h4>
          <p
            className="text-card-foreground mb-[var(--space-4)]"
            style={{
              fontSize: "var(--text-xl)",
              fontWeight: "var(--font-weight-medium)",
              fontFamily: "var(--font-family)",
            }}
          >
            5.7K
          </p>
          <span
            className="text-status-success"
            style={{
              fontSize: "var(--text-sm)",
              fontWeight: "var(--font-weight-medium)",
              fontFamily: "var(--font-family)",
            }}
          >
            +2.3%
          </span>
        </div>
        <div className="bg-card rounded-[var(--radius)] border border-sidebar-border p-[var(--space-16)]">
          <h4
            className="text-card-foreground mb-[var(--space-8)]"
            style={{
              fontSize: "var(--text-base)",
              fontWeight: "var(--font-weight-medium)",
              fontFamily: "var(--font-family)",
            }}
          >
            Comments
          </h4>
          <p
            className="text-card-foreground mb-[var(--space-4)]"
            style={{
              fontSize: "var(--text-xl)",
              fontWeight: "var(--font-weight-medium)",
              fontFamily: "var(--font-family)",
            }}
          >
            103
          </p>
          <span
            className="text-status-success"
            style={{
              fontSize: "var(--text-sm)",
              fontWeight: "var(--font-weight-medium)",
              fontFamily: "var(--font-family)",
            }}
          >
            +16.2%
          </span>
        </div>
        <div className="bg-card rounded-[var(--radius)] border border-sidebar-border p-[var(--space-16)]">
          <h4
            className="text-card-foreground mb-[var(--space-8)]"
            style={{
              fontSize: "var(--text-base)",
              fontWeight: "var(--font-weight-medium)",
              fontFamily: "var(--font-family)",
            }}
          >
            Reach
          </h4>
          <p
            className="text-card-foreground mb-[var(--space-4)]"
            style={{
              fontSize: "var(--text-xl)",
              fontWeight: "var(--font-weight-medium)",
              fontFamily: "var(--font-family)",
            }}
          >
            $3.40
          </p>
          <span
            className="text-status-success"
            style={{
              fontSize: "var(--text-sm)",
              fontWeight: "var(--font-weight-medium)",
              fontFamily: "var(--font-family)",
            }}
          >
            +16.2%
          </span>
        </div>
      </div>

      {/* Engagement Trend chart */}
      <EngagementTrendChart />

      {/* Top Performing Programs by Social Engagement */}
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
            Top Performing Programs by Social Engagement
          </h4>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr
                className="border-b border-sidebar-border"
                style={{ backgroundColor: "var(--background-subdued)" }}
              >
                <th
                  className="text-left px-[var(--space-24)] py-[var(--space-16)]"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontWeight: "var(--font-weight-medium)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  Brand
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
                  Campaigns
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
                  Action Earnings
                </th>
              </tr>
            </thead>
            <tbody>
              {/* Totals Row */}
              <tr
                className="border-b border-sidebar-border"
                style={{ backgroundColor: "var(--background-subdued)" }}
              >
                <td className="px-[var(--space-24)] py-[var(--space-16)]">
                  <span
                    style={{
                      fontFamily: "var(--font-family)",
                      fontSize: "var(--text-sm)",
                      fontWeight: "var(--font-weight-medium)",
                      color: "var(--foreground)",
                    }}
                  >
                    Totals
                  </span>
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
                  40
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
                  211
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
                  111
                </td>
                <td
                  className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  61,053
                </td>
                <td
                  className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  61,053
                </td>
                <td
                  className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  61,053
                </td>
                <td
                  className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  61,053
                </td>
                <td
                  className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                  style={{
                    fontSize: "var(--text-sm)",
                    fontFamily: "var(--font-family)",
                    color: "var(--text-default)",
                  }}
                >
                  8,726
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
                  $2,776,000
                </td>
              </tr>
              {topPerformersBySocial.map((performer, idx) => (
                <tr
                  key={idx}
                  className="border-b border-sidebar-border last:border-b-0 hover:bg-muted/40 transition-colors cursor-pointer"
                  onClick={() => openBrandProfile({ name: performer.brand })}
                  style={{
                    backgroundColor: "var(--background-default)",
                  }}
                >
                  <td className="px-[var(--space-24)] py-[var(--space-16)]">
                    <div className="flex items-center gap-[var(--space-8)] cursor-pointer" onClick={(e) => { e.stopPropagation(); openBrandProfile({ name: performer.brand }); }}>
                      <div
                        className="bg-card rounded-[var(--avatar-square-radius)] size-[32px] flex items-center justify-center shrink-0 overflow-hidden"
                        style={{ border: "1px solid var(--border-default)" }}
                      >
                        <img
                          src={getBrandLogo(performer.brand)}
                          alt={performer.brand}
                          className="size-full object-cover"
                        />
                      </div>
                      <span
                        className="hover:opacity-70 transition-opacity"
                        style={{
                          fontFamily: "var(--font-family)",
                          fontSize: "var(--text-sm)",
                          fontWeight: "var(--font-weight-medium)",
                          color: "var(--foreground)",
                        }}
                      >
                        {performer.brand}
                      </span>
                    </div>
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
                    {performer.campaigns}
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
                    {performer.posts}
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
                    {performer.products}
                  </td>
                  <td
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontFamily: "var(--font-family)",
                      color: "var(--text-default)",
                    }}
                  >
                    {performer.views}
                  </td>
                  <td
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontFamily: "var(--font-family)",
                      color: "var(--text-default)",
                    }}
                  >
                    {performer.comments}
                  </td>
                  <td
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontFamily: "var(--font-family)",
                      color: "var(--text-default)",
                    }}
                  >
                    {performer.reach}
                  </td>
                  <td
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontFamily: "var(--font-family)",
                      color: "var(--text-default)",
                    }}
                  >
                    {performer.clicks}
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
                    {performer.actions}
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
                    {performer.earnings}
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
              onClick={() => openBrandProfile({ name: brand.name })}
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