import { useState, useRef } from "react";
import { ChevronLeft, ChevronRight, Share2 } from "lucide-react";
import { useBrandProfile } from "../BrandProfileContext";
import { useProductProfile } from "../ProductProfileContext";
import imgBrandAdidas from "figma:asset/7582cfd7dca9a384cd94bd5dbf01449baba1c8d7.png";
import imgPartnerProfile from "figma:asset/8ca00dc8689e2d8ba0012c18cddde6d5c4446331.png";
import imgScreenShot20220404At3101 from "figma:asset/ba00cd4daaaf72162991719bf3ab065eebb0d5ca.png";
import imgPartnerProfile1 from "figma:asset/6c4f6c71a0f527b83447b8fa0dd063996109ba38.png";
import imgImage2 from "figma:asset/d0cda803bc1739a5c652fddaacbdaacfae8595c6.png";
import imgImage8 from "figma:asset/24f7102992c962b378ddba5788cf48dfb23f2b81.png";
import imgImage9 from "figma:asset/b5f51e4b31e1f4a97a86e0e9a303dd72134f8241.png";
import imgImage10 from "figma:asset/3e5a01c71ff68d27744402b88cc104e273ca9e1f.png";
import imgImage11 from "figma:asset/aeb60236d65ce040e5051d9010b8ae615cb9a139.png";
import imgImage22 from "figma:asset/de43e7fd1f9047dcea3ab9691884b52684a95bc1.png";
import imgImage34 from "figma:asset/ef8b615fcc2d953ac30eb3b173c9bc6fe8e2e89f.png";

/* ──── Mock data ──── */

const snapshotStats = [
  { label: "Your Total Action Earnings", value: "$202" },
  { label: "Your Clicks", value: "1,109" },
  { label: "Your Conversions", value: "23" },
  { label: "Total Generated Sales", value: "$2,897" },
];

const earningsCards = [
  {
    title: "Your Top Earning Brand",
    name: "adidas",
    image: imgBrandAdidas,
    stats: { earnings: "$10", clicks: "102", actions: "7" },
    isBrand: true,
  },
  {
    title: "Your Top Earning Campaign",
    name: "That Campaign",
    image: imgPartnerProfile,
    stats: { earnings: "$10", clicks: "102", actions: "7" },
    isBrand: false,
  },
  {
    title: "Your Top Earning Product",
    name: "Ultraboost 22",
    image: imgScreenShot20220404At3101,
    stats: { earnings: "$11", clicks: "102", actions: "6" },
    isBrand: false,
    isProduct: true,
  },
  {
    title: "Your Top Earning Post",
    name: "@christseechun",
    image: imgPartnerProfile1,
    stats: { earnings: "$11", clicks: "102", actions: "6" },
    isBrand: false,
  },
];

const trendingProducts = [
  { name: "Ultraboost 22", type: "Instagram Reel", platformEarnings: "$20", clicks: "1,302", image: imgImage2 },
  { name: "Nike Jordan", type: "Youtube Video", platformEarnings: "$19", clicks: "1,302", image: imgImage8 },
  { name: "Levi's 501", type: "Pinterest", platformEarnings: "$18", clicks: "1,302", image: imgImage22 },
  { name: "Nike Jordan", type: "Facebook Post", platformEarnings: "$17", clicks: "1,302", image: imgImage8 },
  { name: "Nike Dunk Low", type: "Instagram Post", platformEarnings: "$16", clicks: "1,302", image: imgImage9 },
  { name: "Puma RS-X", type: "Instagram Story", platformEarnings: "$15", clicks: "1,302", image: imgImage34 },
  { name: "Nike", type: "TikTok Story", platformEarnings: "$14", clicks: "1,302", image: imgImage8 },
];

const tableProducts = [
  { product: "Ultraboost 22", program: "Adidas (102937)", eventType: "Online Sale", commission: "7%", clicks: "510", actionEarnings: "$50", platformEarnings: "$5,510", image: imgImage2 },
  { product: "Airmax 90", program: "Nike (102938)", eventType: "Subscription", commission: "4%", clicks: "515", actionEarnings: "$20", platformEarnings: "$5,510", image: imgImage8 },
  { product: "RS- X Sneakers", program: "Puma (102939)", eventType: "Signup", commission: "5%", clicks: "520", actionEarnings: "$10", platformEarnings: "$5,510", image: imgImage9 },
  { product: "Lending - Dash Quality Start", program: "SoFi (294759)", eventType: "Online Lead", commission: "3%", clicks: "525", actionEarnings: "$3", platformEarnings: "$5,510", image: imgImage10 },
  { product: "Amex Consumer Cards", program: "Amex (102940)", eventType: "Online Sale", commission: "$100", clicks: "530", actionEarnings: "$100", platformEarnings: "$5,510", image: imgImage11 },
];

/* ──── Sub-components ──── */

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div
      className="flex-1 rounded-[var(--radius)] border p-[var(--space-16)] flex flex-col gap-[var(--space-16)]"
      style={{
        borderColor: "var(--border-default)",
        background: "var(--card)",
      }}
    >
      <p
        className="text-center"
        style={{
          fontFamily: "var(--font-family)",
          fontSize: "var(--text-sm)",
          fontWeight: "var(--font-weight-normal)",
          color: "var(--foreground)",
        }}
      >
        {label}
      </p>
      <p
        className="text-center"
        style={{
          fontFamily: "var(--font-family)",
          fontSize: "26px",
          lineHeight: "33px",
          fontWeight: "var(--font-weight-semibold)",
          color: "var(--foreground)",
        }}
      >
        {value}
      </p>
    </div>
  );
}

function EarningsCard({ card }: { card: typeof earningsCards[0] }) {
  const { openBrandProfile } = useBrandProfile();
  const { openProductProfile } = useProductProfile();

  return (
    <div
      className="rounded-[var(--radius)] border px-[var(--space-24)] py-[var(--space-16)] flex-1 min-w-0"
      style={{
        borderColor: "var(--border-default)",
        background: "var(--card)",
      }}
    >
      <p
        className="mb-[10px]"
        style={{
          fontFamily: "var(--font-family)",
          fontSize: "var(--text-sm)",
          fontWeight: "var(--font-weight-normal)",
          color: "var(--foreground)",
        }}
      >
        {card.title}
      </p>
      <div className="flex flex-col gap-[10px]">
        <div
          className="relative rounded-[var(--radius)] shrink-0 border overflow-hidden"
          style={{
            borderColor: "var(--border-default)",
            background: card.isBrand ? "var(--card)" : "var(--muted)",
            width: "198px",
            height: "198px",
          }}
        >
          <img
            alt={card.name}
            className={`absolute inset-0 size-full ${card.isBrand ? "object-contain" : "object-cover"}`}
            src={card.image}
          />
        </div>
        <div className="flex flex-col gap-[4px]">
          <p
            className={`truncate leading-[18px]${card.isBrand || card.isProduct ? " cursor-pointer hover:opacity-70 transition-opacity" : ""}`}
            style={{
              fontFamily: "var(--font-family)",
              fontSize: "var(--text-base)",
              fontWeight: "var(--font-weight-normal)",
              color: "var(--foreground)",
            }}
            onClick={() => {
              if (card.isBrand) openBrandProfile({ name: card.name });
              if (card.isProduct) openProductProfile({ name: card.name });
            }}
          >
            {card.name}
          </p>
          {Object.entries(card.stats).map(([key, val]) => (
            <div key={key} className="flex items-center justify-between gap-[4px]">
              <span
                style={{
                  fontFamily: "var(--font-family)",
                  fontSize: "var(--text-xs)",
                  color: "var(--foreground)",
                }}
              >
                {key === "earnings" ? "Earnings" : key === "clicks" ? "Clicks" : "Actions"}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-family)",
                  fontSize: "var(--text-xs)",
                  fontWeight: "var(--font-weight-semibold)",
                  color: "var(--foreground)",
                }}
              >
                {val}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TrendingProductCard({ item }: { item: typeof trendingProducts[0] }) {
  const { openProductProfile } = useProductProfile();
  return (
    <div className="flex flex-col gap-[10px] shrink-0 px-[var(--space-16)]">
      <div className="flex gap-[10px] items-start">
        <div
          className="relative rounded-[var(--radius)] shrink-0 border overflow-hidden size-[60px]"
          style={{
            borderColor: "var(--border-default)",
            background: "var(--muted)",
          }}
        >
          <img
            alt={item.name}
            className="absolute inset-0 size-full object-cover"
            src={item.image}
          />
        </div>
        <div className="flex flex-col items-start justify-center pt-[8px]">
          <p
            className="leading-[18px] cursor-pointer hover:opacity-70 transition-opacity"
            style={{
              fontFamily: "var(--font-family)",
              fontSize: "var(--text-sm)",
              fontWeight: "var(--font-weight-semibold)",
              color: "var(--foreground)",
            }}
            onClick={() => openProductProfile({ name: item.name })}
          >
            {item.name}
          </p>
          <p
            style={{
              fontFamily: "var(--font-family)",
              fontSize: "var(--text-xs)",
              color: "var(--text-subdued)",
            }}
          >
            {item.type}
          </p>
        </div>
      </div>
      <div className="flex items-center justify-between gap-[var(--space-16)]">
        <div className="flex flex-col gap-[4px]">
          <span
            style={{
              fontFamily: "var(--font-family)",
              fontSize: "11px",
              color: "var(--text-subdued)",
            }}
          >
            Platform Earnings
          </span>
          <span
            style={{
              fontFamily: "var(--font-family)",
              fontSize: "var(--text-sm)",
              fontWeight: "var(--font-weight-semibold)",
              color: "var(--foreground)",
            }}
          >
            {item.platformEarnings}
          </span>
        </div>
        <div className="flex flex-col gap-[4px]">
          <span
            style={{
              fontFamily: "var(--font-family)",
              fontSize: "11px",
              color: "var(--text-subdued)",
            }}
          >
            Clicks
          </span>
          <span
            style={{
              fontFamily: "var(--font-family)",
              fontSize: "var(--text-sm)",
              fontWeight: "var(--font-weight-semibold)",
              color: "var(--foreground)",
            }}
          >
            {item.clicks}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ──── Main page ──── */

export function WeeklyReportPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { openProductProfile } = useProductProfile();

  const scrollLeft = () => {
    scrollRef.current?.scrollBy({ left: -200, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current?.scrollBy({ left: 200, behavior: "smooth" });
  };

  return (
    <div
      className="min-h-screen p-[var(--space-32)]"
      style={{ background: "var(--background)" }}
    >
      <div className="flex flex-col gap-[var(--space-32)]">
        {/* ── Header ── */}
        <div className="flex items-start justify-between w-full">
          <div>
            <h1
              className="mb-[var(--space-4)]"
              style={{
                fontFamily: "var(--font-family)",
                fontSize: "var(--text-2xl)",
                fontWeight: "var(--font-weight-semibold)",
                color: "var(--foreground)",
              }}
            >
              Weekly Engagement Review
            </h1>
            <p
              style={{
                fontFamily: "var(--font-family)",
                fontSize: "var(--text-sm)",
                color: "var(--text-subdued)",
              }}
            >
              See your weekly earnings, top performers, and opportunities to grow.
            </p>
          </div>
          <div className="flex gap-[var(--space-12)] items-center">
            <button
              className="rounded-[var(--radius)] border px-[var(--space-16)] py-[var(--space-8)] flex items-center gap-[var(--space-8)] hover:bg-muted/50 transition-colors"
              style={{
                borderColor: "var(--border-default)",
                background: "var(--card)",
                fontFamily: "var(--font-family)",
                fontSize: "var(--text-sm)",
              }}
            >
              <span style={{ color: "var(--foreground)" }}>USD</span>
              <svg className="size-[10px]" fill="none" viewBox="0 0 10 10">
                <path
                  d="M2.5 3.75L5 6.25L7.5 3.75"
                  stroke="var(--foreground)"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                />
              </svg>
            </button>
            <button
              className="rounded-[var(--radius)] border px-[var(--space-16)] py-[var(--space-8)] flex items-center gap-[var(--space-8)] hover:bg-muted/50 transition-colors"
              style={{
                borderColor: "var(--border-default)",
                background: "var(--card)",
                fontFamily: "var(--font-family)",
                fontSize: "var(--text-sm)",
              }}
            >
              <Share2 className="size-4" style={{ color: "var(--text-subdued)" }} />
              <span style={{ color: "var(--foreground)" }}>Share</span>
            </button>
          </div>
        </div>

        {/* ── Performance Snapshot ── */}
        <div className="flex flex-col gap-[var(--space-16)]">
          <h2
            style={{
              fontFamily: "var(--font-family)",
              fontSize: "var(--text-base)",
              fontWeight: "var(--font-weight-semibold)",
              color: "var(--foreground)",
            }}
          >
            Your Performance Snapshot This Week
          </h2>
          <div className="grid grid-cols-4 gap-[var(--space-16)]">
            {snapshotStats.map((stat) => (
              <StatCard key={stat.label} label={stat.label} value={stat.value} />
            ))}
          </div>
        </div>

        {/* ── What drove your earnings ── */}
        <div className="flex flex-col gap-[var(--space-16)]">
          <h2
            style={{
              fontFamily: "var(--font-family)",
              fontSize: "var(--text-base)",
              fontWeight: "var(--font-weight-semibold)",
              color: "var(--foreground)",
            }}
          >
            What drove your earnings this week
          </h2>
          <div className="grid grid-cols-4 gap-[var(--space-16)]">
            {earningsCards.map((card) => (
              <EarningsCard key={card.title} card={card} />
            ))}
          </div>
        </div>

        {/* ── Trending for Creators ── */}
        <div className="flex flex-col gap-[var(--space-16)]">
          <h2
            style={{
              fontFamily: "var(--font-family)",
              fontSize: "var(--text-base)",
              fontWeight: "var(--font-weight-semibold)",
              color: "var(--foreground)",
            }}
          >
            What&apos;s Trending for Creators On The Platform
          </h2>
          <div
            className="rounded-[var(--radius)] border p-[var(--space-24)]"
            style={{
              borderColor: "var(--border-default)",
              background: "var(--card)",
            }}
          >
            <p
              className="mb-[var(--space-16)]"
              style={{
                fontFamily: "var(--font-family)",
                fontSize: "var(--text-sm)",
                fontWeight: "var(--font-weight-semibold)",
                color: "var(--foreground)",
              }}
            >
              Top Performing Products By Post Type
            </p>
            <div className="flex items-center gap-[var(--space-12)]">
              <button
                onClick={scrollLeft}
                className="rounded-full flex items-center justify-center shrink-0 size-[40px] hover:bg-muted/80 transition-colors"
                style={{ background: "var(--muted)" }}
              >
                <ChevronLeft className="size-[16px]" style={{ color: "var(--foreground)" }} />
              </button>
              <div ref={scrollRef} className="flex-1 overflow-x-auto flex gap-[var(--space-16)] scrollbar-hide">
                {trendingProducts.map((item, i) => (
                  <TrendingProductCard key={`${item.name}-${i}`} item={item} />
                ))}
              </div>
              <button
                onClick={scrollRight}
                className="rounded-full flex items-center justify-center shrink-0 size-[40px] hover:bg-muted/80 transition-colors"
                style={{ background: "var(--muted)" }}
              >
                <ChevronRight className="size-[16px]" style={{ color: "var(--foreground)" }} />
              </button>
            </div>
          </div>
        </div>

        {/* ── Products you could be promoting ── */}
        <div className="flex flex-col gap-[var(--space-16)]">
          <h2
            style={{
              fontFamily: "var(--font-family)",
              fontSize: "var(--text-base)",
              fontWeight: "var(--font-weight-semibold)",
              color: "var(--foreground)",
            }}
          >
            Products you could be promoting
          </h2>
          <div
            className="rounded-[var(--radius)] border overflow-hidden"
            style={{
              borderColor: "var(--border-default)",
              background: "var(--card)",
            }}
          >
            {/* Table header area */}
            <div className="px-[var(--space-24)] py-[var(--space-16)] border-b" style={{ borderColor: "var(--border-default)" }}>
              <p
                style={{
                  fontFamily: "var(--font-family)",
                  fontSize: "var(--text-sm)",
                  fontWeight: "var(--font-weight-semibold)",
                  color: "var(--foreground)",
                }}
              >
                Top Products From Your Programs
              </p>
            </div>

            {/* Data table */}
            <div className="w-full overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr style={{ background: "var(--muted)" }}>
                    <th className="w-[56px] border-b px-[var(--space-24)] py-[var(--space-16)]" style={{ borderColor: "var(--border-default)" }} />
                    <th
                      className="text-left border-b px-[var(--space-24)] py-[var(--space-16)] min-w-[160px]"
                      style={{ borderColor: "var(--border-default)" }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--font-family)",
                          fontSize: "var(--text-xs)",
                          fontWeight: "var(--font-weight-semibold)",
                          color: "var(--foreground)",
                        }}
                      >
                        Top Product
                      </span>
                    </th>
                    <th
                      className="text-left border-b px-[var(--space-24)] py-[var(--space-16)] min-w-[180px]"
                      style={{ borderColor: "var(--border-default)" }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--font-family)",
                          fontSize: "var(--text-xs)",
                          fontWeight: "var(--font-weight-semibold)",
                          color: "var(--foreground)",
                        }}
                      >
                        Programs You&apos;re Joined To
                      </span>
                    </th>
                    <th
                      className="text-left border-b px-[var(--space-24)] py-[var(--space-16)] min-w-[120px]"
                      style={{ borderColor: "var(--border-default)" }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--font-family)",
                          fontSize: "var(--text-xs)",
                          fontWeight: "var(--font-weight-semibold)",
                          color: "var(--foreground)",
                        }}
                      >
                        Event Type
                      </span>
                    </th>
                    <th
                      className="text-right border-b px-[var(--space-24)] py-[var(--space-16)] min-w-[140px]"
                      style={{ borderColor: "var(--border-default)" }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--font-family)",
                          fontSize: "var(--text-xs)",
                          fontWeight: "var(--font-weight-semibold)",
                          color: "var(--foreground)",
                        }}
                      >
                        Average Commission
                      </span>
                    </th>
                    <th
                      className="text-right border-b px-[var(--space-24)] py-[var(--space-16)] min-w-[100px]"
                      style={{ borderColor: "var(--border-default)" }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--font-family)",
                          fontSize: "var(--text-xs)",
                          fontWeight: "var(--font-weight-semibold)",
                          color: "var(--foreground)",
                        }}
                      >
                        Your Clicks
                      </span>
                    </th>
                    <th
                      className="text-right border-b px-[var(--space-24)] py-[var(--space-16)] min-w-[140px]"
                      style={{ borderColor: "var(--border-default)" }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--font-family)",
                          fontSize: "var(--text-xs)",
                          fontWeight: "var(--font-weight-semibold)",
                          color: "var(--foreground)",
                        }}
                      >
                        Your Action Earnings
                      </span>
                    </th>
                    <th
                      className="text-right border-b px-[var(--space-24)] py-[var(--space-16)] min-w-[140px]"
                      style={{ borderColor: "var(--border-default)" }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--font-family)",
                          fontSize: "var(--text-xs)",
                          fontWeight: "var(--font-weight-semibold)",
                          color: "var(--foreground)",
                        }}
                      >
                        Platform Earnings
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {/* Totals row */}
                  <tr style={{ background: "var(--muted)" }}>
                    <td className="border-b px-[var(--space-24)] py-[var(--space-16)]" style={{ borderColor: "var(--border-default)" }} />
                    <td className="border-b px-[var(--space-24)] py-[var(--space-16)]" style={{ borderColor: "var(--border-default)" }} />
                    <td className="border-b px-[var(--space-24)] py-[var(--space-16)]" style={{ borderColor: "var(--border-default)" }} />
                    <td className="border-b px-[var(--space-24)] py-[var(--space-16)]" style={{ borderColor: "var(--border-default)" }} />
                    <td className="border-b px-[var(--space-24)] py-[var(--space-16)]" style={{ borderColor: "var(--border-default)" }} />
                    <td className="text-right border-b px-[var(--space-24)] py-[var(--space-16)]" style={{ borderColor: "var(--border-default)" }}>
                      <span
                        style={{
                          fontFamily: "var(--font-family)",
                          fontSize: "var(--text-xs)",
                          fontWeight: "var(--font-weight-semibold)",
                          color: "var(--foreground)",
                        }}
                      >
                        14,935
                      </span>
                    </td>
                    <td className="text-right border-b px-[var(--space-24)] py-[var(--space-16)]" style={{ borderColor: "var(--border-default)" }}>
                      <span
                        style={{
                          fontFamily: "var(--font-family)",
                          fontSize: "var(--text-xs)",
                          fontWeight: "var(--font-weight-semibold)",
                          color: "var(--foreground)",
                        }}
                      >
                        $235
                      </span>
                    </td>
                    <td className="text-right border-b px-[var(--space-24)] py-[var(--space-16)]" style={{ borderColor: "var(--border-default)" }}>
                      <span
                        style={{
                          fontFamily: "var(--font-family)",
                          fontSize: "var(--text-xs)",
                          fontWeight: "var(--font-weight-semibold)",
                          color: "var(--foreground)",
                        }}
                      >
                        $214,935
                      </span>
                    </td>
                  </tr>
                  {tableProducts.map((row) => (
                    <tr key={row.product} className="hover:bg-muted/40 transition-colors">
                      <td className="border-b px-[var(--space-24)] py-[var(--space-12)]" style={{ borderColor: "var(--border-default)" }}>
                        <div
                          className="relative rounded-[var(--radius)] size-[32px] border overflow-hidden shrink-0"
                          style={{
                            borderColor: "var(--border-default)",
                            background: "var(--muted)",
                          }}
                        >
                          <img
                            alt={row.product}
                            className="absolute inset-0 size-full object-cover"
                            src={row.image}
                          />
                        </div>
                      </td>
                      <td className="border-b px-[var(--space-24)] py-[var(--space-16)]" style={{ borderColor: "var(--border-default)" }}>
                        <span
                          className="underline cursor-pointer hover:opacity-70 transition-opacity"
                          style={{
                            fontFamily: "var(--font-family)",
                            fontSize: "var(--text-sm)",
                            fontWeight: "var(--font-weight-normal)",
                            color: "var(--primary)",
                          }}
                          onClick={() => openProductProfile({ name: row.product })}
                        >
                          {row.product}
                        </span>
                      </td>
                      <td className="border-b px-[var(--space-24)] py-[var(--space-16)]" style={{ borderColor: "var(--border-default)" }}>
                        <span
                          style={{
                            fontFamily: "var(--font-family)",
                            fontSize: "var(--text-sm)",
                            color: "var(--foreground)",
                          }}
                        >
                          {row.program}
                        </span>
                      </td>
                      <td className="border-b px-[var(--space-24)] py-[var(--space-16)]" style={{ borderColor: "var(--border-default)" }}>
                        <span
                          style={{
                            fontFamily: "var(--font-family)",
                            fontSize: "var(--text-sm)",
                            color: "var(--foreground)",
                          }}
                        >
                          {row.eventType}
                        </span>
                      </td>
                      <td className="text-right border-b px-[var(--space-24)] py-[var(--space-16)]" style={{ borderColor: "var(--border-default)" }}>
                        <span
                          style={{
                            fontFamily: "var(--font-family)",
                            fontSize: "var(--text-sm)",
                            color: "var(--foreground)",
                          }}
                        >
                          {row.commission}
                        </span>
                      </td>
                      <td className="text-right border-b px-[var(--space-24)] py-[var(--space-16)]" style={{ borderColor: "var(--border-default)" }}>
                        <span
                          style={{
                            fontFamily: "var(--font-family)",
                            fontSize: "var(--text-sm)",
                            color: "var(--foreground)",
                          }}
                        >
                          {row.clicks}
                        </span>
                      </td>
                      <td className="text-right border-b px-[var(--space-24)] py-[var(--space-16)]" style={{ borderColor: "var(--border-default)" }}>
                        <span
                          style={{
                            fontFamily: "var(--font-family)",
                            fontSize: "var(--text-sm)",
                            color: "var(--foreground)",
                          }}
                        >
                          {row.actionEarnings}
                        </span>
                      </td>
                      <td className="text-right border-b px-[var(--space-24)] py-[var(--space-16)]" style={{ borderColor: "var(--border-default)" }}>
                        <span
                          style={{
                            fontFamily: "var(--font-family)",
                            fontSize: "var(--text-sm)",
                            color: "var(--foreground)",
                          }}
                        >
                          {row.platformEarnings}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between px-[var(--space-24)] py-[var(--space-16)]">
              <span
                style={{
                  fontFamily: "var(--font-family)",
                  fontSize: "var(--text-sm)",
                  color: "var(--foreground)",
                }}
              >
                Displaying 1 - 10 of 57
              </span>
              <div className="flex items-center gap-[var(--space-12)]">
                <button
                  className="size-[32px] rounded-full border flex items-center justify-center hover:bg-muted/50 transition-colors"
                  style={{
                    borderColor: "var(--border-default)",
                    background: "var(--card)",
                  }}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                >
                  <ChevronLeft className="size-[12px]" style={{ color: "var(--foreground)" }} />
                </button>
                <span
                  style={{
                    fontFamily: "var(--font-family)",
                    fontSize: "var(--text-sm)",
                    color: "var(--foreground)",
                  }}
                >
                  Page {currentPage}
                </span>
                <button
                  className="size-[32px] rounded-full border flex items-center justify-center hover:bg-muted/50 transition-colors"
                  style={{
                    borderColor: "var(--border-default)",
                    background: "var(--card)",
                  }}
                  onClick={() => setCurrentPage((p) => p + 1)}
                >
                  <ChevronRight className="size-[12px]" style={{ color: "var(--foreground)" }} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}