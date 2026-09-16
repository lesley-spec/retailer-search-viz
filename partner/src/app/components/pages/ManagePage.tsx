import { useState } from "react";
import { Search, Filter, MoreHorizontal, ArrowUpDown } from "lucide-react";
import { useBrandProfile } from "../BrandProfileContext";

const partners = [
  { id: "1", brand: "Adidas", program: "Adidas Affiliate", status: "Active", commission: "5%", clicks: 1243, conversions: 87, earnings: "$1,435.00", lastAction: "Feb 10, 2026" },
  { id: "2", brand: "Nike", program: "Nike Partners", status: "Active", commission: "8%", clicks: 982, conversions: 64, earnings: "$2,112.50", lastAction: "Feb 12, 2026" },
  { id: "3", brand: "By Humankind", program: "Humankind Affiliates", status: "Active", commission: "10%", clicks: 567, conversions: 42, earnings: "$890.00", lastAction: "Feb 14, 2026" },
  { id: "4", brand: "Olynvolt", program: "Olynvolt Partner", status: "Pending", commission: "5%", clicks: 0, conversions: 0, earnings: "$0.00", lastAction: "Feb 15, 2026" },
  { id: "5", brand: "Boldbody", program: "Boldbody Creators", status: "Active", commission: "$250 CPA", clicks: 324, conversions: 12, earnings: "$3,000.00", lastAction: "Feb 09, 2026" },
  { id: "6", brand: "1 Up Nutrition", program: "1 Up Affiliate", status: "Paused", commission: "$250 CPA", clicks: 145, conversions: 3, earnings: "$750.00", lastAction: "Jan 28, 2026" },
  { id: "7", brand: "TechCrunch", program: "TC Sponsored", status: "Active", commission: "12%", clicks: 2341, conversions: 156, earnings: "$4,680.00", lastAction: "Feb 13, 2026" },
  { id: "8", brand: "Shopify", program: "Shopify Affiliates", status: "Active", commission: "$58 CPA", clicks: 876, conversions: 29, earnings: "$1,682.00", lastAction: "Feb 11, 2026" },
];

type StatusType = "Active" | "Pending" | "Paused" | string;

function StatusBadge({ status }: { status: StatusType }) {
  const styles: Record<string, string> = {
    Active: "bg-[#b6ffc9] text-[#275143]",
    Pending: "bg-[#fff2cf] text-[#655521]",
    Paused: "bg-muted text-foreground",
  };
  return (
    <span
      className={`inline-flex items-center h-[24px] px-[8px] rounded-[4px] text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] ${styles[status] ?? "bg-muted text-foreground"}`}
    >
      {status}
    </span>
  );
}

export function ManagePage() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState<"All" | StatusType>("All");
  const { openBrandProfile } = useBrandProfile();

  const filtered = partners.filter((p) => {
    const matchSearch =
      p.brand.toLowerCase().includes(search.toLowerCase()) ||
      p.program.toLowerCase().includes(search.toLowerCase());
    const matchFilter = activeFilter === "All" || p.status === activeFilter;
    return matchSearch && matchFilter;
  });

  const filters: ("All" | StatusType)[] = ["All", "Active", "Pending", "Paused"];

  return (
    <div className="flex flex-col gap-[24px] p-[32px] w-[90%] mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-card-foreground mb-[4px]">Partner Programs</h3>
          <p className="text-muted-foreground">{partners.length} programs connected</p>
        </div>
        <button className="bg-accent text-accent-foreground h-[40px] px-[16px] rounded-button flex items-center gap-[8px] cursor-pointer hover:opacity-90 transition-opacity">
          <span className="text-[length:var(--text-base)] font-[number:var(--font-weight-medium)]">Find New Programs</span>
        </button>
      </div>

      {/* Search + Filters */}
      <div className="bg-card rounded-lg border border-sidebar-border p-[24px]">
        <div className="flex items-center gap-[12px] mb-[16px]">
          <div className="flex-1 flex items-center gap-[8px] h-[40px] px-[12px] rounded-lg border border-sidebar-border">
            <Search className="size-[16px] text-muted-foreground shrink-0" />
            <input
              type="text"
              placeholder="Search programs or brands..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 bg-transparent outline-none text-card-foreground placeholder:text-muted-foreground"
            />
          </div>
          <button className="flex items-center gap-[8px] h-[40px] px-[16px] rounded-lg border border-sidebar-border bg-card text-card-foreground cursor-pointer hover:bg-muted transition-colors">
            <Filter className="size-[14px]" />
            <span className="text-[length:var(--text-base)] font-[number:var(--font-weight-medium)]">Filters</span>
          </button>
        </div>

        {/* Filter pills */}
        <div className="flex gap-[8px]">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`h-[32px] px-[16px] rounded-button text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] cursor-pointer transition-colors ${
                activeFilter === f
                  ? "bg-foreground text-background"
                  : "bg-muted text-card-foreground hover:bg-sidebar-border"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-card rounded-lg border border-sidebar-border overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-sidebar-border">
              {["Brand / Program", "Status", "Commission", "Clicks", "Conversions", "Earnings", "Last Action", ""].map(
                (col) => (
                  <th
                    key={col}
                    className="text-left px-[16px] py-[12px] text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] text-muted-foreground"
                  >
                    {col && (
                      <span className="inline-flex items-center gap-[4px] cursor-pointer">
                        {col}
                        {col !== "" && <ArrowUpDown className="size-[12px]" />}
                      </span>
                    )}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id} className="border-b border-sidebar-border last:border-b-0 hover:bg-muted/40 transition-colors">
                <td className="px-[16px] py-[12px]">
                  <div className="flex items-center gap-[12px]">
                    <div className="bg-muted rounded-lg size-[36px] flex items-center justify-center shrink-0">
                      <span className="text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] text-card-foreground">
                        {p.brand.substring(0, 2).toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <p
                        className="font-[number:var(--font-weight-medium)] text-card-foreground cursor-pointer hover:text-accent hover:underline transition-colors"
                        onClick={(e) => {
                          e.stopPropagation();
                          openBrandProfile({ name: p.brand });
                        }}
                      >
                        {p.brand}
                      </p>
                      <p className="text-[length:var(--text-sm)] text-muted-foreground">{p.program}</p>
                    </div>
                  </div>
                </td>
                <td className="px-[16px] py-[12px]">
                  <StatusBadge status={p.status} />
                </td>
                <td className="px-[16px] py-[12px] text-card-foreground">{p.commission}</td>
                <td className="px-[16px] py-[12px] text-card-foreground">{p.clicks.toLocaleString()}</td>
                <td className="px-[16px] py-[12px] text-card-foreground">{p.conversions}</td>
                <td className="px-[16px] py-[12px] font-[number:var(--font-weight-medium)] text-card-foreground">{p.earnings}</td>
                <td className="px-[16px] py-[12px] text-muted-foreground text-[length:var(--text-sm)]">{p.lastAction}</td>
                <td className="px-[16px] py-[12px]">
                  <button className="size-[32px] rounded-button flex items-center justify-center hover:bg-muted cursor-pointer transition-colors">
                    <MoreHorizontal className="size-[16px] text-card-foreground" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <div className="py-[48px] flex flex-col items-center gap-[8px]">
            <p className="text-muted-foreground">No programs found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}