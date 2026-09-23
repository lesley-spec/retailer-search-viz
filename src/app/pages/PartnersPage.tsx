import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import { ReportSearchInput, ReportFilterButton } from "../components/ReportPageShell";
import { Button } from "../components/ui/button";
import { PartnerSlideout } from "../components/PartnerSlideout.v2";

import avatar1 from "../../assets/my-partners/avatar-1.jpg";
import avatar2 from "../../assets/my-partners/avatar-2.jpg";
import avatar3 from "../../assets/my-partners/avatar-3.jpg";
import avatar4 from "../../assets/my-partners/avatar-4.jpg";
import iconBarChart from "../../assets/my-partners/bar-chart.svg";
import iconTripleDots from "../../assets/my-partners/triple-dots.svg";
import iconShowHide from "../../assets/my-partners/show-hide.svg";
import iconXMark from "../../assets/my-partners/x-mark.svg";
import iconApproved from "../../assets/my-partners/status-approved.svg";

type PartnerRow = {
  id: string;
  name: string;
  meta: string;
  avatar?: string;
  initials?: string;
  directPartner: boolean;
  groups: string[];
  extraGroups: number;
  contracts: string[];
  dateJoined: string;
  lastActivity: string;
  tenure: string;
  status: "active" | "expired" | "suspended";
};

type FilterKey = "groups" | "contract" | "terms" | "custom";

const PARTNERS: PartnerRow[] = [
  {
    id: "p1",
    name: "Christine Chun",
    meta: "10002 · New York",
    avatar: avatar1,
    directPartner: false,
    groups: ["Instagram Social Insights"],
    extraGroups: 2,
    contracts: ["Public Terms 2023"],
    dateJoined: "September 21, 2024",
    lastActivity: "Changed prospect stage Aug 9, 2024",
    tenure: "4 years",
    status: "active",
  },
  {
    id: "p2",
    name: "Taryn Whiteaker",
    meta: "10002 · California",
    avatar: avatar2,
    directPartner: false,
    groups: ["Instagram Social Insights"],
    extraGroups: 2,
    contracts: ["Online Sale 2%"],
    dateJoined: "September 21, 2024",
    lastActivity: "Changed prospect stage Aug 9, 2024",
    tenure: "1 year",
    status: "active",
  },
  {
    id: "p3",
    name: "Johnny Davis",
    meta: "10002 · Florida",
    initials: "JD",
    directPartner: true,
    groups: ["Onboard: Winter 2025"],
    extraGroups: 2,
    contracts: ["1% Terms"],
    dateJoined: "September 21, 2024",
    lastActivity: "—",
    tenure: "2 weeks",
    status: "active",
  },
  {
    id: "p4",
    name: "This Organic Girl LLC",
    meta: "10002 · London",
    avatar: avatar3,
    directPartner: false,
    groups: ["Photographer"],
    extraGroups: 2,
    contracts: ["Public Terms 2023", "Online Sale 2%"],
    dateJoined: "September 21, 2024",
    lastActivity: "—",
    tenure: "—",
    status: "active",
  },
  {
    id: "p5",
    name: "Jonathan Peter",
    meta: "10002 · Paris",
    avatar: avatar4,
    directPartner: true,
    groups: ["Fall Influencers"],
    extraGroups: 2,
    contracts: ["2.5%"],
    dateJoined: "September 21, 2024",
    lastActivity: "—",
    tenure: "—",
    status: "active",
  },
];

/** Matches live New My Partners row [More] menu (help.impact.com). */
const ROW_MORE_ACTIONS = [
  "Contract",
  "Tracking",
  "Invite to my campaign",
  "Invite to my survey",
  "Partner Integration",
  "Client Cost Settings",
  "Compliance Settings",
  "Account Manager",
  "Manage Account Links",
  "Message",
] as const;

const FILTER_OPTIONS: Record<FilterKey, { label: string; options: string[] }> = {
  groups: {
    label: "Groups",
    options: [
      "Instagram Social Insights",
      "Onboard: Winter 2025",
      "Photographer",
      "Fall Influencers",
    ],
  },
  contract: {
    label: "Contract",
    options: ["Public Terms 2023", "Online Sale 2%", "1% Terms", "2.5%"],
  },
  terms: {
    label: "Terms Updates",
    options: ["Pending proposals", "Recently expired", "No updates"],
  },
  custom: {
    label: "Custom Fields",
    options: ["Tenure answered", "Tenure blank"],
  },
};

function GroupPill({ label }: { label: string }) {
  return (
    <span
      className="inline-flex max-w-full items-center truncate rounded-[4px] px-[8px] py-[2px] font-['Sarabun',sans-serif]"
      style={{
        background: "var(--muted)",
        color: "var(--foreground)",
        fontSize: 12,
        fontWeight: 600,
        lineHeight: "18px",
      }}
      title={label}
    >
      {label}
    </span>
  );
}

function Avatar({ row }: { row: PartnerRow }) {
  if (row.avatar) {
    return (
      <img
        src={row.avatar}
        alt=""
        width={40}
        height={40}
        className="size-[40px] shrink-0 rounded-full object-cover"
      />
    );
  }
  return (
    <div
      className="flex size-[40px] shrink-0 items-center justify-center rounded-full font-['Sarabun',sans-serif]"
      style={{
        background: "var(--muted)",
        color: "var(--foreground)",
        fontSize: 14,
        fontWeight: 700,
      }}
      aria-hidden
    >
      {row.initials ?? row.name.slice(0, 2).toUpperCase()}
    </div>
  );
}

function FilterMenu({
  open,
  onClose,
  options,
  selected,
  onToggle,
}: {
  open: boolean;
  onClose: () => void;
  options: string[];
  selected: Set<string>;
  onToggle: (value: string) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      ref={ref}
      className="absolute left-0 top-[44px] z-30 min-w-[220px] overflow-hidden bg-card py-[8px] shadow-[var(--elevation-sm)]"
      style={{
        borderRadius: "var(--radius)",
        border: "1px solid var(--border-default)",
      }}
      role="listbox"
    >
      {options.map((opt) => {
        const checked = selected.has(opt);
        return (
          <button
            key={opt}
            type="button"
            role="option"
            aria-selected={checked}
            className="flex w-full items-center gap-[10px] px-[16px] py-[8px] text-left font-['Sarabun',sans-serif] text-foreground hover:bg-[var(--background-hover)]"
            style={{ fontSize: 14, lineHeight: "18px" }}
            onClick={() => onToggle(opt)}
          >
            <input
              type="checkbox"
              readOnly
              checked={checked}
              className="pointer-events-none size-[16px] accent-[var(--button-primary,#1D66DE)]"
              tabIndex={-1}
            />
            {opt}
          </button>
        );
      })}
    </div>
  );
}

function PartnerRowHoverActions({
  menuOpen,
  onToggleMenu,
  onCloseMenu,
}: {
  menuOpen: boolean;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
}) {
  const navigate = useNavigate();
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onDoc = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) onCloseMenu();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseMenu();
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen, onCloseMenu]);

  return (
    <div
      className={`absolute inset-y-0 right-0 z-10 flex items-center justify-end gap-[8px] px-[12px] transition-opacity ${
        menuOpen
          ? "opacity-100"
          : "opacity-0 group-hover:opacity-100 focus-within:opacity-100"
      }`}
      style={{
        background:
          "linear-gradient(to left, var(--background-hover) 55%, color-mix(in srgb, var(--background-hover) 0%, transparent) 100%)",
        minWidth: "220px",
      }}
    >
      <Button
        size="sm"
        className="h-[32px] rounded-button px-[16px]"
        onClick={() => navigate(`/reports/performance/by-partner`)}
      >
        Performance
      </Button>
      <div className="relative" ref={menuRef}>
        <button
          type="button"
          aria-label="More actions"
          aria-expanded={menuOpen}
          className="inline-flex size-[32px] items-center justify-center rounded-button"
          style={{
            border: "1px solid var(--border-default)",
            background: "var(--background-on-surface)",
          }}
          onClick={onToggleMenu}
        >
          <img src={iconTripleDots} alt="" width={16} height={16} className="block dark:invert" />
        </button>
        {menuOpen && (
          <div
            className="absolute right-0 top-[36px] z-20 max-h-[320px] min-w-[220px] overflow-y-auto bg-card py-[8px] shadow-[var(--elevation-sm)]"
            style={{
              borderRadius: "var(--radius)",
              border: "1px solid var(--border-default)",
            }}
          >
            {ROW_MORE_ACTIONS.map((item) => (
              <button
                key={item}
                type="button"
                className="block w-full px-[16px] py-[8px] text-left font-['Sarabun',sans-serif] text-foreground hover:bg-[var(--background-hover)]"
                style={{ fontSize: 14, lineHeight: "18px" }}
                onClick={onCloseMenu}
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * My Partners — from Figma DataViz Reporting + live demo parity
 * https://www.figma.com/design/i4A9HaitFCwAd1hx9cYdpm/DataViz---Reporting---2?node-id=9963-33182
 * Live: #fqe__status=active → Contract stage Active chip; row hover → Performance + More
 */
export function PartnersPage() {
  const [search, setSearch] = useState("");
  /** Matches demo hash fqe__status=active */
  const [contractStageActive, setContractStageActive] = useState(true);
  const [openFilter, setOpenFilter] = useState<FilterKey | null>(null);
  const [selectedFilters, setSelectedFilters] = useState<Record<FilterKey, Set<string>>>({
    groups: new Set(),
    contract: new Set(),
    terms: new Set(),
    custom: new Set(),
  });
  const [selected, setSelected] = useState<Set<string>>(
    () => new Set(PARTNERS.map((p) => p.id)),
  );
  const [menuOpenId, setMenuOpenId] = useState<string | null>(null);
  const [slideoutName, setSlideoutName] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PARTNERS.filter((p) => {
      if (contractStageActive && p.status !== "active") return false;
      if (q) {
        const hit =
          p.name.toLowerCase().includes(q) ||
          p.meta.toLowerCase().includes(q) ||
          p.id.toLowerCase().includes(q);
        if (!hit) return false;
      }
      if (selectedFilters.groups.size > 0) {
        if (!p.groups.some((g) => selectedFilters.groups.has(g))) return false;
      }
      if (selectedFilters.contract.size > 0) {
        if (!p.contracts.some((c) => selectedFilters.contract.has(c))) return false;
      }
      return true;
    });
  }, [search, contractStageActive, selectedFilters]);

  const hasFilters =
    search.trim().length > 0 ||
    contractStageActive ||
    Object.values(selectedFilters).some((s) => s.size > 0);

  const clearAll = () => {
    setSearch("");
    setContractStageActive(false);
    setSelectedFilters({
      groups: new Set(),
      contract: new Set(),
      terms: new Set(),
      custom: new Set(),
    });
    setOpenFilter(null);
  };

  const toggleFilterValue = (key: FilterKey, value: string) => {
    setSelectedFilters((prev) => {
      const next = new Set(prev[key]);
      if (next.has(value)) next.delete(value);
      else next.add(value);
      return { ...prev, [key]: next };
    });
  };

  const clearFilterKey = (key: FilterKey) => {
    setSelectedFilters((prev) => ({ ...prev, [key]: new Set() }));
    setOpenFilter(null);
  };

  const allVisibleSelected =
    filtered.length > 0 && filtered.every((p) => selected.has(p.id));

  const toggleAll = () => {
    if (allVisibleSelected) {
      setSelected((prev) => {
        const next = new Set(prev);
        filtered.forEach((p) => next.delete(p.id));
        return next;
      });
    } else {
      setSelected((prev) => {
        const next = new Set(prev);
        filtered.forEach((p) => next.add(p.id));
        return next;
      });
    }
  };

  const toggleOne = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const selectedCount = filtered.filter((p) => selected.has(p.id)).length;
  const partnerNames = PARTNERS.map((p) => p.name);

  return (
    <div className="flex w-full flex-col gap-[24px] px-[32px] py-[32px]">
      {/* Header */}
      <div className="flex w-full items-start justify-between gap-[16px]">
        <div className="min-w-0">
          <h1
            className="text-foreground font-['Sarabun',sans-serif]"
            style={{ fontWeight: 700, fontSize: "26px", lineHeight: "33px" }}
          >
            My partners
          </h1>
          <p
            className="mt-[4px] font-['Sarabun',sans-serif] text-muted-foreground"
            style={{ fontSize: 14, lineHeight: "18px" }}
          >
            Default View
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-[16px]">
          <button
            type="button"
            className="font-['Sarabun',sans-serif] text-accent hover:underline"
            style={{ fontSize: 14, fontWeight: 600, lineHeight: "18px" }}
          >
            Download Partner Email List
          </button>
          <button
            type="button"
            className="font-['Sarabun',sans-serif] text-accent hover:underline"
            style={{ fontSize: 14, fontWeight: 600, lineHeight: "18px" }}
          >
            Bulk Edit
          </button>
          <button
            type="button"
            aria-label="Partner insights"
            className="inline-flex size-[40px] items-center justify-center rounded-full"
            style={{ background: "var(--button-primary, #1D66DE)" }}
          >
            <img src={iconBarChart} alt="" width={16} height={16} className="block" />
          </button>
        </div>
      </div>

      {/* Filters — independent chips like live FQE (not exclusive radios) */}
      <div className="flex w-full flex-wrap items-center gap-[8px]">
        <ReportSearchInput
          value={search}
          onChange={setSearch}
          placeholder="Name, ID, URL"
          width="246px"
        />

        {/* Contract stage: Active — mirrors #fqe__status=active */}
        <ReportFilterButton
          active={contractStageActive}
          aria-pressed={contractStageActive}
          onClick={() => setContractStageActive((v) => !v)}
        >
          Active
          {contractStageActive && (
            <span
              role="button"
              tabIndex={0}
              aria-label="Clear Active filter"
              className="inline-flex size-[16px] items-center justify-center rounded-full"
              style={{ background: "color-mix(in srgb, var(--filter-text-active) 16%, transparent)" }}
              onClick={(e) => {
                e.stopPropagation();
                setContractStageActive(false);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  e.stopPropagation();
                  setContractStageActive(false);
                }
              }}
            >
              <img src={iconXMark} alt="" width={10} height={10} className="block opacity-80" />
            </span>
          )}
        </ReportFilterButton>

        {(Object.keys(FILTER_OPTIONS) as FilterKey[]).map((key) => {
          const meta = FILTER_OPTIONS[key];
          const count = selectedFilters[key].size;
          const isOpen = openFilter === key;
          const isActive = count > 0;
          return (
            <div key={key} className="relative">
              <ReportFilterButton
                active={isActive}
                open={isOpen}
                aria-expanded={isOpen}
                aria-haspopup="listbox"
                onClick={() => setOpenFilter((cur) => (cur === key ? null : key))}
              >
                {meta.label}
                {count > 0 && (
                  <span
                    className="inline-flex items-center gap-[4px]"
                    style={{ color: "var(--filter-text-active)" }}
                  >
                    · {count}
                    <span
                      role="button"
                      tabIndex={0}
                      aria-label={`Clear ${meta.label} filter`}
                      className="inline-flex size-[16px] items-center justify-center rounded-full"
                      style={{
                        background:
                          "color-mix(in srgb, var(--filter-text-active) 16%, transparent)",
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        clearFilterKey(key);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          e.stopPropagation();
                          clearFilterKey(key);
                        }
                      }}
                    >
                      <img
                        src={iconXMark}
                        alt=""
                        width={10}
                        height={10}
                        className="block opacity-80"
                      />
                    </span>
                  </span>
                )}
              </ReportFilterButton>
              <FilterMenu
                open={isOpen}
                onClose={() => setOpenFilter(null)}
                options={meta.options}
                selected={selectedFilters[key]}
                onToggle={(v) => toggleFilterValue(key, v)}
              />
            </div>
          );
        })}

        <button
          type="button"
          aria-label="More filters"
          className="report-filter-btn inline-flex size-[40px] items-center justify-center"
          style={{
            borderRadius: "var(--radius-button)",
            background: "var(--filter-background-default)",
            border: "1px solid var(--filter-border-default)",
          }}
        >
          <img src={iconTripleDots} alt="" width={16} height={16} className="block dark:invert" />
        </button>

        {hasFilters && (
          <button
            type="button"
            className="ml-auto font-['Sarabun',sans-serif] text-accent hover:underline"
            style={{ fontSize: 14, fontWeight: 600, lineHeight: "18px" }}
            onClick={clearAll}
          >
            Clear All
          </button>
        )}
      </div>

      {/* Selection bar */}
      <div className="flex w-full items-center justify-between gap-[12px]">
        <div
          className="font-['Sarabun',sans-serif] text-muted-foreground"
          style={{ fontSize: 14, lineHeight: "18px" }}
        >
          <span className="text-foreground" style={{ fontWeight: 600 }}>
            {selectedCount} rows selected
          </span>
          <span className="mx-[8px]">|</span>
          <span>{filtered.length} rows</span>
        </div>
        <button
          type="button"
          aria-label="Show or hide columns"
          className="inline-flex size-[32px] items-center justify-center rounded-[6px] hover:bg-muted"
        >
          <img src={iconShowHide} alt="" width={16} height={16} className="block dark:invert" />
        </button>
      </div>

      {/* Table */}
      <div
        className="w-full overflow-x-auto"
        style={{
          borderRadius: "var(--card-radius, 8px)",
          border: "1px solid var(--border-default)",
          background: "var(--background-on-surface)",
        }}
      >
        <table className="w-full min-w-[1100px] border-collapse font-['Sarabun',sans-serif]">
          <thead>
            <tr style={{ borderBottom: "1px solid var(--border-default)" }}>
              <th className="w-[48px] px-[12px] py-[12px] text-left">
                <input
                  type="checkbox"
                  checked={allVisibleSelected}
                  onChange={toggleAll}
                  aria-label="Select all partners"
                  className="size-[16px] accent-[var(--button-primary,#1D66DE)]"
                />
              </th>
              {(
                [
                  "Name",
                  "Direct Partner",
                  "Groups",
                  "Contract",
                  "Date Joined",
                  "Last Activity",
                  "How long have you been using impact.com?",
                ] as const
              ).map((h) => (
                <th
                  key={h}
                  className="px-[12px] py-[12px] text-left text-foreground"
                  style={{ fontSize: 12, fontWeight: 600, lineHeight: "16px" }}
                >
                  {h}
                </th>
              ))}
              <th className="w-[48px]" aria-hidden />
            </tr>
          </thead>
          <tbody>
            {filtered.map((row) => {
              const rowHoverBg =
                menuOpenId === row.id ? { background: "var(--background-hover)" } : undefined;
              const cellHover =
                "px-[12px] py-[14px] align-middle transition-colors group-hover:bg-[var(--background-hover)]";
              return (
              <tr
                key={row.id}
                className="group relative"
                style={{ borderTop: "1px solid var(--border-default)" }}
              >
                <td className={cellHover} style={rowHoverBg}>
                  <input
                    type="checkbox"
                    checked={selected.has(row.id)}
                    onChange={() => toggleOne(row.id)}
                    aria-label={`Select ${row.name}`}
                    className="size-[16px] accent-[var(--button-primary,#1D66DE)]"
                  />
                </td>
                <td className={cellHover} style={rowHoverBg}>
                  <button
                    type="button"
                    className="flex w-full items-center gap-[12px] text-left"
                    onClick={() => setSlideoutName(row.name)}
                  >
                    <Avatar row={row} />
                    <div className="min-w-0">
                      <div
                        className="truncate text-accent hover:underline"
                        style={{ fontSize: 14, fontWeight: 600, lineHeight: "18px" }}
                      >
                        {row.name}
                      </div>
                      <div
                        className="truncate text-muted-foreground"
                        style={{ fontSize: 12, lineHeight: "16px" }}
                      >
                        {row.meta}
                      </div>
                    </div>
                  </button>
                </td>
                <td className={cellHover} style={rowHoverBg}>
                  <img
                    src={row.directPartner ? iconApproved : iconXMark}
                    alt={row.directPartner ? "Yes" : "No"}
                    width={20}
                    height={20}
                    className="block"
                  />
                </td>
                <td className={cellHover} style={rowHoverBg}>
                  <div className="flex flex-wrap items-center gap-[6px]">
                    {row.groups.map((g) => (
                      <GroupPill key={g} label={g} />
                    ))}
                    {row.extraGroups > 0 && <GroupPill label={`+${row.extraGroups}`} />}
                  </div>
                </td>
                <td className={cellHover} style={rowHoverBg}>
                  <div className="flex flex-col gap-[2px]">
                    {row.contracts.map((c) => (
                      <div
                        key={c}
                        className="text-foreground"
                        style={{ fontSize: 14, lineHeight: "18px" }}
                      >
                        {c}
                      </div>
                    ))}
                  </div>
                </td>
                <td
                  className={`${cellHover} text-foreground`}
                  style={{
                    fontSize: 14,
                    lineHeight: "18px",
                    whiteSpace: "nowrap",
                    ...rowHoverBg,
                  }}
                >
                  {row.dateJoined}
                </td>
                <td
                  className={`max-w-[200px] ${cellHover} text-foreground`}
                  style={{ fontSize: 14, lineHeight: "18px", ...rowHoverBg }}
                >
                  {row.lastActivity}
                </td>
                <td
                  className={`${cellHover} text-foreground`}
                  style={{
                    fontSize: 14,
                    lineHeight: "18px",
                    whiteSpace: "nowrap",
                    ...rowHoverBg,
                  }}
                >
                  {row.tenure}
                </td>
                <td
                  className="relative w-[48px] p-0 align-middle transition-colors group-hover:bg-[var(--background-hover)]"
                  style={rowHoverBg}
                >
                  <PartnerRowHoverActions
                    menuOpen={menuOpenId === row.id}
                    onToggleMenu={() =>
                      setMenuOpenId((id) => (id === row.id ? null : row.id))
                    }
                    onCloseMenu={() => setMenuOpenId(null)}
                  />
                </td>
              </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <p className="m-0 font-['Sarabun',sans-serif] text-muted-foreground" style={{ fontSize: 12 }}>
        TVR insight mock:{" "}
        <Link to="/reports/tvr-view-performance" className="text-accent underline">
          My Creators → View Performance
        </Link>
      </p>

      <PartnerSlideout
        partnerName={slideoutName ?? ""}
        partnerNames={partnerNames}
        open={slideoutName != null}
        onClose={() => setSlideoutName(null)}
        onNavigate={(name) => setSlideoutName(name)}
      />
    </div>
  );
}
