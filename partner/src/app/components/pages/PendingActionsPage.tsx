import { useState } from "react";
import { useBrandProfile } from "../BrandProfileContext";

/* ============ Types ============ */

type ActionStatus = "Pending" | "Approved" | "Rejected";

interface PendingAction {
  id: string;
  actionId: string;
  brand: string;
  program: string;
  type: string;
  actionDate: string;
  estimatedValue: string;
  status: ActionStatus;
}

/* ============ Mock Data ============ */

const pendingActions: PendingAction[] = [
  {
    id: "1",
    actionId: "ACT-93102",
    brand: "Nike",
    program: "Nike Affiliate Program",
    type: "Sale",
    actionDate: "Jun 12, 2025",
    estimatedValue: "$45.00",
    status: "Pending",
  },
  {
    id: "2",
    actionId: "ACT-93098",
    brand: "Adidas",
    program: "Adidas Partners",
    type: "Sale",
    actionDate: "Jun 11, 2025",
    estimatedValue: "$32.50",
    status: "Pending",
  },
  {
    id: "3",
    actionId: "ACT-93085",
    brand: "Shopify",
    program: "Shopify Affiliate",
    type: "Signup",
    actionDate: "Jun 10, 2025",
    estimatedValue: "$200.00",
    status: "Approved",
  },
  {
    id: "4",
    actionId: "ACT-93070",
    brand: "Marriot Bonvoy",
    program: "Marriot Affiliates",
    type: "Booking",
    actionDate: "Jun 9, 2025",
    estimatedValue: "$150.00",
    status: "Rejected",
  },
  {
    id: "5",
    actionId: "ACT-93061",
    brand: "Boldbody",
    program: "Boldbody Partners",
    type: "Sale",
    actionDate: "Jun 8, 2025",
    estimatedValue: "$18.75",
    status: "Pending",
  },
  {
    id: "6",
    actionId: "ACT-93050",
    brand: "Nike",
    program: "Nike Affiliate Program",
    type: "Click",
    actionDate: "Jun 7, 2025",
    estimatedValue: "$0.50",
    status: "Approved",
  },
];

/* ============ Sub-components ============ */

function StatusBadge({ status }: { status: ActionStatus }) {
  const styleMap: Record<ActionStatus, string> = {
    Approved: "bg-[#b6ffc9] text-[#275143]",
    Pending: "bg-muted text-foreground",
    Rejected: "bg-destructive text-destructive-foreground",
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

export function PendingActionsPage() {
  const [activeFilters, setActiveFilters] = useState<Set<string>>(new Set());
  const { openBrandProfile } = useBrandProfile();

  const filters = ["Brand", "Program", "Type", "Status"];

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
        <h2 className="text-[length:var(--text-xl)] font-[number:var(--font-weight-medium)] text-card-foreground capitalize">Pending Actions</h2>
      </div>

      {/* Summary */}
      <div className="flex gap-[16px]">
        <div className="flex-1 bg-card border border-sidebar-border rounded-[var(--radius)] p-[24px] flex flex-col gap-[8px]">
          <span className="text-[length:var(--text-sm)] font-[number:var(--font-weight-normal)] text-muted-foreground">
            Total Pending
          </span>
          <span className="text-[length:var(--text-xl)] font-[number:var(--font-weight-medium)] text-card-foreground">
            3
          </span>
        </div>
        <div className="flex-1 bg-card border border-sidebar-border rounded-[var(--radius)] p-[24px] flex flex-col gap-[8px]">
          <span className="text-[length:var(--text-sm)] font-[number:var(--font-weight-normal)] text-muted-foreground">
            Estimated Pending Value
          </span>
          <span className="text-[length:var(--text-xl)] font-[number:var(--font-weight-medium)] text-accent">
            $96.25
          </span>
        </div>
        <div className="flex-1 bg-card border border-sidebar-border rounded-[var(--radius)] p-[24px] flex flex-col gap-[8px]">
          <span className="text-[length:var(--text-sm)] font-[number:var(--font-weight-normal)] text-muted-foreground">
            Total Actions
          </span>
          <span className="text-[length:var(--text-xl)] font-[number:var(--font-weight-medium)] text-card-foreground">
            6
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

      {/* Row count */}
      <div className="flex items-center">
        <span className="text-[length:var(--text-base)] font-[number:var(--font-weight-normal)] text-foreground">
          {pendingActions.length} actions
        </span>
      </div>

      {/* Table */}
      <div className="w-full">
        {/* Table Header */}
        <div className="flex border-b border-sidebar-border bg-card">
          {[
            "Action ID",
            "Brand",
            "Program",
            "Type",
            "Action Date",
            "Est. Value",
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
        {pendingActions.map((row) => (
          <div
            key={row.id}
            className={`flex border-b border-sidebar-border bg-card hover:bg-muted/30 transition-colors cursor-pointer`}
            onClick={() => openBrandProfile({ name: row.brand })}
          >
            <div className="flex-1 flex items-center px-[8px] py-[16px] min-w-0">
              <span className="text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] text-accent truncate">
                {row.actionId}
              </span>
            </div>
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
              <span className="text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] text-card-foreground truncate">
                {row.estimatedValue}
              </span>
            </div>
            <div className="flex-1 flex items-center px-[8px] py-[16px] min-w-0">
              <StatusBadge status={row.status} />
            </div>
          </div>
        ))}

        {/* Empty state */}
        {pendingActions.length === 0 && (
          <div className="py-[48px] flex flex-col items-center gap-[8px] bg-card">
            <p className="text-muted-foreground">No pending actions found.</p>
          </div>
        )}
      </div>
    </div>
  );
}