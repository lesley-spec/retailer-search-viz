import { type ComponentProps, type CSSProperties, type ReactNode } from "react";
import { Link } from "react-router";

/* ─── Shared tokens for all report pages ─── */

const TOOLTIP_STYLE = {
  background: "var(--card)",
  border: "1px solid var(--border)",
  borderRadius: "var(--radius)",
  fontFamily: "'Sarabun', sans-serif",
  fontSize: "12px",
  boxShadow: "var(--elevation-sm)",
};

const AXIS_TICK = {
  fill: "var(--muted-foreground)",
  fontFamily: "'Sarabun', sans-serif",
  fontSize: 11,
};

/* Export chart tokens so pages can import them */
export const chartTokens = {
  tooltipStyle: TOOLTIP_STYLE,
  tooltipLabelStyle: { color: "var(--foreground)", fontWeight: 600, fontFamily: "'Sarabun', sans-serif" },
  tooltipItemStyle: { color: "var(--foreground)", fontFamily: "'Sarabun', sans-serif" },
  axisTick: AXIS_TICK,
  axisLine: { stroke: "var(--border)" },
  gridStroke: "var(--border)",
  gridDash: "3 3",
  legendStyle: { fontFamily: "'Sarabun', sans-serif", fontSize: "11px", color: "var(--muted-foreground)" },
  /** Styleguide V2 reporting chart roles: primary / secondary / tertiary
   *  Figma DataViz—Reporting—1 · 6713:36653 (#0077DB / #D73184 / #ECB41A) */
  series: [
    "var(--reporting-primary)",
    "var(--reporting-secondary)",
    "var(--reporting-tertiary)",
    "var(--chart-4)",
    "var(--chart-2)",
  ],
  primary: "var(--reporting-primary)",
  secondary: "var(--reporting-secondary)",
  tertiary: "var(--reporting-tertiary)",
  accent: "var(--reporting-primary)",
  success: "var(--success-default)",
  successBg: "var(--success-bg)",
  successBorder: "var(--success-border)",
  error: "var(--error-default)",
  errorBg: "var(--error-bg)",
  errorBorder: "var(--error-border)",
  caution: "var(--caution)",
  cautionBg: "var(--caution-bg)",
};

/* ─── Search Input (styleguide: border-interactive, 8px radius, 40px) ─── */
export function ReportSearchInput({
  value,
  onChange,
  placeholder = "Search...",
  width = "246px",
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  width?: string;
}) {
  return (
    <div
      className="flex h-[40px] items-center gap-[8px] px-[12px]"
      style={{
        borderRadius: "var(--radius)",
        border: "1px solid var(--border-interactive)",
        width,
        background: "transparent",
      }}
    >
      <svg className="size-[16px] shrink-0" fill="none" viewBox="0 0 16 16" aria-hidden>
        <circle cx="7" cy="7" r="5.5" stroke="var(--icon-default)" strokeWidth="1.5" />
        <path d="M11 11L14.5 14.5" stroke="var(--icon-default)" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <input
        className="min-w-0 flex-1 bg-transparent outline-none font-['Sarabun',sans-serif] text-foreground placeholder:text-[color:var(--text-subdued)]"
        style={{ fontSize: "14px", fontWeight: 400, lineHeight: "18px" }}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

/* ─── Filter Button — Styleguide V2 color/filter/* (pill, filled) ─── */
export function ReportFilterButton({
  children,
  className = "",
  active = false,
  open = false,
  style,
  ...props
}: ComponentProps<"button"> & { active?: boolean; open?: boolean }) {
  const isActive = active || open;
  return (
    <button
      type="button"
      data-active={isActive ? "true" : "false"}
      className={`report-filter-btn inline-flex h-[40px] shrink-0 items-center gap-[8px] px-[16px] font-['Sarabun',sans-serif] transition-colors ${className}`}
      {...props}
      style={{
        ...style,
        borderRadius: "var(--radius-button)",
        border: isActive
          ? "1px solid var(--filter-border-active)"
          : "1px solid var(--filter-border-default)",
        background: isActive
          ? "var(--filter-background-active)"
          : "var(--filter-background-default)",
        color: isActive ? "var(--filter-text-active)" : "var(--filter-text-default)",
        fontSize: "14px",
        fontWeight: 600,
        lineHeight: "18px",
      }}
    >
      {children}
    </button>
  );
}

export function ReportSelect({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div className="relative inline-flex h-[40px] shrink-0 items-center">
      <select
        className="h-[40px] cursor-pointer appearance-none pr-[36px] pl-[16px] font-['Sarabun',sans-serif] outline-none"
        style={{
          borderRadius: "var(--radius-button)",
          border: "1px solid var(--filter-border-default)",
          background: "var(--filter-background-default)",
          color: "var(--filter-text-default)",
          fontSize: "14px",
          fontWeight: 600,
          lineHeight: "18px",
        }}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <svg
        className="pointer-events-none absolute right-[14px] size-[12px]"
        viewBox="0 0 12 12"
        fill="none"
        aria-hidden
      >
        <path
          d="M2.5 4.5L6 8L9.5 4.5"
          stroke="var(--filter-text-default)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

/* ─── Stat Card ─── */
export function StatCard({
  label,
  value,
  accentColor,
}: {
  label: string;
  value: string;
  accentColor?: string;
}) {
  return (
    <div
      className="flex-1 flex flex-col gap-[6px] p-[16px] relative overflow-hidden"
      style={surfaceCardStyle}
    >
      {accentColor && (
        <span
          className="absolute left-0 top-0 bottom-0 w-[3px]"
          style={{ background: accentColor, borderRadius: "var(--radius) 0 0 var(--radius)" }}
        />
      )}
      <span className="text-foreground" style={widgetTitleStyle}>
        {label}
      </span>
      <span
        className="font-['Sarabun',sans-serif] text-foreground"
        style={{ fontSize: "var(--text-lg)", fontWeight: 700, lineHeight: "1.3" }}
      >
        {value}
      </span>
    </div>
  );
}

/* ─── Status Badge ─── */
export function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, { bg: string; text: string }> = {
    Active: { bg: "var(--positive-bg)", text: "var(--positive)" },
    Paused: { bg: "var(--muted)", text: "var(--muted-foreground)" },
    Pending: { bg: "var(--caution-bg)", text: "var(--caution)" },
  };
  const s = styles[status] || styles.Active;
  return (
    <span
      className="inline-flex items-center px-[10px] h-[22px] font-['Sarabun',sans-serif]"
      style={{
        borderRadius: "var(--radius-button)",
        fontSize: "var(--text-sm)",
        fontWeight: 600,
        lineHeight: "1",
        background: s.bg,
        color: s.text,
      }}
    >
      {status}
    </span>
  );
}

/* ─── Chart Card Wrapper ─── */

/** Styleguide V2 Secondary Field Label — use for all report widget titles */
export const widgetTitleStyle: CSSProperties = {
  fontFamily: "var(--typography-font-family-font-family, Sarabun), Sarabun, sans-serif",
  fontSize: "var(--typography-font-size-secondary-field-label, 14px)",
  fontStyle: "normal",
  fontWeight: 600,
  lineHeight: "var(--typography-line-height-secondary-field-label, 18px)",
};

/**
 * Styleguide V2 surface card chrome (Widget Selection Card / Design Tokens):
 * fill background-on-surface, stroke border-default, radius card-radius (8). No drop shadow.
 */
export const surfaceCardStyle: CSSProperties = {
  background: "var(--background-on-surface)",
  border: "1px solid var(--border-default)",
  borderRadius: "var(--card-radius, var(--radius))",
  boxShadow: "var(--elevation-card)",
};

export function ChartCard({
  title,
  children,
  actions,
}: {
  title: string;
  children: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <div className="w-full" style={surfaceCardStyle}>
      <div
        className="flex items-center justify-between px-[20px] py-[14px]"
        style={{ borderBottom: "1px solid var(--border)" }}
      >
        <span className="text-foreground" style={widgetTitleStyle}>
          {title}
        </span>
        {actions}
      </div>
      <div className="px-[20px] py-[16px]">{children}</div>
    </div>
  );
}

/* ─── Table Wrapper ─── */
export function ReportTableCard({
  title,
  count,
  countLabel,
  children,
}: {
  title: string;
  count?: number;
  countLabel?: string;
  children: ReactNode;
}) {
  return (
    <div className="w-full overflow-hidden">
      <div
        className="flex items-center justify-between px-[20px] py-[14px]"
        style={{ borderBottom: "1px solid var(--border)" }}
      >
        <span className="text-foreground" style={widgetTitleStyle}>
          {title}
        </span>
        {count != null && (
          <span
            className="font-['Sarabun',sans-serif] text-muted-foreground"
            style={{ fontSize: "var(--text-sm)", fontWeight: 400 }}
          >
            {count} {countLabel || "rows"}
          </span>
        )}
      </div>
      {children}
    </div>
  );
}

/* ─── Table Head Cell ─── */
export function Th({ children, align }: { children: ReactNode; align?: "left" | "right" }) {
  return (
    <th
      className="px-[16px] py-[10px] font-['Sarabun',sans-serif] text-muted-foreground"
      style={{
        fontWeight: 600,
        fontSize: "var(--text-sm)",
        lineHeight: "1.4",
        textAlign: align || "left",
      }}
    >
      {children}
    </th>
  );
}

/* ─── Table Data Cell ─── */
export function Td({
  children,
  bold,
  muted,
  align,
}: {
  children: ReactNode;
  bold?: boolean;
  muted?: boolean;
  align?: "left" | "right";
}) {
  return (
    <td
      className={`px-[16px] py-[12px] font-['Sarabun',sans-serif] ${muted ? "text-muted-foreground" : "text-foreground"}`}
      style={{
        fontWeight: bold ? 600 : 400,
        fontSize: "var(--text-base)",
        lineHeight: "1.4",
        textAlign: align || "left",
      }}
    >
      {children}
    </td>
  );
}

/* ─── Page Shell ─── */
export type ReportBreadcrumb = {
  label: string;
  to?: string;
};

export function ReportPageShell({
  title,
  subtitle,
  breadcrumbs,
  actions,
  children,
}: {
  title: string;
  subtitle?: string;
  breadcrumbs?: ReportBreadcrumb[];
  actions?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-[20px] px-[24px] py-[24px] w-full">
      {/* Table Layout Heading — breadcrumbs 4px above title (Styleguide V2) */}
      <div className="flex items-start justify-between gap-[24px] w-full">
        <div className="flex min-w-0 flex-col gap-[4px]">
          {breadcrumbs && breadcrumbs.length > 0 && (
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-start gap-[4px] font-['Sarabun',sans-serif] text-[14px] leading-[18px] text-muted-foreground"
            >
              {breadcrumbs.map((crumb, i) => {
                const isLast = i === breadcrumbs.length - 1;
                return (
                  <span key={`${crumb.label}-${i}`} className="inline-flex items-start gap-[4px]">
                    {crumb.to && !isLast ? (
                      <Link
                        to={crumb.to}
                        className="text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {crumb.label}
                      </Link>
                    ) : (
                      <span className={isLast ? "text-muted-foreground" : undefined}>
                        {crumb.label}
                      </span>
                    )}
                    {!isLast && <span aria-hidden="true">/</span>}
                  </span>
                );
              })}
            </nav>
          )}
          <h1
            className="text-foreground font-['Sarabun',sans-serif] capitalize"
            style={{ fontWeight: 700, fontSize: "24px", lineHeight: "33px" }}
          >
            {title}
          </h1>
          {subtitle && (
            <span
              className="font-['Sarabun',sans-serif] text-muted-foreground"
              style={{ fontSize: "var(--text-base)", fontWeight: 400, lineHeight: "1.4" }}
            >
              {subtitle}
            </span>
          )}
        </div>
        {actions && <div className="flex shrink-0 items-center gap-[10px]">{actions}</div>}
      </div>
      {children}
    </div>
  );
}