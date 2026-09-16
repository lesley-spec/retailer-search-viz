import { useState } from "react";
import { useBrandProfile } from "../BrandProfileContext";

/* ============ Types ============ */

interface EarningsEntry {
  id: string;
  brand: string;
  program: string;
  type: string;
  actionDate: string;
  lockingDate: string;
  amount: string;
}

/* ============ Mock Data ============ */

const earningsData: EarningsEntry[] = [
  {
    id: "1",
    brand: "Marriot Bonvoy",
    program: "Marriot Affiliates",
    type: "CPA",
    actionDate: "Jun 4, 2025",
    lockingDate: "Jun 18, 2025",
    amount: "$1,200.00",
  },
  {
    id: "2",
    brand: "Nike",
    program: "Nike Affiliate Program",
    type: "CPS",
    actionDate: "May 30, 2025",
    lockingDate: "Jun 14, 2025",
    amount: "$350.00",
  },
  {
    id: "3",
    brand: "Adidas",
    program: "Adidas Partners",
    type: "CPS",
    actionDate: "May 25, 2025",
    lockingDate: "Jun 8, 2025",
    amount: "$890.00",
  },
  {
    id: "4",
    brand: "Shopify",
    program: "Shopify Affiliate",
    type: "CPA",
    actionDate: "May 20, 2025",
    lockingDate: "Jun 3, 2025",
    amount: "$2,610.00",
  },
  {
    id: "5",
    brand: "Boldbody",
    program: "Boldbody Partners",
    type: "CPS",
    actionDate: "May 15, 2025",
    lockingDate: "May 29, 2025",
    amount: "$175.00",
  },
  {
    id: "6",
    brand: "Nike",
    program: "Nike Affiliate Program",
    type: "CPC",
    actionDate: "May 10, 2025",
    lockingDate: "May 24, 2025",
    amount: "$42.00",
  },
  {
    id: "7",
    brand: "Marriot Bonvoy",
    program: "Marriot Affiliates",
    type: "CPA",
    actionDate: "May 5, 2025",
    lockingDate: "May 19, 2025",
    amount: "$960.00",
  },
];

/* ============ Sub-components ============ */

function FilterPill({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`h-[40px] px-[16px] rounded-button cursor-pointer transition-colors ${
        active
          ? "bg-foreground text-primary-foreground"
          : "bg-muted text-card-foreground hover:bg-sidebar-border"
      }`}
    >
      <span className="text-[length:var(--text-base)] font-[number:var(--font-weight-medium)]">
        {label}
      </span>
    </button>
  );
}

/* ============ Main Page ============ */

export function EarningsHistoryPage() {
  const [activeFilters, setActiveFilters] = useState<Set<string>>(new Set());
  const { openBrandProfile } = useBrandProfile();

  const filters = ["Month", "Brand", "Program", "Type"];

  const toggleFilter = (filter: string) => {
    setActiveFilters((prev) => {
      const next = new Set(prev);
      if (next.has(filter)) next.delete(filter);
      else next.add(filter);
      return next;
    });
  };

  const clearFilters = () => setActiveFilters(new Set());

  return (
    <div className="flex flex-col gap-[30px] p-[32px]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-[length:var(--text-xl)] font-[number:var(--font-weight-medium)] text-card-foreground capitalize">Earnings History</h2>
      </div>

      {/* Summary */}
      <div className="flex gap-[16px]">
        <div className="flex-1 bg-card border border-sidebar-border rounded-[var(--radius)] p-[24px] flex flex-col gap-[8px]">
          <span className="text-[length:var(--text-sm)] font-[number:var(--font-weight-normal)] text-muted-foreground">
            Total Earnings (All Time)
          </span>
          <span className="text-[length:var(--text-xl)] font-[number:var(--font-weight-medium)] text-card-foreground">
            $28,740.00
          </span>
        </div>
        <div className="flex-1 bg-card border border-sidebar-border rounded-[var(--radius)] p-[24px] flex flex-col gap-[8px]">
          <span className="text-[length:var(--text-sm)] font-[number:var(--font-weight-normal)] text-muted-foreground">
            This Month
          </span>
          <span className="text-[length:var(--text-xl)] font-[number:var(--font-weight-medium)] text-accent">
            $6,227.00
          </span>
        </div>
        <div className="flex-1 bg-card border border-sidebar-border rounded-[var(--radius)] p-[24px] flex flex-col gap-[8px]">
          <span className="text-[length:var(--text-sm)] font-[number:var(--font-weight-normal)] text-muted-foreground">
            Last Month
          </span>
          <span className="text-[length:var(--text-xl)] font-[number:var(--font-weight-medium)] text-card-foreground">
            $4,677.00
          </span>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-[10px] items-center">
        {filters.map((f) => (
          <FilterPill
            key={f}
            label={f}
            active={activeFilters.has(f)}
            onClick={() => toggleFilter(f)}
          />
        ))}
        <button
          onClick={clearFilters}
          className="h-[40px] px-[16px] rounded-button bg-transparent text-card-foreground cursor-pointer hover:bg-muted transition-colors"
        >
          <span className="text-[length:var(--text-base)] font-[number:var(--font-weight-medium)]">
            Clear All
          </span>
        </button>
      </div>

      {/* Table */}
      <div className="w-full">
        {/* Table Header */}
        <div className="flex border-b border-sidebar-border bg-card">
          {["Brand", "Program", "Type", "Action Date", "Locking Date", "Amount"].map(
            (col) => (
              <div
                key={col}
                className="flex-1 flex items-center gap-[10px] px-[8px] py-[10px] min-w-0"
              >
                <span className="text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground truncate">
                  {col}
                </span>
              </div>
            )
          )}
        </div>

        {/* Table Rows */}
        {earningsData.map((row) => (
          <div
            key={row.id}
            className={`flex border-b border-sidebar-border bg-card hover:bg-muted/30 transition-colors cursor-pointer`}
            onClick={() => openBrandProfile({ name: row.brand })}
          >
            <div className="flex-1 flex items-center px-[8px] py-[16px] min-w-0">
              <span className="text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] text-card-foreground truncate">
                {row.brand}
              </span>
            </div>
            <div className="flex-1 flex items-center px-[8px] py-[16px] min-w-0">
              <span className="text-[length:var(--text-sm)] font-[number:var(--font-weight-normal)] text-card-foreground truncate">
                {row.program}
              </span>
            </div>
            <div className="flex-1 flex items-center px-[8px] py-[16px] min-w-0">
              <span className="inline-flex items-center justify-center h-[24px] px-[12px] rounded-button bg-muted text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] text-foreground">
                {row.type}
              </span>
            </div>
            <div className="flex-1 flex items-center px-[8px] py-[16px] min-w-0">
              <span className="text-[length:var(--text-sm)] font-[number:var(--font-weight-normal)] text-card-foreground truncate">
                {row.actionDate}
              </span>
            </div>
            <div className="flex-1 flex items-center px-[8px] py-[16px] min-w-0">
              <span className="text-[length:var(--text-sm)] font-[number:var(--font-weight-normal)] text-card-foreground truncate">
                {row.lockingDate}
              </span>
            </div>
            <div className="flex-1 flex items-center px-[8px] py-[16px] min-w-0">
              <span className="text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] text-card-foreground truncate">
                {row.amount}
              </span>
            </div>
          </div>
        ))}

        {/* Empty state */}
        {earningsData.length === 0 && (
          <div className="py-[48px] flex flex-col items-center gap-[8px] bg-card">
            <p className="text-muted-foreground">No earnings history found.</p>
          </div>
        )}
      </div>
    </div>
  );
}