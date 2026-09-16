import { useState } from "react";
import { useBrandProfile } from "../BrandProfileContext";

/* ============ Types ============ */

type InquiryStatus = "Open" | "Resolved" | "Escalated";

interface ActionInquiry {
  id: string;
  inquiryId: string;
  brand: string;
  actionId: string;
  reason: string;
  submittedDate: string;
  lastUpdated: string;
  status: InquiryStatus;
}

/* ============ Mock Data ============ */

const inquiries: ActionInquiry[] = [
  {
    id: "1",
    inquiryId: "INQ-4821",
    brand: "Nike",
    actionId: "ACT-92847",
    reason: "Missing commission for sale",
    submittedDate: "Jun 8, 2025",
    lastUpdated: "Jun 10, 2025",
    status: "Open",
  },
  {
    id: "2",
    inquiryId: "INQ-4820",
    brand: "Adidas",
    actionId: "ACT-91563",
    reason: "Incorrect commission amount",
    submittedDate: "Jun 5, 2025",
    lastUpdated: "Jun 9, 2025",
    status: "Resolved",
  },
  {
    id: "3",
    inquiryId: "INQ-4819",
    brand: "Shopify",
    actionId: "ACT-90412",
    reason: "Action not tracked",
    submittedDate: "Jun 1, 2025",
    lastUpdated: "Jun 7, 2025",
    status: "Escalated",
  },
  {
    id: "4",
    inquiryId: "INQ-4818",
    brand: "Marriot Bonvoy",
    actionId: "ACT-89201",
    reason: "Duplicate action recorded",
    submittedDate: "May 28, 2025",
    lastUpdated: "Jun 2, 2025",
    status: "Resolved",
  },
  {
    id: "5",
    inquiryId: "INQ-4817",
    brand: "Boldbody",
    actionId: "ACT-88034",
    reason: "Wrong program attribution",
    submittedDate: "May 25, 2025",
    lastUpdated: "May 30, 2025",
    status: "Open",
  },
];

/* ============ Sub-components ============ */

function StatusBadge({ status }: { status: InquiryStatus }) {
  const styleMap: Record<InquiryStatus, string> = {
    Open: "bg-muted text-foreground",
    Resolved: "bg-[#b6ffc9] text-[#275143]",
    Escalated: "bg-destructive text-destructive-foreground",
  };

  return (
    <span
      className={`inline-flex items-center justify-center h-[24px] px-[12px] rounded-button text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] ${styleMap[status]}`}
    >
      {status}
    </span>
  );
}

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

export function ActionInquiriesPage() {
  const [activeFilters, setActiveFilters] = useState<Set<string>>(new Set());
  const { openBrandProfile } = useBrandProfile();

  const filters = ["Brand", "Status", "Date Range"];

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
        <h2 className="text-[length:var(--text-xl)] font-[number:var(--font-weight-medium)] text-card-foreground capitalize">Action Inquiries</h2>
        <button className="bg-accent text-accent-foreground h-[40px] px-[16px] rounded-button flex items-center cursor-pointer hover:opacity-90 transition-opacity">
          <span className="text-[length:var(--text-base)] font-[number:var(--font-weight-medium)]">
            Submit Inquiry
          </span>
        </button>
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

      {/* Row count */}
      <div className="flex items-center">
        <span className="text-[length:var(--text-base)] font-[number:var(--font-weight-normal)] text-foreground">
          {inquiries.length} inquiries
        </span>
      </div>

      {/* Table */}
      <div className="w-full">
        {/* Table Header */}
        <div className="flex border-b border-sidebar-border bg-card">
          {[
            "Inquiry ID",
            "Brand",
            "Action ID",
            "Reason",
            "Submitted",
            "Last Updated",
            "Status",
          ].map((col) => (
            <div
              key={col}
              className="flex-1 flex items-center gap-[10px] px-[8px] py-[10px] min-w-0"
            >
              <span className="text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground truncate">
                {col}
              </span>
            </div>
          ))}
        </div>

        {/* Table Rows */}
        {inquiries.map((row) => (
          <div
            key={row.id}
            className={`flex border-b border-sidebar-border bg-card hover:bg-muted/30 transition-colors cursor-pointer`}
            onClick={() => openBrandProfile({ name: row.brand })}
          >
            <div className="flex-1 flex items-center px-[8px] py-[16px] min-w-0">
              <span className="text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] text-accent truncate">
                {row.inquiryId}
              </span>
            </div>
            <div className="flex-1 flex items-center px-[8px] py-[16px] min-w-0">
              <span className="text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] text-card-foreground truncate">
                {row.brand}
              </span>
            </div>
            <div className="flex-1 flex items-center px-[8px] py-[16px] min-w-0">
              <span className="text-[length:var(--text-sm)] font-[number:var(--font-weight-normal)] text-card-foreground truncate">
                {row.actionId}
              </span>
            </div>
            <div className="flex-1 flex items-center px-[8px] py-[16px] min-w-0">
              <span className="text-[length:var(--text-sm)] font-[number:var(--font-weight-normal)] text-card-foreground truncate">
                {row.reason}
              </span>
            </div>
            <div className="flex-1 flex items-center px-[8px] py-[16px] min-w-0">
              <span className="text-[length:var(--text-sm)] font-[number:var(--font-weight-normal)] text-card-foreground truncate">
                {row.submittedDate}
              </span>
            </div>
            <div className="flex-1 flex items-center px-[8px] py-[16px] min-w-0">
              <span className="text-[length:var(--text-sm)] font-[number:var(--font-weight-normal)] text-card-foreground truncate">
                {row.lastUpdated}
              </span>
            </div>
            <div className="flex-1 flex items-center px-[8px] py-[16px] min-w-0">
              <StatusBadge status={row.status} />
            </div>
          </div>
        ))}

        {/* Empty state */}
        {inquiries.length === 0 && (
          <div className="py-[48px] flex flex-col items-center gap-[8px] bg-card">
            <p className="text-muted-foreground">No action inquiries found.</p>
          </div>
        )}
      </div>
    </div>
  );
}