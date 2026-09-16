/* ============ Types ============ */

type PendingStatus = "Clearing" | "Under Review" | "Processing";

interface PendingTransaction {
  id: string;
  brand: string;
  description: string;
  actionDate: string;
  estimatedClearDate: string;
  amount: string;
  status: PendingStatus;
}

/* ============ Mock Data ============ */

const pendingTransactions: PendingTransaction[] = [
  {
    id: "1",
    brand: "Nike",
    description: "Commission - Sale #48291",
    actionDate: "Jun 10, 2025",
    estimatedClearDate: "Jun 25, 2025",
    amount: "$500.00",
    status: "Clearing",
  },
  {
    id: "2",
    brand: "Shopify",
    description: "Bonus - Q2 Performance",
    actionDate: "Jun 8, 2025",
    estimatedClearDate: "Jun 22, 2025",
    amount: "$750.00",
    status: "Processing",
  },
  {
    id: "3",
    brand: "Adidas",
    description: "Commission - Sale #47832",
    actionDate: "Jun 5, 2025",
    estimatedClearDate: "Jun 20, 2025",
    amount: "$120.00",
    status: "Under Review",
  },
  {
    id: "4",
    brand: "Marriot Bonvoy",
    description: "Commission - Booking #10293",
    actionDate: "Jun 3, 2025",
    estimatedClearDate: "Jun 18, 2025",
    amount: "$340.00",
    status: "Clearing",
  },
  {
    id: "5",
    brand: "Boldbody",
    description: "Commission - Sale #46120",
    actionDate: "Jun 1, 2025",
    estimatedClearDate: "Jun 16, 2025",
    amount: "$88.50",
    status: "Processing",
  },
];

/* ============ Sub-components ============ */

function StatusBadge({ status }: { status: PendingStatus }) {
  const styleMap: Record<PendingStatus, string> = {
    Clearing: "bg-[#b6ffc9] text-[#275143]",
    "Under Review": "bg-destructive text-destructive-foreground",
    Processing: "bg-muted text-foreground",
  };

  return (
    <span
      className={`inline-flex items-center justify-center h-[24px] px-[12px] rounded-button text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] ${styleMap[status]}`}
    >
      {status}
    </span>
  );
}

function SummaryCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex-1 bg-card border border-sidebar-border rounded-[var(--radius)] p-[24px] flex flex-col gap-[8px]">
      <span className="text-[length:var(--text-sm)] font-[number:var(--font-weight-normal)] text-muted-foreground">
        {label}
      </span>
      <span className="text-[length:var(--text-xl)] font-[number:var(--font-weight-medium)] text-card-foreground">
        {value}
      </span>
    </div>
  );
}

/* ============ Main Page ============ */

import { useBrandProfile } from "../BrandProfileContext";

export function PendingPage() {
  const { openBrandProfile } = useBrandProfile();

  return (
    <div className="flex flex-col gap-[30px] p-[32px]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-[length:var(--text-xl)] font-[number:var(--font-weight-medium)] text-card-foreground capitalize">Pending</h2>
      </div>

      {/* Summary Cards */}
      <div className="flex gap-[16px]">
        <SummaryCard label="Total Pending" value="$1,798.50" />
        <SummaryCard label="Pending Transactions" value="5" />
        <SummaryCard label="Avg. Clearing Time" value="15 days" />
      </div>

      {/* Table */}
      <div className="w-full">
        {/* Table Header */}
        <div className="flex border-b border-sidebar-border bg-card">
          {[
            "Brand",
            "Description",
            "Action Date",
            "Est. Clear Date",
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
        {pendingTransactions.map((row) => (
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
                {row.description}
              </span>
            </div>
            <div className="flex-1 flex items-center px-[8px] py-[16px] min-w-0">
              <span className="text-[length:var(--text-sm)] font-[number:var(--font-weight-normal)] text-card-foreground truncate">
                {row.actionDate}
              </span>
            </div>
            <div className="flex-1 flex items-center px-[8px] py-[16px] min-w-0">
              <span className="text-[length:var(--text-sm)] font-[number:var(--font-weight-normal)] text-card-foreground truncate">
                {row.estimatedClearDate}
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
        {pendingTransactions.length === 0 && (
          <div className="py-[48px] flex flex-col items-center gap-[8px] bg-card">
            <p className="text-muted-foreground">No pending transactions.</p>
          </div>
        )}
      </div>
    </div>
  );
}