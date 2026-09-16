import { useNavigate } from "react-router";
import { useBrandProfile } from "../BrandProfileContext";

/* ============ Types ============ */

interface BalanceEntry {
  id: string;
  description: string;
  brand: string;
  date: string;
  type: string;
  amount: string;
  isCredit: boolean;
}

/* ============ Mock Data ============ */

const balanceEntries: BalanceEntry[] = [
  {
    id: "1",
    description: "Commission Payout",
    brand: "Marriot Bonvoy",
    date: "Jun 4, 2025",
    type: "Commission",
    amount: "$1,200.00",
    isCredit: true,
  },
  {
    id: "2",
    description: "Withdrawal to Bank",
    brand: "—",
    date: "Jun 2, 2025",
    type: "Withdrawal",
    amount: "-$500.00",
    isCredit: false,
  },
  {
    id: "3",
    description: "Bonus Payment",
    brand: "Nike",
    date: "May 28, 2025",
    type: "Bonus",
    amount: "$350.00",
    isCredit: true,
  },
  {
    id: "4",
    description: "Commission Payout",
    brand: "Adidas",
    date: "May 25, 2025",
    type: "Commission",
    amount: "$890.00",
    isCredit: true,
  },
  {
    id: "5",
    description: "Withdrawal to Bank",
    brand: "—",
    date: "May 20, 2025",
    type: "Withdrawal",
    amount: "-$1,000.00",
    isCredit: false,
  },
];

/* ============ Sub-components ============ */

function SummaryCard({
  label,
  value,
  accent = false,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className="flex-1 bg-card border border-sidebar-border rounded-[var(--radius)] p-[24px] flex flex-col gap-[8px]">
      <span className="text-[length:var(--text-sm)] font-[number:var(--font-weight-normal)] text-muted-foreground">
        {label}
      </span>
      <span
        className={`text-[length:var(--text-xl)] font-[number:var(--font-weight-medium)] ${
          accent ? "text-accent" : "text-card-foreground"
        }`}
      >
        {value}
      </span>
    </div>
  );
}

/* ============ Main Page ============ */

export function BalancePage() {
  const navigate = useNavigate();
  const { openBrandProfile } = useBrandProfile();

  return (
    <div className="flex flex-col gap-[30px] p-[32px]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-[length:var(--text-xl)] font-[number:var(--font-weight-medium)] text-card-foreground capitalize">Balance</h2>
        <button
          onClick={() => navigate("/payments/create")}
          className="bg-accent text-accent-foreground h-[40px] px-[16px] rounded-button flex items-center cursor-pointer hover:opacity-90 transition-opacity"
        >
          <span className="text-[length:var(--text-base)] font-[number:var(--font-weight-medium)]">
            Withdraw Funds
          </span>
        </button>
      </div>

      {/* Summary Cards */}
      <div className="flex gap-[16px]">
        <SummaryCard label="Available Balance" value="$4,435.00" accent />
        <SummaryCard label="Pending Balance" value="$1,250.00" />
        <SummaryCard label="Total Earned (Lifetime)" value="$28,740.00" />
      </div>

      {/* Recent Activity Table */}
      <div className="flex flex-col gap-[16px]">
        <h3 className="text-card-foreground">Recent Activity</h3>

        <div className="w-full">
          {/* Table Header */}
          <div className="flex border-b border-sidebar-border bg-card">
            {["Description", "Brand", "Date", "Type", "Amount"].map((col) => (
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
          {balanceEntries.map((row) => (
            <div
              key={row.id}
              className={`flex border-b border-sidebar-border bg-card hover:bg-muted/30 transition-colors ${row.brand !== "—" ? "cursor-pointer" : ""}`}
              onClick={() => {
                if (row.brand !== "—") openBrandProfile({ name: row.brand });
              }}
            >
              <div className="flex-1 flex items-center px-[8px] py-[16px] min-w-0">
                <span className="text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] text-card-foreground truncate">
                  {row.description}
                </span>
              </div>
              <div className="flex-1 flex items-center px-[8px] py-[16px] min-w-0">
                <span className="text-[length:var(--text-sm)] font-[number:var(--font-weight-normal)] text-card-foreground truncate">
                  {row.brand}
                </span>
              </div>
              <div className="flex-1 flex items-center px-[8px] py-[16px] min-w-0">
                <span className="text-[length:var(--text-sm)] font-[number:var(--font-weight-normal)] text-card-foreground truncate">
                  {row.date}
                </span>
              </div>
              <div className="flex-1 flex items-center px-[8px] py-[16px] min-w-0">
                <span className="text-[length:var(--text-sm)] font-[number:var(--font-weight-normal)] text-card-foreground truncate">
                  {row.type}
                </span>
              </div>
              <div className="flex-1 flex items-center px-[8px] py-[16px] min-w-0">
                <span
                  className={`text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] truncate ${
                    row.isCredit ? "text-[#275143]" : "text-destructive-foreground"
                  }`}
                >
                  {row.amount}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}