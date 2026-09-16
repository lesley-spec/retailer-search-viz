import { useState } from "react";
import { useNavigate } from "react-router";
import { MoreHorizontal } from "lucide-react";
import imgBrandProfilePicture from "figma:asset/0bbc9f2815bba129c675053e13d50767bfb45b6f.png";
import svgPaths from "../../../imports/svg-cg0j7df4ji";
import { useBrandProfile } from "../BrandProfileContext";

/* ============ Types ============ */

type PaymentStatus = "Approved" | "Pending" | "Rejected";
type PaymentTransferStatus = "Transferred" | "Awaiting Transfer" | "On Hold" | "Cancelled";

interface PaymentRequest {
  id: string;
  brandName: string;
  brandImage?: string;
  type: string;
  createdOn: string;
  dueOn: string;
  amount: string;
  paymentStatus: PaymentTransferStatus | "";
  status: PaymentStatus;
}

/* ============ Mock Data ============ */

const paymentRequests: PaymentRequest[] = [
  {
    id: "1",
    brandName: "Marriot Bonvoy",
    brandImage: imgBrandProfilePicture,
    type: "New Payment Sent",
    createdOn: "Jun 4, 2025",
    dueOn: "Jun 6, 2025",
    amount: "$100.00",
    paymentStatus: "Transferred",
    status: "Approved",
  },
  {
    id: "2",
    brandName: "Adidas",
    type: "Commission Payout",
    createdOn: "May 28, 2025",
    dueOn: "Jun 1, 2025",
    amount: "$1,435.00",
    paymentStatus: "Transferred",
    status: "Approved",
  },
  {
    id: "3",
    brandName: "Nike",
    type: "Bonus Payment",
    createdOn: "Jun 10, 2025",
    dueOn: "Jun 15, 2025",
    amount: "$500.00",
    paymentStatus: "Awaiting Transfer",
    status: "Pending",
  },
  {
    id: "4",
    brandName: "Shopify",
    type: "New Payment Sent",
    createdOn: "Jun 12, 2025",
    dueOn: "Jun 18, 2025",
    amount: "$2,610.00",
    paymentStatus: "Transferred",
    status: "Approved",
  },
  {
    id: "5",
    brandName: "Boldbody",
    type: "Commission Payout",
    createdOn: "Jun 14, 2025",
    dueOn: "Jun 20, 2025",
    amount: "$750.00",
    paymentStatus: "",
    status: "Rejected",
  },
];

/* ============ Sub-components ============ */

function StatusBadge({ status }: { status: PaymentStatus }) {
  const styleMap: Record<PaymentStatus, string> = {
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
      <span className="text-[length:var(--text-base)] font-[number:var(--font-weight-medium)]">{label}</span>
    </button>
  );
}

function TableGridIcon() {
  return (
    <svg className="size-[16px]" fill="none" viewBox="0 0 16 16">
      <path
        clipRule="evenodd"
        d={svgPaths.p367c6700}
        fill="var(--foreground)"
        fillRule="evenodd"
      />
    </svg>
  );
}

function BrandAvatar({ name, image }: { name: string; image?: string }) {
  if (image) {
    return (
      <div className="bg-card rounded-lg size-[24px] shrink-0 overflow-hidden border border-sidebar-border">
        <img alt={name} src={image} className="size-full object-cover" />
      </div>
    );
  }
  return (
    <div className="bg-muted rounded-lg size-[24px] shrink-0 flex items-center justify-center border border-sidebar-border">
      <span className="text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] text-card-foreground">
        {name.substring(0, 2).toUpperCase()}
      </span>
    </div>
  );
}

/* ============ Main Page ============ */

export function PaymentRequestsPage() {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [activeFilters, setActiveFilters] = useState<Set<string>>(new Set());
  const navigate = useNavigate();
  const { openBrandProfile } = useBrandProfile();

  const filters = ["Month", "Brand", "Type", "Status"];

  const toggleFilter = (filter: string) => {
    setActiveFilters((prev) => {
      const next = new Set(prev);
      if (next.has(filter)) {
        next.delete(filter);
      } else {
        next.add(filter);
      }
      return next;
    });
  };

  const clearFilters = () => setActiveFilters(new Set());

  const toggleSelectAll = () => {
    if (selectedIds.size === paymentRequests.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(paymentRequests.map((p) => p.id)));
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const allSelected = selectedIds.size === paymentRequests.length && paymentRequests.length > 0;

  return (
    <div className="flex flex-col gap-[30px] p-[32px]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-[length:var(--text-xl)] font-[number:var(--font-weight-medium)] text-card-foreground capitalize">Payment Requests</h2>
        <button onClick={() => navigate("/payments/create")} className="bg-accent text-accent-foreground h-[40px] px-[16px] rounded-button flex items-center cursor-pointer hover:opacity-90 transition-opacity">
          <span className="text-[length:var(--text-base)] font-[number:var(--font-weight-medium)]">
            Create Payment Request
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
            Clear All{" "}
          </span>
        </button>
      </div>

      {/* Table actions row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-[10px]">
          {/* Checkbox */}
          <label className="flex items-center gap-[8px] cursor-pointer">
            <div
              className={`size-[16px] rounded-checkbox border-[1.5px] flex items-center justify-center transition-colors ${
                allSelected
                  ? "bg-accent border-accent"
                  : "border-[#818181] bg-transparent"
              }`}
              onClick={toggleSelectAll}
            >
              {allSelected && (
                <svg className="size-[10px]" viewBox="0 0 10 10" fill="none">
                  <path
                    d="M2 5L4 7L8 3"
                    stroke="var(--accent-foreground)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </div>
            <span className="text-[length:var(--text-base)] font-[number:var(--font-weight-normal)] text-foreground">
              Select all
            </span>
          </label>
          <span className="text-foreground text-[length:var(--text-base)]">|</span>
          <span className="text-[length:var(--text-base)] font-[number:var(--font-weight-normal)] text-foreground">
            {paymentRequests.length} rows
          </span>
        </div>
        <button className="bg-card size-[32px] rounded-button flex items-center justify-center cursor-pointer hover:bg-muted transition-colors">
          <TableGridIcon />
        </button>
      </div>

      {/* Data Table */}
      <div className="w-full">
        {/* Table Header */}
        <div className="flex border-b border-sidebar-border bg-card">
          {[
            "Brand",
            "Type",
            "Created on",
            "Due On",
            "Amount",
            "Payment Status",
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
        {paymentRequests.map((row) => (
          <div
            key={row.id}
            className={`group relative flex border-b border-sidebar-border hover:bg-muted/30 transition-colors cursor-pointer ${
              selectedIds.has(row.id) ? "bg-accent/5" : "bg-card"
            }`}
            onClick={() => {
              openBrandProfile({ name: row.brandName });
            }}
          >
            {/* Brand */}
            <div className="flex-1 flex items-center gap-[8px] px-[8px] py-[16px] min-w-0">
              <BrandAvatar name={row.brandName} image={row.brandImage} />
              <span className="text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] text-card-foreground truncate">
                {row.brandName}
              </span>
            </div>

            {/* Type */}
            <div className="flex-1 flex items-center px-[8px] py-[16px] min-w-0">
              <span className="text-[length:var(--text-sm)] font-[number:var(--font-weight-normal)] text-card-foreground truncate">
                {row.type}
              </span>
            </div>

            {/* Created on */}
            <div className="flex-1 flex items-center px-[8px] py-[16px] min-w-0">
              <span className="text-[length:var(--text-sm)] font-[number:var(--font-weight-normal)] text-card-foreground truncate">
                {row.createdOn}
              </span>
            </div>

            {/* Due On */}
            <div className="flex-1 flex items-center px-[8px] py-[16px] min-w-0">
              <span className="text-[length:var(--text-sm)] font-[number:var(--font-weight-normal)] text-card-foreground truncate">
                {row.dueOn}
              </span>
            </div>

            {/* Amount */}
            <div className="flex-1 flex items-center px-[8px] py-[16px] min-w-0">
              <span className="text-[length:var(--text-sm)] font-[number:var(--font-weight-normal)] text-card-foreground truncate">
                {row.amount}
              </span>
            </div>

            {/* Payment Status */}
            <div className="flex-1 flex items-center px-[8px] py-[16px] min-w-0">
              <span className="text-[length:var(--text-sm)] font-[number:var(--font-weight-normal)] text-card-foreground truncate">
                {row.status === "Pending" || !row.paymentStatus ? "—" : row.paymentStatus}
              </span>
            </div>

            {/* Status */}
            <div className="flex-1 flex items-center px-[8px] py-[16px] min-w-0">
              <StatusBadge status={row.status} />
            </div>

            {/* Row action button — visible on hover */}
            <button
              className="absolute right-[8px] top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center size-[32px] rounded-button bg-muted hover:bg-accent hover:text-accent-foreground text-foreground cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                // action placeholder
              }}
              aria-label="More actions"
            >
              <MoreHorizontal className="size-[16px]" />
            </button>
          </div>
        ))}

        {/* Empty state */}
        {paymentRequests.length === 0 && (
          <div className="py-[48px] flex flex-col items-center gap-[8px] bg-card">
            <p className="text-muted-foreground">No payment requests found.</p>
          </div>
        )}
      </div>
    </div>
  );
}