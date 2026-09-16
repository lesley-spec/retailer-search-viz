import { useState } from "react";
import { Calendar } from "lucide-react";
import { useBrandProfile } from "../BrandProfileContext";

/* ── Figma assets ── */
import imgGazelleShoes from "figma:asset/ac897f2eb90ecab6a193a67e0bbd154c7e3e6c16.png";
import imgRealMadrid from "figma:asset/684255e97e08fe62dfb69a000e903f2385a584f0.png";
import imgMarriottDest from "figma:asset/0bbc9f2815bba129c675053e13d50767bfb45b6f.png";
import imgHamiltonDest from "figma:asset/ad84e8d3e08091c1abfe29765c8094196d7178e9.png";
import imgTargetDest from "figma:asset/d64be3f6265366d3453ee91705bc5f6323b597eb.png";
import imgAmexDest from "figma:asset/30bd71415efb146be7a8a3d3219eef30a5618a9c.png";
import imgTripadvisorDest from "figma:asset/be6833c64a9dc18f0f73cbbfee14f4b77975ea92.png";
import imgCalvinKleinDest from "figma:asset/745614204c9e9f277127897b2b8f0cc61905fd4f.png";
import imgBestBuyDest from "figma:asset/cb09757f78c868f7d44f7c5876895ec38e8fa4e4.png";
import imgBuzzFeedDest from "figma:asset/9096dd1b23622e62e6949b4fa189666a6a07163a.png";
import imgAdidasBrandLogo from "figma:asset/7582cfd7dca9a384cd94bd5dbf01449baba1c8d7.png";
import imgTargetBrand1 from "figma:asset/090037047b47fcf269ea477dca5c009bdd760a12.png";
import imgTargetBrand2 from "figma:asset/05ab10512292e03072fa57155ce0bc63883f34e0.png";
import imgTripadvisorBrand from "figma:asset/9f4083ba509f2a3e13ca43a495ba645f275afb2a.png";
import imgCalvinKleinBrand from "figma:asset/28392af648c9119a3a661cc089686bb4ab5b9df5.png";
import imgBuzzFeedBrand from "figma:asset/327d089160f66808215b90ac78abe70fb39f753d.png";

import svgPaths from "../../../imports/svg-q2ymakwh5z";

/* ── Types ── */

type LinkStatus = "Active" | "Out of Stock" | "Broken";
type LinkType = "Product" | "Page";

interface LinkRow {
  id: string;
  destImage: string;
  destTitle: string;
  destUrl: string;
  type: LinkType;
  brandName: string;
  brandKey: string;
  hasVerified: boolean;
  status: LinkStatus;
  payout: string;
  clicks: number;
  earnings: string;
}

/* ── Data ── */

const linkData: LinkRow[] = [
  {
    id: "1",
    destImage: imgGazelleShoes,
    destTitle: "Gazelle Shoes",
    destUrl: "https://adidas.com/18943SIEs",
    type: "Product",
    brandName: "Adidas",
    brandKey: "adidas",
    hasVerified: true,
    status: "Active",
    payout: "8%",
    clicks: 55,
    earnings: "$15.78",
  },
  {
    id: "2",
    destImage: imgRealMadrid,
    destTitle: "Real Madrid 25/26 Home Authentic Jersey",
    destUrl: "https://adidas.com/4568EKSD",
    type: "Product",
    brandName: "Adidas",
    brandKey: "adidas",
    hasVerified: true,
    status: "Active",
    payout: "8%",
    clicks: 75,
    earnings: "$15.78",
  },
  {
    id: "3",
    destImage: imgMarriottDest,
    destTitle: "Discover Marriott Bonvoy | Join The Best Hotel Rewards Program",
    destUrl: "https://marriotbonvoy.com/748LUFW",
    type: "Page",
    brandName: "Marriott Bonvoy",
    brandKey: "marriott",
    hasVerified: false,
    status: "Active",
    payout: "8%",
    clicks: 78,
    earnings: "$15.78",
  },
  {
    id: "4",
    destImage: imgHamiltonDest,
    destTitle: "Back to School | HamiltonBeach.com...",
    destUrl: "https://hamiltonbeach.com/748LUFW",
    type: "Page",
    brandName: "Hamilton Beach",
    brandKey: "hamilton",
    hasVerified: false,
    status: "Active",
    payout: "8%",
    clicks: 284,
    earnings: "$15.78",
  },
  {
    id: "5",
    destImage: imgTargetDest,
    destTitle: "Ninja Luxe Café Premier Series 3-in-1 Espresso, Coffee and Cold Brew Machine ES601: Barista Syste...",
    destUrl: "https://target.com/748LUFW",
    type: "Product",
    brandName: "Target",
    brandKey: "target",
    hasVerified: false,
    status: "Active",
    payout: "8%",
    clicks: 63,
    earnings: "$15.78",
  },
  {
    id: "6",
    destImage: imgAmexDest,
    destTitle: "View All American Express® Cards | Amex US",
    destUrl: "https://americanexpress.com/748LUFW",
    type: "Page",
    brandName: "American Express",
    brandKey: "amex",
    hasVerified: false,
    status: "Active",
    payout: "8%",
    clicks: 485,
    earnings: "$15.78",
  },
  {
    id: "7",
    destImage: imgTripadvisorDest,
    destTitle: "Secrets Akumal Riviera Maya - UPDATED 2025 Prices, ......",
    destUrl: "https://tripadviser.com/748LUFW",
    type: "Page",
    brandName: "Tripadvisor",
    brandKey: "tripadvisor",
    hasVerified: false,
    status: "Active",
    payout: "8%",
    clicks: 49,
    earnings: "$15.78",
  },
  {
    id: "8",
    destImage: imgCalvinKleinDest,
    destTitle: "Denim Relaxed Field Jacket",
    destUrl: "https://calvinklein.com/748LUFW",
    type: "Product",
    brandName: "Calvin Klein",
    brandKey: "calvinKlein",
    hasVerified: false,
    status: "Out of Stock",
    payout: "8%",
    clicks: 0,
    earnings: "$0.00",
  },
  {
    id: "9",
    destImage: imgBestBuyDest,
    destTitle: 'Samsung - 55" Class U7900 Series UHD 4K Smart Tizen TV (2025)',
    destUrl: "https://bestbuy.com/748LUFW",
    type: "Product",
    brandName: "Best Buy",
    brandKey: "bestBuy",
    hasVerified: false,
    status: "Broken",
    payout: "8%",
    clicks: 85,
    earnings: "$15.78",
  },
  {
    id: "10",
    destImage: imgBuzzFeedDest,
    destTitle: "These 21 Things Will Give Your Space A Total Makeover (At A Reasonable Price To Boot)",
    destUrl: "https://buzzfeed.com/748LUFW",
    type: "Page",
    brandName: "Buzz Feed",
    brandKey: "buzzFeed",
    hasVerified: false,
    status: "Broken",
    payout: "8%",
    clicks: 85,
    earnings: "$15.78",
  },
];

/* ── Brand avatar lookup ── */

function BrandAvatar({ brandKey }: { brandKey: string }) {
  const cls = "relative rounded-[var(--radius)] shrink-0 size-[24px] border border-sidebar-border overflow-hidden";

  switch (brandKey) {
    case "adidas":
      return (
        <div className={cls}>
          <img alt="Adidas" src={imgAdidasBrandLogo} className="absolute inset-0 size-full object-contain" />
        </div>
      );
    case "marriott":
      return (
        <div className={cls}>
          <img alt="Marriott" src={imgMarriottDest} className="absolute inset-0 size-full object-cover" />
        </div>
      );
    case "hamilton":
      return (
        <div className={cls}>
          <img alt="Hamilton Beach" src={imgHamiltonDest} className="absolute inset-0 size-full object-cover" />
        </div>
      );
    case "target":
      return (
        <div className={`${cls} bg-card`}>
          <img alt="" src={imgTargetBrand2} className="absolute inset-0 size-full object-cover rounded-[3px]" />
          <img alt="Target" src={imgTargetBrand1} className="absolute inset-[37.5%_3.13%] object-contain" />
        </div>
      );
    case "amex":
      return (
        <div className={cls}>
          <img alt="American Express" src={imgAmexDest} className="absolute inset-0 size-full object-cover" />
        </div>
      );
    case "tripadvisor":
      return (
        <div className={`${cls} bg-card`}>
          <img alt="Tripadvisor" src={imgTripadvisorBrand} className="absolute h-[18.6%] left-[6.25%] top-[40.7%] w-[87.5%] object-contain" />
        </div>
      );
    case "calvinKlein":
      return (
        <div className={`${cls} bg-card`}>
          <img alt="Calvin Klein" src={imgCalvinKleinBrand} className="absolute h-[88.82%] left-[14.39%] top-[4.43%] w-[71.21%] object-contain" />
        </div>
      );
    case "bestBuy":
      return (
        <div className={cls}>
          <svg className="absolute inset-[27.5%_12.5%_28.65%_12.5%]" viewBox="0 0 18 10.5231" fill="none">
            <g clipPath="url(#clip_bb_links)">
              <path d={svgPaths.p13c0d500} fill="#FFF200" />
              <path d={svgPaths.p4753800} fill="#1D252C" />
              <path d={svgPaths.p81df100} fill="#1D252C" />
              <path d={svgPaths.p231d8480} fill="#1D252C" />
            </g>
            <defs>
              <clipPath id="clip_bb_links">
                <rect fill="white" height="10.5231" width="18" />
              </clipPath>
            </defs>
          </svg>
        </div>
      );
    case "buzzFeed":
      return (
        <div className={cls}>
          <img alt="Buzz Feed" src={imgBuzzFeedBrand} className="absolute inset-[-5%] size-[110%] object-cover" />
        </div>
      );
    default:
      return <div className={`${cls} bg-muted`} />;
  }
}

/* ── Green verified checkmark ── */

function VerifiedIcon() {
  return (
    <svg className="size-[16px] shrink-0" viewBox="0 0 16 16" fill="none">
      <path clipRule="evenodd" d={svgPaths.p32f7b00} fill="#20BC47" fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p33896e00} fill="white" fillRule="evenodd" />
    </svg>
  );
}

/* ── Show/Hide columns icon ── */

function ShowHideIcon() {
  return (
    <svg className="size-[16px]" viewBox="0 0 16 16" fill="none">
      <path clipRule="evenodd" d={svgPaths.p367c6700} fill="var(--muted-foreground)" fillRule="evenodd" />
    </svg>
  );
}

/* ── Status badges ── */

function StatusBadge({ status }: { status: LinkStatus }) {
  const config: Record<LinkStatus, { bg: string; text: string; label: string }> = {
    Active: { bg: "bg-[#d9fbdf]", text: "text-[#008917]", label: "Active" },
    "Out of Stock": { bg: "bg-[#f9ecd9]", text: "text-[#eeba00]", label: "Out of Stock" },
    Broken: { bg: "bg-[#ffefee]", text: "text-[#c00800]", label: "Broken" },
  };
  const c = config[status];

  return (
    <span
      className={`inline-flex items-center justify-center h-[24px] px-[10px] rounded-[4px] font-['Sarabun',sans-serif] text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] whitespace-nowrap ${c.bg} ${c.text}`}
    >
      {c.label}
    </span>
  );
}

/* ── Search icon ── */

function SearchIcon() {
  return (
    <svg className="size-[16px] shrink-0" viewBox="0 0 16 16" fill="none">
      <path clipRule="evenodd" d={svgPaths.pe388680} fill="var(--muted-foreground)" fillRule="evenodd" />
    </svg>
  );
}

/* ── Main Component ── */

export function LinksPage() {
  const [search, setSearch] = useState("");
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);
  const { openBrandProfile } = useBrandProfile();

  const filtered = linkData.filter(
    (l) =>
      l.destTitle.toLowerCase().includes(search.toLowerCase()) ||
      l.brandName.toLowerCase().includes(search.toLowerCase()) ||
      l.destUrl.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-[24px] p-[32px]">
      {/* ── Header ── */}
      <div className="flex items-center justify-between w-full">
        <h2 className="font-['Sarabun',sans-serif] text-[24px] font-[700] text-card-foreground leading-[33px]">
          Links
        </h2>
        <div className="flex items-center gap-[10px]">
          <button className="bg-muted h-[40px] px-[16px] rounded-button flex items-center justify-center border border-muted cursor-pointer hover:bg-sidebar-border transition-colors">
            <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground">
              Manage Vanity Links
            </span>
          </button>
          <button className="bg-primary h-[38px] px-[10px] rounded-[var(--radius)] flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity min-w-[65px]">
            <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-primary-foreground">
              Get Link
            </span>
          </button>
        </div>
      </div>

      {/* ── Search + Date + Filters ── */}
      <div className="flex items-center gap-[8px]">
        {/* Search */}
        <div className="flex items-center gap-[10px] h-[38px] px-[10px] rounded-[var(--radius)] border border-sidebar-border bg-card w-[255px] shrink-0">
          <SearchIcon />
          <input
            type="text"
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 bg-transparent outline-none font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-card-foreground placeholder:text-muted-foreground"
          />
        </div>

        {/* Date range */}
        <button className="h-[38px] px-[10px] rounded-[var(--radius)] border border-sidebar-border bg-card flex items-center gap-[10px] cursor-pointer hover:bg-muted transition-colors shrink-0">
          <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-card-foreground whitespace-nowrap">
            Jul 06, 2025 - Aug 30, 2025
          </span>
          <Calendar className="size-[16px] text-foreground shrink-0" />
        </button>

        {/* Filter pills */}
        <button className="bg-card h-[40px] px-[16px] rounded-button border border-sidebar-border cursor-pointer hover:bg-muted transition-colors shrink-0">
          <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground">
            Brands
          </span>
        </button>
        <button className="bg-card h-[40px] px-[16px] rounded-button border border-sidebar-border cursor-pointer hover:bg-muted transition-colors shrink-0">
          <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground">
            Type
          </span>
        </button>
        <button className="bg-card h-[40px] px-[16px] rounded-button border border-sidebar-border cursor-pointer hover:bg-muted transition-colors shrink-0">
          <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground">
            Status
          </span>
        </button>
      </div>

      {/* ── Table actions ── */}
      <div className="flex items-center justify-between">
        <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-card-foreground">
          200 links
        </span>
        <button className="size-[32px] rounded-button flex items-center justify-center cursor-pointer hover:bg-muted transition-colors">
          <ShowHideIcon />
        </button>
      </div>

      {/* ── Data Table ── */}
      <div className="w-full overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-muted">
              <th className="text-left px-[8px] py-[10px]">
                <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground">
                  Destination
                </span>
              </th>
              <th className="text-left px-[8px] py-[10px] w-[90px]">
                <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground">
                  Type
                </span>
              </th>
              <th className="text-left px-[8px] py-[10px] w-[180px]">
                <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground">
                  Brand
                </span>
              </th>
              <th className="text-left px-[8px] py-[10px] w-[120px]">
                <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground">
                  Status
                </span>
              </th>
              <th className="text-right px-[8px] py-[10px] w-[80px]">
                <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground">
                  Payout
                </span>
              </th>
              <th className="text-right px-[8px] py-[10px] w-[80px]">
                <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground">
                  Clicks
                </span>
              </th>
              <th className="text-right px-[8px] py-[10px] w-[100px]">
                <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground">
                  Earnings
                </span>
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((row) => {
              const isHovered = hoveredRow === row.id;
              return (
                <tr
                  key={row.id}
                  className="border-b border-muted transition-colors hover:bg-muted/30"
                  onMouseEnter={() => setHoveredRow(row.id)}
                  onMouseLeave={() => setHoveredRow(null)}
                >
                  {/* Destination */}
                  <td className="px-[8px] py-[6px]">
                    <div className="flex items-center gap-[8px] h-[52px]">
                      <div className="relative rounded-[var(--radius)] shrink-0 size-[40px] border border-sidebar-border overflow-hidden">
                        <img alt="" src={row.destImage} className="absolute inset-0 size-full object-cover" />
                      </div>
                      <div className="flex flex-col gap-[2px] min-w-0 flex-1">
                        <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] text-card-foreground truncate">
                          {row.destTitle}
                        </span>
                        <a
                          href={row.destUrl}
                          className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground underline truncate block"
                          onClick={(e) => e.preventDefault()}
                        >
                          {row.destUrl}
                        </a>
                      </div>
                    </div>
                  </td>

                  {/* Type */}
                  <td className="px-[8px] py-[6px]">
                    <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-card-foreground">
                      {row.type}
                    </span>
                  </td>

                  {/* Brand */}
                  <td className="px-[8px] py-[6px]">
                    <div
                      className="flex items-center gap-[8px] cursor-pointer group"
                      onClick={() => openBrandProfile({ name: row.brandName })}
                    >
                      <BrandAvatar brandKey={row.brandKey} />
                      <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-card-foreground group-hover:text-accent transition-colors truncate">
                        {row.brandName}
                      </span>
                      {row.hasVerified && <VerifiedIcon />}
                    </div>
                  </td>

                  {/* Status */}
                  <td className="px-[8px] py-[6px]">
                    <StatusBadge status={row.status} />
                  </td>

                  {/* Payout / Action buttons on hover for first row */}
                  {isHovered && row.id === "1" ? (
                    <td colSpan={3} className="px-[8px] py-[6px] text-right">
                      <div className="flex items-center justify-end gap-[8px]">
                        <button className="bg-primary h-[32px] px-[16px] rounded-[var(--radius)] flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity">
                          <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] text-primary-foreground whitespace-nowrap">
                            Get Link
                          </span>
                        </button>
                        <button className="bg-card h-[32px] px-[16px] rounded-[var(--radius)] border border-sidebar-border flex items-center justify-center cursor-pointer hover:bg-muted transition-colors">
                          <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] text-card-foreground whitespace-nowrap">
                            View Performance
                          </span>
                        </button>
                      </div>
                    </td>
                  ) : (
                    <>
                      {/* Payout */}
                      <td className="text-right px-[8px] py-[6px]">
                        <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-card-foreground">
                          {row.payout}
                        </span>
                      </td>

                      {/* Clicks */}
                      <td className="text-right px-[8px] py-[6px]">
                        <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-card-foreground">
                          {row.clicks.toLocaleString()}
                        </span>
                      </td>

                      {/* Earnings */}
                      <td className="text-right px-[8px] py-[6px]">
                        <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-card-foreground">
                          {row.earnings}
                        </span>
                      </td>
                    </>
                  )}
                </tr>
              );
            })}

            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="py-[48px] text-center">
                  <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-muted-foreground">
                    No links found matching your search.
                  </span>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}