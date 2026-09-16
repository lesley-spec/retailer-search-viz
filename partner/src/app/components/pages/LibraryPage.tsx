import { useState, useRef, useEffect } from "react";
import svgPaths from "../../../imports/svg-fl971odfo2";

/* ────────────── SVG icon helpers using imported Figma paths ────────────── */

function SearchIcon({ className = "size-[16px]" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 16 16">
      <path clipRule="evenodd" d={svgPaths.pb44c500} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}

function XIcon({ className = "size-[8px]" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 8.00012 8">
      <path clipRule="evenodd" d={svgPaths.p1823c000} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}

function HeartFilledIcon() {
  return (
    <svg className="size-[16px] shrink-0" fill="none" viewBox="0 0 16 16">
      <path d={svgPaths.pc48ae40} fill="var(--foreground)" />
    </svg>
  );
}

function ApproveFilledIcon() {
  return (
    <svg className="size-[16px] shrink-0" fill="none" viewBox="0 0 16 16">
      <path clipRule="evenodd" d={svgPaths.p32f7b00} fill="var(--foreground)" fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p33896e00} fill="var(--card)" fillRule="evenodd" />
    </svg>
  );
}

function UnpinnedIcon() {
  return (
    <svg className="size-[16px] shrink-0" fill="none" viewBox="0 0 16 16">
      <path clipRule="evenodd" d={svgPaths.p1caec100} fill="var(--sidebar-border)" fillRule="evenodd" />
      <path d={svgPaths.p28336d00} fill="var(--card)" />
    </svg>
  );
}

function TripleDotsIcon() {
  return (
    <svg className="size-[16px]" fill="none" viewBox="0 0 16 16">
      <path clipRule="evenodd" d={svgPaths.p2f8c8800} fill="currentColor" fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p938e400} fill="currentColor" fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p3c3700} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}

function TableViewIcon() {
  return (
    <svg className="size-[16px]" fill="none" viewBox="0 0 16 16">
      <path clipRule="evenodd" d={svgPaths.p367c6700} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}

/* ────────────── Data ────────────── */

interface ReportRow {
  id: number;
  name: string;
  description: string;
  categories: string[];
  pinned: boolean;
}

const FAVORITED_REPORTS = [
  { name: "Performance by Brand", categories: ["Performance", "+2"] },
  { name: "Performance by Day", categories: ["Performance"] },
  { name: "Performance by Post", categories: ["Performance"] },
  { name: "Benchmark Report", categories: ["Performance"] },
  { name: "Invoices by Brand", categories: ["Performance"] },
];

const ALL_REPORTS: ReportRow[] = [
  { id: 1, name: "Action Listing based on Clearing Date", description: "Shows listing of each action at the individual SKU level.", categories: ["Listing"], pinned: true },
  { id: 2, name: "Action Listing for a Paystub", description: "Displays data for each individual action that has been credited...", categories: ["Listing"], pinned: true },
  { id: 3, name: "Action Lookup by Action OID", description: "-", categories: ["Listing"], pinned: false },
  { id: 4, name: "Advanced Action Listing - Custom Permissions", description: "Weekly Dashboard", categories: ["Performance"], pinned: false },
  { id: 5, name: "Advertiser Contact List", description: "Show list of all Media Partners who have an active relationship...", categories: ["Performance"], pinned: true },
  { id: 6, name: "Call Conversion Listing", description: "Displays details for all ads that have ever been created.", categories: ["Performance"], pinned: false },
  { id: 7, name: "Call Funnel Report", description: "I dont like descriptions", categories: ["Performance"], pinned: true },
  { id: 8, name: "Call Listing", description: "Your text goes here", categories: ["Call"], pinned: true },
  { id: 9, name: "Campaign Performance by Post", description: "Shows multiple views of performance for your campaign.", categories: ["Performance"], pinned: false },
  { id: 10, name: "Cash Flow History Listing", description: "Shows a listing of all cash flows within the account.", categories: ["Performance"], pinned: true },
  { id: 11, name: "Alexander's Report", description: "Some Description", categories: ["Listing"], pinned: true },
];

const ALL_CATEGORIES = ["Listing", "Performance", "Call", "Built", "My Own Category"];

/* ────────────── Sub-components ────────────── */

function CategoryBadge({ label }: { label: string }) {
  return (
    <span className="bg-muted h-[24px] px-[16px] rounded-[var(--radius-button)] flex items-center font-['Sarabun',sans-serif] font-[number:var(--font-weight-normal)] text-[length:var(--text-sm)] leading-[15px] text-card-foreground whitespace-nowrap">
      {label}
    </span>
  );
}

function FilterPill({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <div className="bg-muted flex gap-[8px] h-[32px] items-center px-[16px] rounded-[var(--radius-button)]">
      <span className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-normal)] text-[length:var(--text-sm)] leading-[15px] text-card-foreground">
        {label}
      </span>
      <button onClick={onRemove} className="text-card-foreground cursor-pointer hover:text-muted-foreground transition-colors">
        <XIcon />
      </button>
    </div>
  );
}

function FavoritedCard({ name, categories }: { name: string; categories: string[] }) {
  return (
    <div className="flex-1 min-w-[160px] rounded-[var(--radius)] border border-sidebar-border p-[10px]">
      <div className="flex items-start justify-between w-full gap-[8px]">
        <div className="flex flex-col gap-[8px]">
          <span className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-[length:var(--text-base)] leading-[18px] text-card-foreground">
            {name}
          </span>
          <div className="flex gap-[8px] items-center">
            {categories.map((cat) => (
              <CategoryBadge key={cat} label={cat} />
            ))}
          </div>
        </div>
        <HeartFilledIcon />
      </div>
    </div>
  );
}

function RowActionMenu({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [onClose]);

  const items = ["Add to category", "Pin to nav", "Saves", "Schedules"];

  return (
    <div
      ref={ref}
      className="absolute right-0 top-full mt-[4px] bg-card rounded-[var(--radius)] border border-sidebar-border shadow-[var(--elevation-sm)] z-50 w-[160px] overflow-hidden"
    >
      {items.map((item, i) => (
        <button
          key={item}
          className={`w-full text-left px-[16px] py-[10px] font-['Sarabun',sans-serif] font-[number:var(--font-weight-normal)] text-[length:var(--text-base)] leading-[18px] text-card-foreground hover:bg-muted transition-colors cursor-pointer ${
            i === 0 ? "bg-sidebar" : ""
          }`}
          onClick={() => onClose()}
        >
          {item}
        </button>
      ))}
    </div>
  );
}

/* ────────────── Main Page ────────────── */

export function LibraryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>(["Performance", "My Own Category"]);
  const [showCategoryFilter, setShowCategoryFilter] = useState(false);
  const [selectAll, setSelectAll] = useState(false);
  const [hoveredRowId, setHoveredRowId] = useState<number | null>(null);
  const [menuOpenRowId, setMenuOpenRowId] = useState<number | null>(null);
  const filterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (filterRef.current && !filterRef.current.contains(e.target as Node)) setShowCategoryFilter(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const filteredReports = ALL_REPORTS.filter((r) => {
    const matchesSearch = searchQuery === "" || r.name.toLowerCase().includes(searchQuery.toLowerCase()) || r.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategories.length === 0 || r.categories.some((c) => selectedCategories.includes(c));
    return matchesSearch && matchesCategory;
  });

  function removeCategory(cat: string) {
    setSelectedCategories((prev) => prev.filter((c) => c !== cat));
  }

  function toggleCategory(cat: string) {
    setSelectedCategories((prev) => (prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]));
  }

  return (
    <div className="flex flex-col gap-[24px] p-[32px] w-full">
      {/* Title row */}
      <div className="flex items-center justify-between w-full">
        <h2 className="font-['Sarabun',sans-serif] text-[length:var(--text-xl)] font-[number:var(--font-weight-medium)] leading-[33px] text-card-foreground capitalize">
          Library
        </h2>
        <button className="bg-card border border-foreground rounded-[var(--radius-button)] h-[40px] px-[16px] font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-[length:var(--text-base)] leading-[18px] text-card-foreground hover:bg-muted transition-colors cursor-pointer">
          Manage Categories
        </button>
      </div>

      {/* Search + Category filter */}
      <div className="flex flex-col gap-[16px] w-full">
        <div className="flex flex-wrap gap-[10px] items-start">
          {/* Search input */}
          <div className="relative flex items-center gap-[8px] h-[40px] px-[8px] py-[7px] rounded-[var(--radius)] border border-sidebar-border w-[246px]">
            <span className="text-muted-foreground shrink-0">
              <SearchIcon />
            </span>
            <input
              type="text"
              placeholder="Search Name, Description"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent outline-none w-full font-['Sarabun',sans-serif] font-[number:var(--font-weight-normal)] text-[length:var(--text-base)] leading-[18px] text-card-foreground placeholder:text-muted-foreground"
            />
          </div>

          {/* Categories filter button */}
          <div className="relative" ref={filterRef}>
            <button
              onClick={() => setShowCategoryFilter(!showCategoryFilter)}
              className={`flex gap-[8px] items-center h-[40px] px-[16px] rounded-[var(--radius-button)] cursor-pointer transition-colors bg-card font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-[length:var(--text-base)] leading-[18px] ${
                selectedCategories.length > 0
                  ? "border-[1.5px] border-accent text-accent"
                  : "border border-sidebar-border text-card-foreground"
              }`}
            >
              <span>Categories</span>
              {selectedCategories.length > 0 && (
                <span className="font-[number:var(--font-weight-medium)] text-accent flex gap-[4px] items-center">
                  <span>·</span>
                  <span>{selectedCategories.length}</span>
                </span>
              )}
            </button>

            {showCategoryFilter && (
              <div className="absolute left-0 top-[44px] bg-card rounded-[var(--radius)] border border-sidebar-border shadow-[var(--elevation-sm)] z-50 w-[200px] overflow-hidden">
                {ALL_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    className="w-full text-left px-[16px] py-[10px] font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-card-foreground hover:bg-muted transition-colors cursor-pointer flex items-center gap-[8px]"
                    onClick={() => toggleCategory(cat)}
                  >
                    <div
                      className={`size-[16px] rounded-[var(--radius-checkbox)] border-[1.5px] flex items-center justify-center shrink-0 ${
                        selectedCategories.includes(cat) ? "bg-foreground border-foreground" : "border-muted-foreground"
                      }`}
                    >
                      {selectedCategories.includes(cat) && (
                        <svg className="size-[10px]" fill="none" viewBox="0 0 10 10">
                          <path d="M2 5L4.5 7.5L8 3" stroke="var(--primary-foreground)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                    </div>
                    <span className="font-[number:var(--font-weight-normal)]">{cat}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Active filter pills */}
        {selectedCategories.length > 0 && (
          <div className="flex gap-[10px] items-center flex-wrap">
            {selectedCategories.map((cat) => (
              <FilterPill key={cat} label={cat} onRemove={() => removeCategory(cat)} />
            ))}
          </div>
        )}
      </div>

      {/* Favorited section */}
      <div className="flex flex-col gap-[8px] w-full">
        <span className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-[16px] leading-[20px] text-card-foreground">
          Favorited
        </span>
        <div className="flex gap-[15px] w-full overflow-x-auto">
          {FAVORITED_REPORTS.map((report) => (
            <FavoritedCard key={report.name} name={report.name} categories={report.categories} />
          ))}
        </div>
      </div>

      {/* Table section */}
      <div className="flex flex-col gap-[8px] w-full">
        {/* Table actions */}
        <div className="flex items-center justify-between w-full">
          <div className="flex gap-[10px] items-center">
            <label className="flex gap-[8px] items-center cursor-pointer">
              <div
                className={`size-[16px] rounded-[var(--radius-checkbox)] border-[1.5px] flex items-center justify-center shrink-0 ${
                  selectAll ? "bg-foreground border-foreground" : "border-muted-foreground"
                }`}
                onClick={() => setSelectAll(!selectAll)}
              >
                {selectAll && (
                  <svg className="size-[10px]" fill="none" viewBox="0 0 10 10">
                    <path d="M2 5L4.5 7.5L8 3" stroke="var(--primary-foreground)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </div>
              <span className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-normal)] text-[length:var(--text-base)] leading-[18px] text-card-foreground">
                Select All
              </span>
            </label>
            <span className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-normal)] text-[length:var(--text-base)] leading-[16px] text-card-foreground">|</span>
            <span className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-normal)] text-[length:var(--text-base)] leading-[18px] text-card-foreground">
              {filteredReports.length} reports
            </span>
          </div>
          <button className="flex items-center justify-center size-[32px] rounded-full hover:bg-muted transition-colors cursor-pointer text-foreground">
            <TableViewIcon />
          </button>
        </div>

        {/* Data table */}
        <div className="w-full overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-muted">
                <th className="text-left p-[8px] font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-[length:var(--text-base)] leading-[18px] text-card-foreground h-[40px]">
                  Name
                </th>
                <th className="text-left p-[8px] font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-[length:var(--text-base)] leading-[18px] text-card-foreground h-[40px]">
                  Description
                </th>
                <th className="text-left p-[8px] font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-[length:var(--text-base)] leading-[18px] text-card-foreground h-[40px]">
                  Categories
                </th>
                <th className="text-left p-[8px] font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-[length:var(--text-base)] leading-[18px] text-card-foreground h-[40px] w-[81px]">
                  Pinned
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredReports.map((report) => (
                <tr
                  key={report.id}
                  className="border-b border-muted relative group"
                  onMouseEnter={() => setHoveredRowId(report.id)}
                  onMouseLeave={() => {
                    if (menuOpenRowId !== report.id) setHoveredRowId(null);
                  }}
                >
                  <td className="p-[8px] py-[16px] min-w-[200px]">
                    <span className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-[length:var(--text-sm)] leading-[15px] text-card-foreground">
                      {report.name}
                    </span>
                  </td>
                  <td className="p-[8px] py-[16px] min-w-[200px]">
                    <span className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-normal)] text-[length:var(--text-sm)] leading-[15px] text-card-foreground">
                      {report.description}
                    </span>
                  </td>
                  <td className="p-[8px] py-[16px]">
                    <div className="flex gap-[4px] items-center flex-wrap">
                      {report.categories.map((cat) => (
                        <CategoryBadge key={cat} label={cat} />
                      ))}
                    </div>
                  </td>
                  <td className="p-[8px] py-[16px] w-[81px]">
                    {report.pinned ? <ApproveFilledIcon /> : <UnpinnedIcon />}
                  </td>

                  {/* Hover actions overlay */}
                  {hoveredRowId === report.id && (
                    <td className="absolute right-0 top-0 bottom-0 flex items-center gap-[8px] px-[8px] bg-gradient-to-l from-card from-45% to-transparent pointer-events-auto">
                      <button className="bg-foreground text-primary-foreground rounded-[var(--radius-button)] h-[32px] px-[16px] font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-[length:var(--text-base)] leading-[18px] cursor-pointer hover:opacity-90 transition-opacity">
                        View
                      </button>
                      <div className="relative">
                        <button
                          onClick={() => setMenuOpenRowId(menuOpenRowId === report.id ? null : report.id)}
                          className="bg-card border border-foreground rounded-full size-[32px] flex items-center justify-center text-foreground cursor-pointer hover:bg-muted transition-colors"
                        >
                          <TripleDotsIcon />
                        </button>
                        {menuOpenRowId === report.id && (
                          <RowActionMenu
                            onClose={() => {
                              setMenuOpenRowId(null);
                              setHoveredRowId(null);
                            }}
                          />
                        )}
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
