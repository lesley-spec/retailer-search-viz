import { useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { ChevronDown, Share2, ChevronLeft, ChevronRight } from "lucide-react";
import { useBrandProfile } from "../BrandProfileContext";
import { useProductProfile } from "../ProductProfileContext";
import imgImage1 from "figma:asset/d0cda803bc1739a5c652fddaacbdaacfae8595c6.png";
import imgImage2 from "figma:asset/24f7102992c962b378ddba5788cf48dfb23f2b81.png";
import imgImage3 from "figma:asset/b5f51e4b31e1f4a97a86e0e9a303dd72134f8241.png";
import imgImage4 from "figma:asset/3e5a01c71ff68d27744402b88cc104e273ca9e1f.png";
import imgImage5 from "figma:asset/aeb60236d65ce040e5051d9010b8ae615cb9a139.png";
import imgHmgoepprod12 from "figma:asset/da2c326266382272bd777547f0440413e7392721.png";
import imgScreenShot from "figma:asset/ba00cd4daaaf72162991719bf3ab065eebb0d5ca.png";
import imgImage27 from "figma:asset/c049432b452570cc9fdea57ed6758cefcf4b03a8.png";
import imgImage28 from "figma:asset/23b258754a7edb5df52efe4ee828c03a032da369.png";
import imgImage33 from "figma:asset/9c0b5ceefcc66aa37674319be193b81fdb5e6233.png";
import imgImage34 from "figma:asset/fa338076d527d12533f2cd64b61d6c17e16f9b76.png";
import imgContent from "figma:asset/b1ab5270e1f9530b82bb08c9244d96c2ce0807cd.png";
import imgImage from "figma:asset/f096508225b125e4083d693059431e1dae9f183b.png";

// Trend over time data
const trendData = [
  { date: "Jan 01", value: 5 },
  { date: "Jan 08", value: 8 },
  { date: "Jan 15", value: 15 },
  { date: "Jan 22", value: 22 },
  { date: "Jan 29", value: 18 },
  { date: "Feb 05", value: 25 },
  { date: "Feb 12", value: 20 },
  { date: "Feb 19", value: 30 },
  { date: "Feb 26", value: 28 },
];

// Earnings by category data
const categoryData = [
  { name: "Footwear", value: 59440.2, color: "#2563EB" },
  { name: "Electronics", value: 56126.3, color: "#F59E0B" },
  { name: "Accessories", value: 53545.45, color: "#10B981" },
  { name: "Blue Attire", value: 51916.09, color: "#8B5CF6" },
  { name: "Beauty", value: 51813.3, color: "#EC4899" },
  { name: "Fitness", value: 51955.45, color: "#06B6D4" },
  { name: "Home", value: 589.2, color: "#F97316" },
];

// All products data
const productsData = [
  {
    id: 1,
    image: imgImage1,
    name: "Ultraboost 22",
    brand: "Adidas",
    posts: 5,
    productsSold: 10,
    saleAmount: "$180.00",
    actionEarnings: "$100.00",
    earningsPerItem: "$9.98",
    totalEarnings: "$100.00",
    growth: "+8.3%",
  },
  {
    id: 2,
    image: imgImage2,
    name: "Airmax 90",
    brand: "Nike",
    posts: 4,
    productsSold: 9,
    saleAmount: "$75.50",
    actionEarnings: "$75.90",
    earningsPerItem: "$9.50",
    totalEarnings: "$75.00",
    growth: "7.9%",
  },
  {
    id: 3,
    image: imgImage3,
    name: "RS- X Sneakers",
    brand: "Puma",
    posts: 3,
    productsSold: 8,
    saleAmount: "$90.00",
    actionEarnings: "$30.00",
    earningsPerItem: "$3.00",
    totalEarnings: "$30.00",
    growth: "+5.7%",
  },
  {
    id: 4,
    image: imgImage4,
    name: "Lending - Dash Quality Start",
    brand: "Amex",
    posts: 2,
    productsSold: 7,
    saleAmount: "$50.00",
    actionEarnings: "$10.00",
    earningsPerItem: "$2.00",
    totalEarnings: "$20.00",
    growth: "+3.8%",
  },
  {
    id: 5,
    image: imgImage5,
    name: "Amex Consumer Cards",
    brand: "Amex",
    posts: 1,
    productsSold: 6,
    saleAmount: "$22.30",
    actionEarnings: "$22.00",
    earningsPerItem: "$2.50",
    totalEarnings: "$22.30",
    growth: "+1.2%",
  },
];

// Top performing product post engagements
const postEngagements = [
  {
    id: 1,
    post: imgImage27,
    title: "Unleash Your Style with Adidas ...",
    product: "Ultraboost 22",
    productImage: imgImage1,
    views: "2,098",
    likes: "2,098",
    comments: "2,098",
    reach: "2,098",
    clicks: "2,098",
    engagements: "2,098",
  },
  {
    id: 2,
    post: imgImage28,
    title: "Retro Vines: The Brand Revisited ...",
    product: "Airmax 90",
    productImage: imgImage2,
    views: "2,456",
    likes: "2,456",
    comments: "2,456",
    reach: "2,456",
    clicks: "2,456",
    engagements: "2,456",
  },
  {
    id: 3,
    post: imgImage33,
    title: "Elon's The Timeless Denim You N...",
    product: "RS- X Sneakers",
    productImage: imgImage3,
    views: "7,891",
    likes: "7,891",
    comments: "7,891",
    reach: "7,891",
    clicks: "7,891",
    engagements: "7,891",
  },
  {
    id: 4,
    post: imgImage34,
    title: "5 Reasons Why Target Is Your Go...",
    product: "Lending - Dash Quality Start",
    productImage: imgImage4,
    views: "4,321",
    likes: "4,321",
    comments: "4,321",
    reach: "4,321",
    clicks: "4,321",
    engagements: "4,321",
  },
  {
    id: 5,
    post: imgContent,
    title: "Why Nordstrom Is the Ultimate Fa...",
    product: "Amex Consumer Cards",
    productImage: imgImage5,
    views: "9,876",
    likes: "9,876",
    comments: "9,876",
    reach: "9,876",
    clicks: "9,876",
    engagements: "9,876",
  },
];

// Products to promote
const productsToPromote = [
  {
    id: 1,
    image: imgHmgoepprod12,
    name: "Nike Orange Promo Orange...",
    saleAmount: "$14",
    earnings: "1,302",
  },
  {
    id: 2,
    image: imgScreenShot,
    name: "Nike Dunk Low Panda Low",
    saleAmount: "$48",
    earnings: "1,302",
  },
  {
    id: 3,
    image: imgImage,
    name: "Levi's 501 Original Fit ...",
    saleAmount: "$18",
    earnings: "1,302",
  },
  {
    id: 4,
    image: imgHmgoepprod12,
    name: "Nike Jordan Phat Jordan ...",
    saleAmount: "$19",
    earnings: "1,302",
  },
  {
    id: 5,
    image: imgScreenShot,
    name: "Nike Jordan Program Jordan...",
    saleAmount: "$17",
    earnings: "1,302",
  },
  {
    id: 6,
    image: imgImage,
    name: "Promo RS-X Promo A",
    saleAmount: "$16",
    earnings: "1,302",
  },
];

export function PerformanceByProductPage() {
  const { openBrandProfile } = useBrandProfile();
  const { openProductProfile } = useProductProfile();
  const [activeTab, setActiveTab] = useState("Brand");

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      {/* Header */}
      <div
        className="border-b px-[var(--space-32)] py-[var(--space-24)]"
        style={{ borderColor: "var(--border-default)" }}
      >
        <div className="flex items-start justify-between mb-[var(--space-8)]">
          <div>
            <h1
              className="text-foreground mb-[var(--space-4)]"
              style={{
                fontSize: "var(--text-2xl)",
                fontWeight: "var(--font-weight-semibold)",
                fontFamily: "var(--font-family)",
              }}
            >
              Performance by Product
            </h1>
            <p
              className="text-muted-foreground"
              style={{
                fontSize: "var(--text-sm)",
                fontFamily: "var(--font-family)",
              }}
            >
              Track product performance and discover opportunities to grow your earnings.
            </p>
          </div>
          <div className="flex gap-[var(--space-12)] items-center">
            <button
              className="bg-card border rounded-[var(--radius)] px-[var(--space-16)] py-[var(--space-8)] flex items-center gap-[var(--space-8)]"
              style={{
                borderColor: "var(--border-default)",
                fontFamily: "var(--font-family)",
                fontSize: "var(--text-sm)",
              }}
            >
              <span className="text-foreground">USD</span>
              <ChevronDown className="size-4 text-muted-foreground" />
            </button>
            <button
              className="bg-card border rounded-[var(--radius)] px-[var(--space-16)] py-[var(--space-8)] flex items-center gap-[var(--space-8)]"
              style={{
                borderColor: "var(--border-default)",
                fontFamily: "var(--font-family)",
                fontSize: "var(--text-sm)",
              }}
            >
              <Share2 className="size-4 text-muted-foreground" />
              <span className="text-foreground">Share</span>
            </button>
          </div>
        </div>

        {/* Date range */}
        <div
          className="bg-card border rounded-[var(--radius)] px-[var(--space-16)] py-[var(--space-8)] inline-flex items-center gap-[var(--space-8)]"
          style={{
            borderColor: "var(--border-default)",
            fontFamily: "var(--font-family)",
            fontSize: "var(--text-sm)",
          }}
        >
          <span className="text-foreground">Dec 01, 2025 - Feb 28, 2025</span>
          <ChevronDown className="size-4 text-muted-foreground" />
        </div>
      </div>

      {/* Filter tabs */}
      <div
        className="border-b px-[var(--space-32)] py-[var(--space-16)]"
        style={{ borderColor: "var(--border-default)" }}
      >
        <div className="flex gap-[var(--space-12)]">
          {["Brand", "Product", "Category"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-[var(--space-16)] py-[var(--space-8)] rounded-[var(--radius-full)] ${
                activeTab === tab ? "bg-accent" : "bg-card border"
              }`}
              style={{
                borderColor: activeTab === tab ? "transparent" : "var(--border-default)",
                fontFamily: "var(--font-family)",
                fontSize: "var(--text-sm)",
                fontWeight: "var(--font-weight-medium)",
                color: activeTab === tab ? "var(--accent-foreground)" : "var(--foreground)",
              }}
            >
              {tab}
            </button>
          ))}
          <button
            className="bg-card border px-[var(--space-16)] py-[var(--space-8)] rounded-[var(--radius-full)] text-foreground"
            style={{
              borderColor: "var(--border-default)",
              fontFamily: "var(--font-family)",
              fontSize: "var(--text-sm)",
              fontWeight: "var(--font-weight-medium)",
            }}
          >
            Clear All
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className="px-[var(--space-32)] py-[var(--space-24)]">
        {/* Stats cards */}
        <div className="grid grid-cols-5 gap-[var(--space-16)] mb-[var(--space-24)]">
          <div className="bg-card rounded-[var(--radius)] border p-[16px]" style={{ borderColor: "var(--border-default)" }}>
            <p
              className="text-muted-foreground mb-[var(--space-8)]"
              style={{
                fontSize: "var(--text-sm)",
                fontFamily: "var(--font-family)",
              }}
            >
              Top Earning Product
            </p>
            <div className="flex items-center gap-[var(--space-12)] mb-[var(--space-8)]">
              <img src={imgImage1} alt="" className="size-12 rounded-[var(--radius)]" />
              <p
                className="text-foreground"
                style={{
                  fontSize: "var(--text-lg)",
                  fontWeight: "var(--font-weight-semibold)",
                  fontFamily: "var(--font-family)",
                }}
              >
                Ultraboost 22
              </p>
            </div>
            <p
              className="text-muted-foreground"
              style={{
                fontSize: "var(--text-xs)",
                fontFamily: "var(--font-family)",
              }}
            >
              33,397 earned
            </p>
          </div>

          <div className="bg-card rounded-[var(--radius)] border p-[16px]" style={{ borderColor: "var(--border-default)" }}>
            <p
              className="text-muted-foreground mb-[var(--space-8)]"
              style={{
                fontSize: "var(--text-sm)",
                fontFamily: "var(--font-family)",
              }}
            >
              Top Category
            </p>
            <p
              className="text-foreground mb-[var(--space-8)]"
              style={{
                fontSize: "var(--text-lg)",
                fontWeight: "var(--font-weight-semibold)",
                fontFamily: "var(--font-family)",
              }}
            >
              Footwear
            </p>
            <p
              className="text-muted-foreground"
              style={{
                fontSize: "var(--text-xs)",
                fontFamily: "var(--font-family)",
              }}
            >
              59,440 earned
            </p>
          </div>

          <div className="bg-card rounded-[var(--radius)] border p-[16px]" style={{ borderColor: "var(--border-default)" }}>
            <p
              className="text-muted-foreground mb-[var(--space-8)]"
              style={{
                fontSize: "var(--text-sm)",
                fontFamily: "var(--font-family)",
              }}
            >
              Products Sold
            </p>
            <p
              className="text-foreground mb-[var(--space-4)]"
              style={{
                fontSize: "var(--text-2xl)",
                fontWeight: "var(--font-weight-semibold)",
                fontFamily: "var(--font-family)",
              }}
            >
              409
            </p>
            <p
              className="text-success"
              style={{
                fontSize: "var(--text-xs)",
                fontFamily: "var(--font-family)",
              }}
            >
              +2 vs prior period
            </p>
          </div>

          <div className="bg-card rounded-[var(--radius)] border p-[16px]" style={{ borderColor: "var(--border-default)" }}>
            <p
              className="text-muted-foreground mb-[var(--space-8)]"
              style={{
                fontSize: "var(--text-sm)",
                fontFamily: "var(--font-family)",
              }}
            >
              Earnings Per Item
            </p>
            <p
              className="text-foreground mb-[var(--space-4)]"
              style={{
                fontSize: "var(--text-2xl)",
                fontWeight: "var(--font-weight-semibold)",
                fontFamily: "var(--font-family)",
              }}
            >
              $6.40
            </p>
            <p
              className="text-success"
              style={{
                fontSize: "var(--text-xs)",
                fontFamily: "var(--font-family)",
              }}
            >
              +1 vs prior period
            </p>
          </div>

          <div className="bg-card rounded-[var(--radius)] border p-[16px]" style={{ borderColor: "var(--border-default)" }}>
            <p
              className="text-muted-foreground mb-[var(--space-8)]"
              style={{
                fontSize: "var(--text-sm)",
                fontFamily: "var(--font-family)",
              }}
            >
              Recommended Products To Promote
            </p>
            <p
              className="text-foreground mb-[var(--space-4)]"
              style={{
                fontSize: "var(--text-2xl)",
                fontWeight: "var(--font-weight-semibold)",
                fontFamily: "var(--font-family)",
              }}
            >
              46
            </p>
            <p
              className="text-success"
              style={{
                fontSize: "var(--text-xs)",
                fontFamily: "var(--font-family)",
              }}
            >
              Powered by impact AI
            </p>
          </div>
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-2 gap-[var(--space-16)] mb-[var(--space-24)]">
          {/* Trend over time */}
          <div className="bg-card rounded-[var(--radius)] border p-[var(--space-24)]" style={{ borderColor: "var(--border-default)" }}>
            <div className="flex items-center justify-between mb-[var(--space-16)]">
              <h4
                className="text-foreground"
                style={{
                  fontSize: "var(--text-base)",
                  fontWeight: "var(--font-weight-medium)",
                  fontFamily: "var(--font-family)",
                }}
              >
                Trend Over Time
              </h4>
              <button
                className="bg-card border rounded-[var(--radius)] px-[var(--space-12)] py-[var(--space-6)] flex items-center gap-[var(--space-8)]"
                style={{
                  borderColor: "var(--border-default)",
                  fontFamily: "var(--font-family)",
                  fontSize: "var(--text-sm)",
                }}
              >
                <span className="text-foreground">Products Sold</span>
                <ChevronDown className="size-3 text-muted-foreground" />
              </button>
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={trendData} margin={{ top: 10, right: 0, left: -20, bottom: 30 }}>
                <CartesianGrid strokeDasharray="0" stroke="var(--border-default)" vertical={false} />
                <XAxis
                  dataKey="date"
                  tick={{
                    fill: "var(--text-subdued)",
                    fontFamily: "var(--font-family)",
                    fontSize: 11,
                  }}
                  axisLine={false}
                  tickLine={false}
                  interval="preserveStartEnd"
                />
                <YAxis
                  tick={{
                    fill: "var(--text-subdued)",
                    fontFamily: "var(--font-family)",
                    fontSize: 11,
                  }}
                  axisLine={false}
                  tickLine={false}
                  domain={[0, 20]}
                  tickCount={3}
                  width={40}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    borderColor: "var(--border-default)",
                    borderRadius: "var(--radius)",
                    fontFamily: "var(--font-family)",
                    fontSize: "var(--text-sm)",
                  }}
                  labelStyle={{ color: "var(--text-foreground)" }}
                  itemStyle={{ color: "var(--primary)" }}
                />
                <Area
                  key="area-value"
                  type="monotone"
                  dataKey="value"
                  stroke="#1D66DE"
                  fill="#1D66DE"
                  fillOpacity={1}
                  strokeWidth={0}
                />
              </AreaChart>
            </ResponsiveContainer>
            {/* Legend */}
            <div className="flex items-center justify-center gap-[var(--space-4)] mt-[var(--space-8)]">
              <div 
                className="size-[6px] rounded-full" 
                style={{ backgroundColor: "#1D66DE" }}
              />
              <span 
                className="text-foreground"
                style={{
                  fontFamily: "var(--font-family)",
                  fontSize: 12,
                }}
              >
                Products Sold
              </span>
            </div>
          </div>

          {/* Earnings by category */}
          <div className="bg-card rounded-[var(--radius)] border p-[var(--space-24)]" style={{ borderColor: "var(--border-default)" }}>
            <h4
              className="text-foreground mb-[var(--space-16)]"
              style={{
                fontSize: "var(--text-base)",
                fontWeight: "var(--font-weight-medium)",
                fontFamily: "var(--font-family)",
              }}
            >
              Earnings By Category
            </h4>
            <div className="flex items-center gap-[var(--space-24)]">
              <ResponsiveContainer width="40%" height={180}>
                <PieChart>
                  <Pie
                    key="pie-earnings"
                    data={categoryData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="flex-1">
                {categoryData.map((category) => (
                  <div key={category.name} className="flex items-center justify-between py-[var(--space-8)]">
                    <div className="flex items-center gap-[var(--space-8)]">
                      <div
                        className="size-3 rounded-[var(--radius-sm)]"
                        style={{ backgroundColor: category.color }}
                      />
                      <span
                        className="text-foreground"
                        style={{
                          fontSize: "var(--text-sm)",
                          fontFamily: "var(--font-family)",
                        }}
                      >
                        {category.name}
                      </span>
                    </div>
                    <span
                      className="text-foreground"
                      style={{
                        fontSize: "var(--text-sm)",
                        fontWeight: "var(--font-weight-medium)",
                        fontFamily: "var(--font-family)",
                      }}
                    >
                      ${category.value.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* All products table */}
        <div className="bg-card rounded-[var(--radius)] border mb-[var(--space-24)]" style={{ borderColor: "var(--border-default)" }}>
          <div className="p-[var(--space-24)] border-b" style={{ borderColor: "var(--border-default)" }}>
            <h4
              className="text-foreground"
              style={{
                fontSize: "var(--text-base)",
                fontWeight: "var(--font-weight-medium)",
                fontFamily: "var(--font-family)",
              }}
            >
              All Products You Promoted
            </h4>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr
                  className="border-b"
                  style={{
                    borderColor: "var(--border-default)",
                    background: "var(--muted)",
                  }}
                >
                  <th
                    className="px-[var(--space-24)] py-[var(--space-16)] text-left"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontWeight: "var(--font-weight-semibold)",
                      fontFamily: "var(--font-family)",
                      color: "var(--foreground)",
                    }}
                  >
                    Products
                  </th>
                  <th
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontWeight: "var(--font-weight-semibold)",
                      fontFamily: "var(--font-family)",
                      color: "var(--foreground)",
                    }}
                  >
                    Posts
                  </th>
                  <th
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontWeight: "var(--font-weight-semibold)",
                      fontFamily: "var(--font-family)",
                      color: "var(--foreground)",
                    }}
                  >
                    Products Sold
                  </th>
                  <th
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontWeight: "var(--font-weight-semibold)",
                      fontFamily: "var(--font-family)",
                      color: "var(--foreground)",
                    }}
                  >
                    Sale Amount
                  </th>
                  <th
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontWeight: "var(--font-weight-semibold)",
                      fontFamily: "var(--font-family)",
                      color: "var(--foreground)",
                    }}
                  >
                    Action Earnings
                  </th>
                  <th
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontWeight: "var(--font-weight-semibold)",
                      fontFamily: "var(--font-family)",
                      color: "var(--foreground)",
                    }}
                  >
                    Earnings Per Item
                  </th>
                  <th
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontWeight: "var(--font-weight-semibold)",
                      fontFamily: "var(--font-family)",
                      color: "var(--foreground)",
                    }}
                  >
                    Total Earnings
                  </th>
                  <th
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontWeight: "var(--font-weight-semibold)",
                      fontFamily: "var(--font-family)",
                      color: "var(--foreground)",
                    }}
                  >
                    Growth
                  </th>
                </tr>
              </thead>
              <tbody>
                {productsData.map((product, index) => (
                  <tr
                    key={product.id}
                    className="border-b hover:bg-muted/50 cursor-pointer"
                    style={{ borderColor: "var(--border-default)" }}
                    onClick={() => openProductProfile({ name: product.name })}
                  >
                    <td className="px-[var(--space-24)] py-[var(--space-16)]">
                      <div className="flex items-center gap-[var(--space-12)]">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="size-10 rounded-[var(--radius)]"
                        />
                        <div>
                          <p
                            className="text-primary"
                            style={{
                              fontSize: "var(--text-sm)",
                              fontWeight: "var(--font-weight-medium)",
                              fontFamily: "var(--font-family)",
                            }}
                          >
                            {product.name}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td
                      className="px-[var(--space-24)] py-[var(--space-16)] text-right text-primary"
                      style={{
                        fontSize: "var(--text-sm)",
                        fontFamily: "var(--font-family)",
                      }}
                    >
                      {product.posts}
                    </td>
                    <td
                      className="px-[var(--space-24)] py-[var(--space-16)] text-right text-foreground"
                      style={{
                        fontSize: "var(--text-sm)",
                        fontFamily: "var(--font-family)",
                      }}
                    >
                      {product.productsSold}
                    </td>
                    <td
                      className="px-[var(--space-24)] py-[var(--space-16)] text-right text-foreground"
                      style={{
                        fontSize: "var(--text-sm)",
                        fontFamily: "var(--font-family)",
                      }}
                    >
                      {product.saleAmount}
                    </td>
                    <td
                      className="px-[var(--space-24)] py-[var(--space-16)] text-right text-foreground"
                      style={{
                        fontSize: "var(--text-sm)",
                        fontFamily: "var(--font-family)",
                      }}
                    >
                      {product.actionEarnings}
                    </td>
                    <td
                      className="px-[var(--space-24)] py-[var(--space-16)] text-right text-foreground"
                      style={{
                        fontSize: "var(--text-sm)",
                        fontFamily: "var(--font-family)",
                      }}
                    >
                      {product.earningsPerItem}
                    </td>
                    <td
                      className="px-[var(--space-24)] py-[var(--space-16)] text-right text-foreground"
                      style={{
                        fontSize: "var(--text-sm)",
                        fontFamily: "var(--font-family)",
                      }}
                    >
                      {product.totalEarnings}
                    </td>
                    <td className="px-[var(--space-24)] py-[var(--space-16)] text-right">
                      <span
                        className="text-success"
                        style={{
                          fontSize: "var(--text-sm)",
                          fontWeight: "var(--font-weight-medium)",
                          fontFamily: "var(--font-family)",
                        }}
                      >
                        {product.growth}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div
            className="px-[var(--space-24)] py-[var(--space-16)] border-t flex items-center justify-between"
            style={{ borderColor: "var(--border-default)" }}
          >
            <p
              className="text-muted-foreground"
              style={{
                fontSize: "var(--text-sm)",
                fontFamily: "var(--font-family)",
              }}
            >
              Displaying 1 - 10 of 57
            </p>
            <div className="flex items-center gap-[var(--space-12)]">
              <button
                className="p-[var(--space-8)] rounded-[var(--radius-full)] border"
                style={{ borderColor: "var(--border-default)" }}
              >
                <ChevronLeft className="size-4 text-foreground" />
              </button>
              <span
                className="text-foreground"
                style={{
                  fontSize: "var(--text-sm)",
                  fontFamily: "var(--font-family)",
                }}
              >
                Page 1
              </span>
              <button
                className="p-[var(--space-8)] rounded-[var(--radius-full)] border"
                style={{ borderColor: "var(--border-default)" }}
              >
                <ChevronRight className="size-4 text-foreground" />
              </button>
            </div>
          </div>
        </div>

        {/* Top performing product post engagements */}
        <div className="bg-card rounded-[var(--radius)] border mb-[var(--space-24)]" style={{ borderColor: "var(--border-default)" }}>
          <div className="p-[var(--space-24)] border-b" style={{ borderColor: "var(--border-default)" }}>
            <h4
              className="text-foreground"
              style={{
                fontSize: "var(--text-base)",
                fontWeight: "var(--font-weight-medium)",
                fontFamily: "var(--font-family)",
              }}
            >
              Top Performing Product Post Engagements
            </h4>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr
                  className="border-b"
                  style={{
                    borderColor: "var(--border-default)",
                    background: "var(--muted)",
                  }}
                >
                  <th
                    className="px-[var(--space-24)] py-[var(--space-16)] text-left"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontWeight: "var(--font-weight-semibold)",
                      fontFamily: "var(--font-family)",
                      color: "var(--foreground)",
                    }}
                  >
                    Posts
                  </th>
                  <th
                    className="px-[var(--space-24)] py-[var(--space-16)] text-left"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontWeight: "var(--font-weight-semibold)",
                      fontFamily: "var(--font-family)",
                      color: "var(--foreground)",
                    }}
                  >
                    Product
                  </th>
                  <th
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontWeight: "var(--font-weight-semibold)",
                      fontFamily: "var(--font-family)",
                      color: "var(--foreground)",
                    }}
                  >
                    Views
                  </th>
                  <th
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontWeight: "var(--font-weight-semibold)",
                      fontFamily: "var(--font-family)",
                      color: "var(--foreground)",
                    }}
                  >
                    Likes
                  </th>
                  <th
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontWeight: "var(--font-weight-semibold)",
                      fontFamily: "var(--font-family)",
                      color: "var(--foreground)",
                    }}
                  >
                    Comments
                  </th>
                  <th
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontWeight: "var(--font-weight-semibold)",
                      fontFamily: "var(--font-family)",
                      color: "var(--foreground)",
                    }}
                  >
                    Reach
                  </th>
                  <th
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontWeight: "var(--font-weight-semibold)",
                      fontFamily: "var(--font-family)",
                      color: "var(--foreground)",
                    }}
                  >
                    Clicks
                  </th>
                  <th
                    className="px-[var(--space-24)] py-[var(--space-16)] text-right"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontWeight: "var(--font-weight-semibold)",
                      fontFamily: "var(--font-family)",
                      color: "var(--foreground)",
                    }}
                  >
                    Engagements
                  </th>
                </tr>
              </thead>
              <tbody>
                {postEngagements.map((post) => (
                  <tr
                    key={post.id}
                    className="border-b hover:bg-muted/50"
                    style={{ borderColor: "var(--border-default)" }}
                  >
                    <td className="px-[var(--space-24)] py-[var(--space-16)]">
                      <div className="flex items-center gap-[var(--space-12)]">
                        <img
                          src={post.post}
                          alt={post.title}
                          className="size-10 rounded-[var(--radius)]"
                        />
                        <p
                          className="text-primary max-w-[200px] truncate"
                          style={{
                            fontSize: "var(--text-sm)",
                            fontWeight: "var(--font-weight-medium)",
                            fontFamily: "var(--font-family)",
                          }}
                        >
                          {post.title}
                        </p>
                      </div>
                    </td>
                    <td className="px-[var(--space-24)] py-[var(--space-16)]">
                      <div className="flex items-center gap-[var(--space-12)]">
                        <img
                          src={post.productImage}
                          alt={post.product}
                          className="size-8 rounded-[var(--radius)]"
                        />
                        <p
                          className="text-primary"
                          style={{
                            fontSize: "var(--text-sm)",
                            fontFamily: "var(--font-family)",
                          }}
                        >
                          {post.product}
                        </p>
                      </div>
                    </td>
                    <td
                      className="px-[var(--space-24)] py-[var(--space-16)] text-right text-foreground"
                      style={{
                        fontSize: "var(--text-sm)",
                        fontFamily: "var(--font-family)",
                      }}
                    >
                      {post.views}
                    </td>
                    <td
                      className="px-[var(--space-24)] py-[var(--space-16)] text-right text-foreground"
                      style={{
                        fontSize: "var(--text-sm)",
                        fontFamily: "var(--font-family)",
                      }}
                    >
                      {post.likes}
                    </td>
                    <td
                      className="px-[var(--space-24)] py-[var(--space-16)] text-right text-foreground"
                      style={{
                        fontSize: "var(--text-sm)",
                        fontFamily: "var(--font-family)",
                      }}
                    >
                      {post.comments}
                    </td>
                    <td
                      className="px-[var(--space-24)] py-[var(--space-16)] text-right text-foreground"
                      style={{
                        fontSize: "var(--text-sm)",
                        fontFamily: "var(--font-family)",
                      }}
                    >
                      {post.reach}
                    </td>
                    <td
                      className="px-[var(--space-24)] py-[var(--space-16)] text-right text-foreground"
                      style={{
                        fontSize: "var(--text-sm)",
                        fontFamily: "var(--font-family)",
                      }}
                    >
                      {post.clicks}
                    </td>
                    <td
                      className="px-[var(--space-24)] py-[var(--space-16)] text-right text-foreground"
                      style={{
                        fontSize: "var(--text-sm)",
                        fontFamily: "var(--font-family)",
                      }}
                    >
                      {post.engagements}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div
            className="px-[var(--space-24)] py-[var(--space-16)] border-t flex items-center justify-between"
            style={{ borderColor: "var(--border-default)" }}
          >
            <p
              className="text-muted-foreground"
              style={{
                fontSize: "var(--text-sm)",
                fontFamily: "var(--font-family)",
              }}
            >
              Displaying 1 - 10 of 57
            </p>
            <div className="flex items-center gap-[var(--space-12)]">
              <button
                className="p-[var(--space-8)] rounded-[var(--radius-full)] border"
                style={{ borderColor: "var(--border-default)" }}
              >
                <ChevronLeft className="size-4 text-foreground" />
              </button>
              <span
                className="text-foreground"
                style={{
                  fontSize: "var(--text-sm)",
                  fontFamily: "var(--font-family)",
                }}
              >
                Page 1
              </span>
              <button
                className="p-[var(--space-8)] rounded-[var(--radius-full)] border"
                style={{ borderColor: "var(--border-default)" }}
              >
                <ChevronRight className="size-4 text-foreground" />
              </button>
            </div>
          </div>
        </div>

        {/* Products to promote */}
        <div className="bg-card rounded-[var(--radius)] border" style={{ borderColor: "var(--border-default)" }}>
          <div className="p-[var(--space-24)] border-b" style={{ borderColor: "var(--border-default)" }}>
            <h4
              className="text-foreground"
              style={{
                fontSize: "var(--text-base)",
                fontWeight: "var(--font-weight-medium)",
                fontFamily: "var(--font-family)",
              }}
            >
              Products to promote
            </h4>
          </div>
          <div className="p-[var(--space-24)]">
            <div className="flex gap-[var(--space-16)] overflow-x-auto">
              {productsToPromote.map((product) => (
                <div
                  key={product.id}
                  className="flex-shrink-0 w-[180px] cursor-pointer hover:opacity-80"
                  onClick={() => openProductProfile({ name: product.name })}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-[180px] object-cover rounded-[var(--radius)] mb-[var(--space-8)]"
                  />
                  <p
                    className="text-foreground mb-[var(--space-4)] truncate"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontWeight: "var(--font-weight-medium)",
                      fontFamily: "var(--font-family)",
                    }}
                  >
                    {product.name}
                  </p>
                  <p
                    className="text-muted-foreground mb-[var(--space-4)]"
                    style={{
                      fontSize: "var(--text-xs)",
                      fontFamily: "var(--font-family)",
                    }}
                  >
                    Sale Amount
                  </p>
                  <p
                    className="text-foreground mb-[var(--space-4)]"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontWeight: "var(--font-weight-semibold)",
                      fontFamily: "var(--font-family)",
                    }}
                  >
                    {product.saleAmount}
                  </p>
                  <p
                    className="text-muted-foreground mb-[var(--space-4)]"
                    style={{
                      fontSize: "var(--text-xs)",
                      fontFamily: "var(--font-family)",
                    }}
                  >
                    Projected Earnings
                  </p>
                  <p
                    className="text-foreground"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontWeight: "var(--font-weight-semibold)",
                      fontFamily: "var(--font-family)",
                    }}
                  >
                    {product.earnings}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}