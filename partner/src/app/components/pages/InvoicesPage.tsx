import { useState } from "react";
import { useBrandProfile } from "../BrandProfileContext";

/* ============ Types ============ */

type InvoiceStatus = "Paid" | "Unpaid" | "Overdue";

interface Invoice {
  id: string;
  invoiceNumber: string;
  brand: string;
  issuedDate: string;
  dueDate: string;
  amount: string;
  status: InvoiceStatus;
}

/* ============ Mock Data ============ */

const invoices: Invoice[] = [
  {
    id: "1",
    invoiceNumber: "INV-2025-0042",
    brand: "Marriot Bonvoy",
    issuedDate: "Jun 1, 2025",
    dueDate: "Jun 15, 2025",
    amount: "$1,200.00",
    status: "Paid",
  },
  {
    id: "2",
    invoiceNumber: "INV-2025-0041",
    brand: "Nike",
    issuedDate: "May 28, 2025",
    dueDate: "Jun 11, 2025",
    amount: "$350.00",
    status: "Paid",
  },
  {
    id: "3",
    invoiceNumber: "INV-2025-0040",
    brand: "Adidas",
    issuedDate: "May 20, 2025",
    dueDate: "Jun 3, 2025",
    amount: "$890.00",
    status: "Unpaid",
  },
  {
    id: "4",
    invoiceNumber: "INV-2025-0039",
    brand: "Shopify",
    issuedDate: "May 15, 2025",
    dueDate: "May 29, 2025",
    amount: "$2,610.00",
    status: "Overdue",
  },
  {
    id: "5",
    invoiceNumber: "INV-2025-0038",
    brand: "Boldbody",
    issuedDate: "May 10, 2025",
    dueDate: "May 24, 2025",
    amount: "$175.00",
    status: "Paid",
  },
];

/* ============ Sub-components ============ */

function StatusBadge({ status }: { status: InvoiceStatus }) {
  const styleMap: Record<InvoiceStatus, string> = {
    Paid: "bg-[#b6ffc9] text-[#275143]",
    Unpaid: "bg-muted text-foreground",
    Overdue: "bg-destructive text-destructive-foreground",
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

export function InvoicesPage() {
  const [activeFilters, setActiveFilters] = useState<Set<string>>(new Set());
  const { openBrandProfile } = useBrandProfile();

  const filters = ["Month", "Brand", "Status"];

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
        <h2 className="text-[length:var(--text-xl)] font-[number:var(--font-weight-medium)] text-card-foreground capitalize">Invoices</h2>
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
          {invoices.length} invoices
        </span>
      </div>

      {/* Table */}
      <div className="w-full">
        {/* Table Header */}
        <div className="flex border-b border-sidebar-border bg-card">
          {[
            "Invoice #",
            "Brand",
            "Issued Date",
            "Due Date",
            "Amount",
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
        {invoices.map((row) => (
          <div
            key={row.id}
            className={`flex border-b border-sidebar-border bg-card hover:bg-muted/30 transition-colors cursor-pointer`}
            onClick={() => openBrandProfile({ name: row.brand })}
          >
            <div className="flex-1 flex items-center px-[8px] py-[16px] min-w-0">
              <span className="text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] text-accent truncate">
                {row.invoiceNumber}
              </span>
            </div>
            <div className="flex-1 flex items-center px-[8px] py-[16px] min-w-0">
              <span className="text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] text-card-foreground truncate">
                {row.brand}
              </span>
            </div>
            <div className="flex-1 flex items-center px-[8px] py-[16px] min-w-0">
              <span className="text-[length:var(--text-sm)] font-[number:var(--font-weight-normal)] text-card-foreground truncate">
                {row.issuedDate}
              </span>
            </div>
            <div className="flex-1 flex items-center px-[8px] py-[16px] min-w-0">
              <span className="text-[length:var(--text-sm)] font-[number:var(--font-weight-normal)] text-card-foreground truncate">
                {row.dueDate}
              </span>
            </div>
            <div className="flex-1 flex items-center px-[8px] py-[16px] min-w-0">
              <span className="text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] text-card-foreground truncate">
                {row.amount}
              </span>
            </div>
            <div className="flex-1 flex items-center px-[8px] py-[16px] min-w-0">
              <StatusBadge status={row.status} />
            </div>
          </div>
        ))}

        {/* Empty state */}
        {invoices.length === 0 && (
          <div className="py-[48px] flex flex-col items-center gap-[8px] bg-card">
            <p className="text-muted-foreground">No invoices found.</p>
          </div>
        )}
      </div>
    </div>
  );
}