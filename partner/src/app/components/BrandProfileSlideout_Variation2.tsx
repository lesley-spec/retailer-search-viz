import { useEffect, useState, useRef } from "react";
import { X, ChevronLeft, ChevronRight, Heart, Mail, MessageCircle, Globe, Copy, TrendingUp, TrendingDown } from "lucide-react";
import type { BrandProfileData } from "./BrandProfileContext";
import { brandCatalog, type BrandCatalogEntry } from "./brandCatalogData";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts";

/* ============ Types ============ */

interface BrandProfileSlideoutProps {
  isOpen: boolean;
  onClose: () => void;
  brandData: BrandProfileData | null;
}

interface EarnItemData {
  title: string;
  subtitle: string;
  earnLabel: string;
  earnValue: string;
}

interface ProgramDetail {
  label: string;
  value: string;
}

/* ============ Brand Catalog ============ */

/* Brand catalog is now imported from brandCatalogData.ts */

/* ============ Helper Components ============ */

const VerifiedBadge = () => (
  <div className="inline-flex items-center gap-[4px] px-[8px] h-[24px] rounded-[var(--radius)] bg-status-success/10">
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path d="M6 0L7.5 4.5L12 6L7.5 7.5L6 12L4.5 7.5L0 6L4.5 4.5L6 0Z" fill="var(--status-success)" />
    </svg>
    <span className="font-['Sarabun',sans-serif] text-[length:var(--text-xs)] font-[number:var(--font-weight-medium)] text-status-success">Verified</span>
  </div>
);

const ITPBadge = () => (
  <div className="inline-flex items-center gap-[4px] px-[8px] h-[24px] rounded-[var(--radius)] bg-accent">
    <span className="font-['Sarabun',sans-serif] text-[length:var(--text-xs)] font-[number:var(--font-weight-medium)] text-accent-foreground">ITP</span>
  </div>
);

const NewBadge = () => (
  <div className="inline-flex items-center gap-[4px] px-[8px] h-[24px] rounded-[var(--radius)] bg-primary">
    <span className="font-['Sarabun',sans-serif] text-[length:var(--text-xs)] font-[number:var(--font-weight-medium)] text-primary-foreground">New</span>
  </div>
);

const SizeBadge = ({ size }: { size: string }) => (
  <div className="inline-flex items-center gap-[4px] px-[8px] h-[24px] rounded-[var(--radius)] bg-muted">
    <span className="font-['Sarabun',sans-serif] text-[length:var(--text-xs)] font-[number:var(--font-weight-medium)] text-muted-foreground">{size}</span>
  </div>
);

const BrandLogo = ({ entry, name }: { entry: BrandCatalogEntry; name: string }) => {
  if (entry.logoImage) {
    return <img src={entry.logoImage} alt={name} className="w-full h-full object-cover" />;
  }
  return (
    <div className="w-full h-full flex items-center justify-center bg-muted">
      <span className="font-['Sarabun',sans-serif] text-[20px] font-[number:var(--font-weight-medium)] text-muted-foreground">{entry.initials}</span>
    </div>
  );
};

/* ============ VARIATION 2: Sidebar Navigation Layout ============ */

export function BrandProfileSlideout({ isOpen, onClose, brandData }: BrandProfileSlideoutProps) {
  const [activeTab, setActiveTab] = useState<"promote" | "performance" | "details">("promote");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [isOpen]);

  if (!brandData || !isOpen) return null;

  const brand = brandCatalog[brandData.name] || brandCatalog.Adidas;

  return (
    <div className="fixed inset-0 z-[9999] pointer-events-none">
      <div
        className="absolute inset-0 bg-background/80 backdrop-blur-sm pointer-events-auto"
        onClick={onClose}
      />
      <div className="absolute top-0 right-0 w-[900px] h-full bg-background-surface shadow-[0px_8px_32px_rgba(0,0,0,0.12)] pointer-events-auto flex">
        
        {/* Left Sidebar Navigation */}
        <div className="w-[280px] border-r border-sidebar-border flex flex-col">
          {/* Close button */}
          <div className="p-[24px] pb-[16px]">
            <button
              onClick={onClose}
              className="size-[32px] rounded-[var(--radius)] hover:bg-muted transition-colors flex items-center justify-center"
            >
              <X className="size-[20px] text-muted-foreground" />
            </button>
          </div>

          {/* Brand Logo & Name */}
          <div className="px-[24px] pb-[24px]">
            <div className="size-[72px] rounded-[var(--radius)] border border-sidebar-border bg-card overflow-hidden mb-[12px] flex items-center justify-center">
              <BrandLogo entry={brand} name={brandData.name} />
            </div>
            <h3 className="font-['Sarabun',sans-serif] text-[20px] font-[number:var(--font-weight-semibold)] text-card-foreground mb-[8px]">
              {brandData.name}
            </h3>
            <div className="flex flex-wrap gap-[6px]">
              {brand.verified && <VerifiedBadge />}
              {brand.itp && <ITPBadge />}
              {brand.isNew && <NewBadge />}
            </div>
          </div>

          {/* Navigation Menu */}
          <div className="flex-1 px-[12px]">
            <div className="flex flex-col gap-[4px]">
              <button
                onClick={() => setActiveTab("promote")}
                className={`h-[40px] px-[12px] rounded-[var(--radius)] font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-left transition-all ${
                  activeTab === "promote"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted"
                }`}
              >
                Promote
              </button>
              <button
                onClick={() => setActiveTab("performance")}
                className={`h-[40px] px-[12px] rounded-[var(--radius)] font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-left transition-all ${
                  activeTab === "performance"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted"
                }`}
              >
                Performance
              </button>
              <button
                onClick={() => setActiveTab("details")}
                className={`h-[40px] px-[12px] rounded-[var(--radius)] font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-left transition-all ${
                  activeTab === "details"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted"
                }`}
              >
                Details
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="p-[24px] pt-[16px] border-t border-sidebar-border">
            <div className="flex gap-[8px]">
              <button className="flex-1 h-[40px] rounded-[var(--radius)] border border-sidebar-border bg-card hover:bg-muted transition-colors flex items-center justify-center">
                <Heart className="size-[18px] text-muted-foreground" />
              </button>
              <button className="flex-1 h-[40px] rounded-[var(--radius)] border border-sidebar-border bg-card hover:bg-muted transition-colors flex items-center justify-center">
                <Mail className="size-[18px] text-muted-foreground" />
              </button>
              <button className="flex-1 h-[40px] rounded-[var(--radius)] border border-sidebar-border bg-card hover:bg-muted transition-colors flex items-center justify-center">
                <MessageCircle className="size-[18px] text-muted-foreground" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Content Area */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto">
          {activeTab === "promote" && (
            <div className="p-[32px]">
              <h2 className="font-['Sarabun',sans-serif] text-[24px] font-[number:var(--font-weight-semibold)] text-card-foreground mb-[24px]">
                Promote and Earn
              </h2>

              {/* Earn Items */}
              <div className="rounded-[var(--radius)] border border-sidebar-border bg-background-on-surface p-[24px] mb-[24px]">
                {brand.earnItems.map((item, i) => (
                  <div key={item.title}>
                    <div className="flex items-center justify-between py-[16px]">
                      <div>
                        <p className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground mb-[4px]">
                          {item.title}
                        </p>
                        <p className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground">
                          {item.subtitle}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground mb-[4px]">
                          {item.earnLabel}
                        </p>
                        <p className="font-['Sarabun',sans-serif] text-[20px] font-[number:var(--font-weight-semibold)] text-status-success">
                          {item.earnValue}
                        </p>
                      </div>
                    </div>
                    {i < brand.earnItems.length - 1 && <div className="h-px bg-sidebar-border" />}
                  </div>
                ))}
              </div>

              {/* Tracking Link */}
              <div className="rounded-[var(--radius)] border border-sidebar-border bg-background-on-surface p-[24px] mb-[24px]">
                <p className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground mb-[12px]">
                  Your Tracking Link
                </p>
                <div className="flex gap-[8px]">
                  <input
                    type="text"
                    value={brand.trackingLink}
                    readOnly
                    className="flex-1 h-[40px] px-[12px] rounded-[var(--radius)] border border-sidebar-border bg-card font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground"
                  />
                  <button className="h-[40px] px-[16px] rounded-[var(--radius)] bg-primary text-primary-foreground font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] hover:opacity-90 transition-opacity flex items-center gap-[8px]">
                    <Copy className="size-[16px]" />
                    Copy
                  </button>
                </div>
              </div>

              {/* About */}
              <div className="rounded-[var(--radius)] border border-sidebar-border bg-background-on-surface p-[24px]">
                <h3 className="font-['Sarabun',sans-serif] text-[18px] font-[number:var(--font-weight-semibold)] text-card-foreground mb-[16px]">
                  About {brandData.name}
                </h3>
                <p className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-muted-foreground mb-[20px] leading-[1.6]">
                  {brand.description}
                </p>
                <div className="mb-[20px]">
                  <p className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] text-card-foreground mb-[8px]">
                    Looking For
                  </p>
                  <p className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-muted-foreground leading-[1.6]">
                    {brand.lookingFor}
                  </p>
                </div>
                <div>
                  <p className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] text-card-foreground mb-[8px]">
                    Preferred Business Models
                  </p>
                  <div className="flex flex-wrap gap-[8px]">
                    {brand.businessModels.map((model) => (
                      <span
                        key={model}
                        className="px-[12px] h-[28px] rounded-[var(--radius)] bg-muted font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground flex items-center"
                      >
                        {model}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "performance" && (
            <div className="p-[32px]">
              <h2 className="font-['Sarabun',sans-serif] text-[24px] font-[number:var(--font-weight-semibold)] text-card-foreground mb-[24px]">
                Performance Metrics
              </h2>

              {/* Metrics Cards */}
              <div className="grid grid-cols-2 gap-[16px] mb-[24px]">
                <div className="rounded-[var(--radius)] border border-sidebar-border p-[16px] bg-background-on-surface">
                  <div className="flex items-start justify-between mb-[8px]">
                    <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground">Total Revenue</span>
                    <TrendingUp className="size-[14px] text-status-success" />
                  </div>
                  <p className="font-['Sarabun',sans-serif] text-[24px] font-[number:var(--font-weight-medium)] text-card-foreground mb-[4px]">$12,845</p>
                  <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-status-success">+18.2% vs last month</span>
                  <div className="w-full mt-[12px] -mx-[16px] -mb-[16px] px-[16px] pb-[8px]">
                    <ResponsiveContainer width="100%" height={40}>
                      <LineChart data={[
                        { value: 820 },
                        { value: 1240 },
                        { value: 980 },
                        { value: 1580 },
                        { value: 1320 },
                        { value: 1890 },
                        { value: 2240 },
                        { value: 2100 },
                        { value: 2450 }
                      ]}>
                        <Line type="monotone" dataKey="value" stroke="#0066FF" strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="rounded-[var(--radius)] border border-sidebar-border p-[16px] bg-background-on-surface">
                  <div className="flex items-start justify-between mb-[8px]">
                    <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground">Conversions</span>
                    <TrendingUp className="size-[14px] text-status-success" />
                  </div>
                  <p className="font-['Sarabun',sans-serif] text-[24px] font-[number:var(--font-weight-medium)] text-card-foreground mb-[4px]">187</p>
                  <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-status-success">+24.7% vs last month</span>
                </div>

                <div className="rounded-[var(--radius)] border border-sidebar-border p-[16px] bg-background-on-surface">
                  <div className="flex items-start justify-between mb-[8px]">
                    <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground">Click Rate</span>
                    <TrendingDown className="size-[14px] text-status-error" />
                  </div>
                  <p className="font-['Sarabun',sans-serif] text-[24px] font-[number:var(--font-weight-medium)] text-card-foreground mb-[4px]">7.2%</p>
                  <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-status-error">-3.1% vs last month</span>
                </div>

                <div className="rounded-[var(--radius)] border border-sidebar-border p-[16px] bg-background-on-surface">
                  <div className="flex items-start justify-between mb-[8px]">
                    <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground">Avg Order Value</span>
                    <TrendingUp className="size-[14px] text-status-success" />
                  </div>
                  <p className="font-['Sarabun',sans-serif] text-[24px] font-[number:var(--font-weight-medium)] text-card-foreground mb-[4px]">$68.50</p>
                  <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-status-success">+5.3% vs last month</span>
                </div>
              </div>

              {/* Charts */}
              <div className="rounded-[var(--radius)] border border-sidebar-border p-[24px] bg-background-on-surface mb-[24px]">
                <h3 className="font-['Sarabun',sans-serif] text-[18px] font-[number:var(--font-weight-semibold)] text-card-foreground mb-[20px]">
                  Revenue Trend (Last 30 Days)
                </h3>
                <ResponsiveContainer width="100%" height={220}>
                  <AreaChart data={[
                    { date: "Jan 1", revenue: 820 },
                    { date: "Jan 5", revenue: 1240 },
                    { date: "Jan 10", revenue: 980 },
                    { date: "Jan 15", revenue: 1580 },
                    { date: "Jan 20", revenue: 1320 },
                    { date: "Jan 25", revenue: 1890 },
                    { date: "Jan 30", revenue: 2240 },
                  ]}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0066FF" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#0066FF" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--sidebar-border)" />
                    <XAxis dataKey="date" stroke="var(--muted-foreground)" style={{ fontSize: '12px', fontFamily: 'Sarabun, sans-serif' }} />
                    <YAxis stroke="var(--muted-foreground)" style={{ fontSize: '12px', fontFamily: 'Sarabun, sans-serif' }} />
                    <Tooltip contentStyle={{ backgroundColor: 'var(--background-on-surface)', borderColor: 'var(--sidebar-border)', borderRadius: 'var(--radius)', fontFamily: 'Sarabun, sans-serif' }} />
                    <Area type="monotone" dataKey="revenue" stroke="#0066FF" strokeWidth={2} fillOpacity={1} fill="url(#colorRevenue)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Performance Summary */}
              <div className="rounded-[var(--radius)] border border-sidebar-border bg-background-on-surface p-[24px]">
                <h3 className="font-['Sarabun',sans-serif] text-[18px] font-[number:var(--font-weight-semibold)] text-card-foreground mb-[16px]">
                  Performance Summary
                </h3>
                <div className="flex flex-col gap-[12px]">
                  {brand.performanceSummary.map((d) => (
                    <div key={d.label} className="flex items-center justify-between py-[4px]">
                      <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-muted-foreground">{d.label}</span>
                      <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground">{d.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "details" && (
            <div className="p-[32px]">
              <h2 className="font-['Sarabun',sans-serif] text-[24px] font-[number:var(--font-weight-semibold)] text-card-foreground mb-[24px]">
                Program Details
              </h2>

              {/* Program Info */}
              <div className="rounded-[var(--radius)] border border-sidebar-border bg-background-on-surface p-[24px] mb-[24px]">
                <div className="flex flex-col gap-[12px]">
                  {brand.programDetails.map((d) => (
                    <div key={d.label} className="flex items-center justify-between py-[4px]">
                      <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-muted-foreground">{d.label}</span>
                      <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground">{d.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact */}
              <div className="rounded-[var(--radius)] border border-sidebar-border bg-background-on-surface p-[24px]">
                <h3 className="font-['Sarabun',sans-serif] text-[18px] font-[number:var(--font-weight-semibold)] text-card-foreground mb-[16px]">
                  Contact Information
                </h3>
                <div className="flex flex-col gap-[12px]">
                  {brand.contact.map((d) => (
                    <div key={d.label} className="flex items-center justify-between py-[4px]">
                      <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-muted-foreground">{d.label}</span>
                      <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground">{d.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}