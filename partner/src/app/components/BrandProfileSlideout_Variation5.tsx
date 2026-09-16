import { useEffect, useState, useRef } from "react";
import { X, Heart, Mail, MessageCircle, Globe, Copy, TrendingUp, TrendingDown } from "lucide-react";
import type { BrandProfileData } from "./BrandProfileContext";
import { brandCatalog, type BrandCatalogEntry } from "./brandCatalogData";
import { LineChart, Line, BarChart, Bar, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

/* ============ Types ============ */

interface BrandProfileSlideoutProps {
  isOpen: boolean;
  onClose: () => void;
  brandData: BrandProfileData | null;
}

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

/* ============ VARIATION 5: Split Header with Sticky Top ============ */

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
      <div className="absolute top-0 right-0 w-[950px] h-full bg-background-surface shadow-[0px_8px_32px_rgba(0,0,0,0.12)] pointer-events-auto flex flex-col">
        
        {/* Sticky Header Section */}
        <div className="border-b border-sidebar-border bg-background-surface">
          {/* Top Row - Brand Info & Close */}
          <div className="flex items-center justify-between p-[24px] pb-[20px]">
            <div className="flex items-center gap-[20px]">
              <div className="size-[80px] rounded-[var(--radius)] border border-sidebar-border bg-card overflow-hidden flex items-center justify-center">
                <BrandLogo entry={brand} name={brandData.name} />
              </div>
              <div>
                <div className="flex items-center gap-[10px] mb-[8px]">
                  <h2 className="font-['Sarabun',sans-serif] text-[26px] font-[number:var(--font-weight-semibold)] text-card-foreground leading-[1.2]">
                    {brandData.name}
                  </h2>
                  {brand.verified && <VerifiedBadge />}
                  {brand.itp && <ITPBadge />}
                  {brand.isNew && <NewBadge />}
                </div>
                <div className="flex items-center gap-[12px]">
                  <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground">{brand.country}</span>
                  <span className="text-muted-foreground">•</span>
                  <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground">{brand.categories}</span>
                </div>
              </div>
            </div>
            <button
              onClick={onClose}
              className="size-[36px] rounded-[var(--radius)] hover:bg-muted transition-colors flex items-center justify-center"
            >
              <X className="size-[20px] text-muted-foreground" />
            </button>
          </div>

          {/* Second Row - Quick Stats & Actions */}
          <div className="flex items-center justify-between px-[24px] pb-[20px]">
            <div className="flex items-center gap-[24px]">
              <div>
                <span className="font-['Sarabun',sans-serif] text-[length:var(--text-xs)] text-muted-foreground block mb-[4px]">EPC</span>
                <p className="font-['Sarabun',sans-serif] text-[18px] font-[number:var(--font-weight-semibold)] text-card-foreground">{brand.epc}</p>
              </div>
              <div className="w-px h-[40px] bg-sidebar-border" />
              <div>
                <span className="font-['Sarabun',sans-serif] text-[length:var(--text-xs)] text-muted-foreground block mb-[4px]">Response Rate</span>
                <p className="font-['Sarabun',sans-serif] text-[18px] font-[number:var(--font-weight-semibold)] text-card-foreground">{brand.responseRate}</p>
              </div>
              <div className="w-px h-[40px] bg-sidebar-border" />
              <div>
                <span className="font-['Sarabun',sans-serif] text-[length:var(--text-xs)] text-muted-foreground block mb-[4px]">Approval Rate</span>
                <p className="font-['Sarabun',sans-serif] text-[18px] font-[number:var(--font-weight-semibold)] text-card-foreground">{brand.approvalRate}</p>
              </div>
              <div className="w-px h-[40px] bg-sidebar-border" />
              <div>
                <span className="font-['Sarabun',sans-serif] text-[length:var(--text-xs)] text-muted-foreground block mb-[4px]">Funding</span>
                <p className="font-['Sarabun',sans-serif] text-[18px] font-[number:var(--font-weight-semibold)] text-card-foreground">{brand.fundingStatus}</p>
              </div>
            </div>
            <div className="flex gap-[8px]">
              <button className="h-[40px] px-[16px] rounded-[var(--radius)] bg-primary text-primary-foreground font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] hover:opacity-90 transition-opacity flex items-center gap-[8px]">
                <Copy className="size-[16px]" />
                Copy Link
              </button>
              <button className="size-[40px] rounded-[var(--radius)] border border-sidebar-border bg-card hover:bg-muted transition-colors flex items-center justify-center">
                <Heart className="size-[18px] text-muted-foreground" />
              </button>
              <button className="size-[40px] rounded-[var(--radius)] border border-sidebar-border bg-card hover:bg-muted transition-colors flex items-center justify-center">
                <Mail className="size-[18px] text-muted-foreground" />
              </button>
            </div>
          </div>

          {/* Third Row - Tab Navigation */}
          <div className="px-[24px] pb-[16px]">
            <div className="flex gap-[4px] border-b border-sidebar-border">
              <button
                onClick={() => setActiveTab("promote")}
                className={`h-[40px] px-[20px] font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] transition-all relative ${
                  activeTab === "promote"
                    ? "text-primary"
                    : "text-muted-foreground hover:text-card-foreground"
                }`}
              >
                Promote
                {activeTab === "promote" && (
                  <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary" />
                )}
              </button>
              <button
                onClick={() => setActiveTab("performance")}
                className={`h-[40px] px-[20px] font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] transition-all relative ${
                  activeTab === "performance"
                    ? "text-primary"
                    : "text-muted-foreground hover:text-card-foreground"
                }`}
              >
                Performance
                {activeTab === "performance" && (
                  <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary" />
                )}
              </button>
              <button
                onClick={() => setActiveTab("details")}
                className={`h-[40px] px-[20px] font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] transition-all relative ${
                  activeTab === "details"
                    ? "text-primary"
                    : "text-muted-foreground hover:text-card-foreground"
                }`}
              >
                Details
                {activeTab === "details" && (
                  <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Scrollable Content Area */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto">
          {activeTab === "promote" && (
            <div className="p-[32px]">
              <div className="max-w-[800px] mx-auto">
                
                {/* Tracking Link */}
                <div className="rounded-[var(--radius)] border border-sidebar-border bg-background-on-surface p-[24px] mb-[24px]">
                  <p className="font-['Sarabun',sans-serif] text-[16px] font-[number:var(--font-weight-medium)] text-card-foreground mb-[12px]">
                    Your Tracking Link
                  </p>
                  <input
                    type="text"
                    value={brand.trackingLink}
                    readOnly
                    className="w-full h-[44px] px-[14px] rounded-[var(--radius)] border border-sidebar-border bg-card font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground"
                  />
                </div>

                {/* Commission Structure */}
                <div className="rounded-[var(--radius)] border border-sidebar-border bg-background-on-surface p-[24px] mb-[24px]">
                  <h3 className="font-['Sarabun',sans-serif] text-[18px] font-[number:var(--font-weight-semibold)] text-card-foreground mb-[20px]">
                    Commission Structure
                  </h3>
                  <div className="grid grid-cols-2 gap-[16px]">
                    {brand.earnItems.map((item) => (
                      <div key={item.title} className="rounded-[var(--radius)] border border-sidebar-border p-[20px] bg-muted/30">
                        <p className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground mb-[4px]">
                          {item.title}
                        </p>
                        <p className="font-['Sarabun',sans-serif] text-[length:var(--text-xs)] text-muted-foreground mb-[12px]">
                          {item.subtitle}
                        </p>
                        <p className="font-['Sarabun',sans-serif] text-[24px] font-[number:var(--font-weight-semibold)] text-status-success">
                          {item.earnValue}
                        </p>
                      </div>
                    ))}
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
            </div>
          )}

          {activeTab === "performance" && (
            <div className="p-[32px]">
              <div className="max-w-[800px] mx-auto">
                
                {/* Performance Metrics */}
                <div className="grid grid-cols-2 gap-[16px] mb-[24px]">
                  <div className="rounded-[var(--radius)] border border-sidebar-border p-[20px] bg-background-on-surface">
                    <div className="flex items-start justify-between mb-[8px]">
                      <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground">Total Revenue</span>
                      <TrendingUp className="size-[16px] text-status-success" />
                    </div>
                    <p className="font-['Sarabun',sans-serif] text-[32px] font-[number:var(--font-weight-semibold)] text-card-foreground mb-[6px]">$12,845</p>
                    <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-status-success">+18.2% vs last month</span>
                    <div className="w-full mt-[16px] -mx-[20px] -mb-[20px] px-[20px] pb-[12px]">
                      <ResponsiveContainer width="100%" height={50}>
                        <LineChart data={[
                          { value: 820 }, { value: 1240 }, { value: 980 }, { value: 1580 },
                          { value: 1320 }, { value: 1890 }, { value: 2240 }, { value: 2100 }, { value: 2450 }
                        ]}>
                          <Line type="monotone" dataKey="value" stroke="#0066FF" strokeWidth={2} dot={false} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="rounded-[var(--radius)] border border-sidebar-border p-[20px] bg-background-on-surface">
                    <div className="flex items-start justify-between mb-[8px]">
                      <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground">Conversions</span>
                      <TrendingUp className="size-[16px] text-status-success" />
                    </div>
                    <p className="font-['Sarabun',sans-serif] text-[32px] font-[number:var(--font-weight-semibold)] text-card-foreground mb-[6px]">187</p>
                    <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-status-success">+24.7% vs last month</span>
                  </div>
                </div>

                {/* Channel Performance Chart */}
                <div className="rounded-[var(--radius)] border border-sidebar-border bg-background-on-surface p-[24px] mb-[24px]">
                  <h3 className="font-['Sarabun',sans-serif] text-[18px] font-[number:var(--font-weight-semibold)] text-card-foreground mb-[20px]">
                    Channel Performance
                  </h3>
                  <ResponsiveContainer width="100%" height={240}>
                    <BarChart data={[
                      { channel: "Email", revenue: 4200 },
                      { channel: "Social", revenue: 3800 },
                      { channel: "Content", revenue: 2900 },
                      { channel: "Search", revenue: 1945 },
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--sidebar-border)" />
                      <XAxis dataKey="channel" stroke="var(--muted-foreground)" style={{ fontSize: '12px', fontFamily: 'Sarabun, sans-serif' }} />
                      <YAxis stroke="var(--muted-foreground)" style={{ fontSize: '12px', fontFamily: 'Sarabun, sans-serif' }} />
                      <Tooltip contentStyle={{ backgroundColor: 'var(--background-on-surface)', borderColor: 'var(--sidebar-border)', borderRadius: 'var(--radius)', fontFamily: 'Sarabun, sans-serif' }} />
                      <Bar dataKey="revenue" fill="#0066FF" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* Performance Summary */}
                <div className="rounded-[var(--radius)] border border-sidebar-border bg-background-on-surface p-[24px]">
                  <h3 className="font-['Sarabun',sans-serif] text-[18px] font-[number:var(--font-weight-semibold)] text-card-foreground mb-[16px]">
                    Performance Summary
                  </h3>
                  <div className="flex flex-col gap-[12px]">
                    {brand.performanceSummary.map((d) => (
                      <div key={d.label} className="flex items-center justify-between py-[6px]">
                        <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-muted-foreground">{d.label}</span>
                        <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground">{d.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "details" && (
            <div className="p-[32px]">
              <div className="max-w-[800px] mx-auto">
                
                {/* Program Details */}
                <div className="rounded-[var(--radius)] border border-sidebar-border bg-background-on-surface p-[24px] mb-[24px]">
                  <h3 className="font-['Sarabun',sans-serif] text-[18px] font-[number:var(--font-weight-semibold)] text-card-foreground mb-[16px]">
                    Program Details
                  </h3>
                  <div className="flex flex-col gap-[12px]">
                    {brand.programDetails.map((d) => (
                      <div key={d.label} className="flex items-center justify-between py-[6px]">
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
                      <div key={d.label} className="flex items-center justify-between py-[6px]">
                        <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-muted-foreground">{d.label}</span>
                        <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground">{d.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}