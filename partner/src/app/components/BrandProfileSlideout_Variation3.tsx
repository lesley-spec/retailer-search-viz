import { useEffect, useState, useRef } from "react";
import { X, Heart, Mail, MessageCircle, Globe, Copy, TrendingUp, TrendingDown } from "lucide-react";
import type { BrandProfileData } from "./BrandProfileContext";
import { brandCatalog, type BrandCatalogEntry } from "./brandCatalogData";
import { LineChart, Line, ResponsiveContainer } from "recharts";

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

/* ============ VARIATION 3: Card Grid Layout (No Tabs) ============ */

export function BrandProfileSlideout({ isOpen, onClose, brandData }: BrandProfileSlideoutProps) {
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
      <div className="absolute top-0 right-0 w-[1000px] h-full bg-background-surface shadow-[0px_8px_32px_rgba(0,0,0,0.12)] pointer-events-auto flex flex-col">
        
        {/* Header with close button */}
        <div className="flex items-center justify-between p-[24px] border-b border-sidebar-border">
          <div className="flex items-center gap-[16px]">
            <div className="size-[56px] rounded-[var(--radius)] border border-sidebar-border bg-card overflow-hidden flex items-center justify-center">
              <BrandLogo entry={brand} name={brandData.name} />
            </div>
            <div>
              <h2 className="font-['Sarabun',sans-serif] text-[22px] font-[number:var(--font-weight-semibold)] text-card-foreground mb-[6px]">
                {brandData.name}
              </h2>
              <div className="flex flex-wrap gap-[6px]">
                {brand.verified && <VerifiedBadge />}
                {brand.itp && <ITPBadge />}
                {brand.isNew && <NewBadge />}
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="size-[32px] rounded-[var(--radius)] hover:bg-muted transition-colors flex items-center justify-center"
          >
            <X className="size-[20px] text-muted-foreground" />
          </button>
        </div>

        {/* Scrollable Grid Content */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-[24px]">
          <div className="max-w-[900px] mx-auto">
            
            {/* Quick Actions Row */}
            <div className="flex gap-[12px] mb-[24px]">
              <button className="flex-1 h-[48px] rounded-[var(--radius)] bg-primary text-primary-foreground font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] hover:opacity-90 transition-opacity flex items-center justify-center gap-[8px]">
                <Copy className="size-[18px]" />
                Copy Tracking Link
              </button>
              <button className="h-[48px] px-[20px] rounded-[var(--radius)] border border-sidebar-border bg-card hover:bg-muted transition-colors flex items-center justify-center gap-[8px]">
                <Heart className="size-[18px] text-muted-foreground" />
              </button>
              <button className="h-[48px] px-[20px] rounded-[var(--radius)] border border-sidebar-border bg-card hover:bg-muted transition-colors flex items-center justify-center gap-[8px]">
                <Mail className="size-[18px] text-muted-foreground" />
              </button>
              <button className="h-[48px] px-[20px] rounded-[var(--radius)] border border-sidebar-border bg-card hover:bg-muted transition-colors flex items-center justify-center gap-[8px]">
                <MessageCircle className="size-[18px] text-muted-foreground" />
              </button>
            </div>

            {/* Performance Metrics Grid */}
            <div className="grid grid-cols-4 gap-[16px] mb-[24px]">
              <div className="rounded-[var(--radius)] border border-sidebar-border p-[20px] bg-background-on-surface">
                <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground block mb-[8px]">Total Revenue</span>
                <p className="font-['Sarabun',sans-serif] text-[28px] font-[number:var(--font-weight-semibold)] text-card-foreground mb-[8px]">$12.8K</p>
                <div className="flex items-center gap-[4px]">
                  <TrendingUp className="size-[14px] text-status-success" />
                  <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-status-success">+18.2%</span>
                </div>
                <div className="w-full mt-[12px] -mx-[20px] -mb-[20px] px-[20px] pb-[8px]">
                  <ResponsiveContainer width="100%" height={32}>
                    <LineChart data={[
                      { value: 820 }, { value: 1240 }, { value: 980 }, { value: 1580 },
                      { value: 1320 }, { value: 1890 }, { value: 2240 }, { value: 2100 }
                    ]}>
                      <Line type="monotone" dataKey="value" stroke="#0066FF" strokeWidth={2} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="rounded-[var(--radius)] border border-sidebar-border p-[20px] bg-background-on-surface">
                <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground block mb-[8px]">Conversions</span>
                <p className="font-['Sarabun',sans-serif] text-[28px] font-[number:var(--font-weight-semibold)] text-card-foreground mb-[8px]">187</p>
                <div className="flex items-center gap-[4px]">
                  <TrendingUp className="size-[14px] text-status-success" />
                  <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-status-success">+24.7%</span>
                </div>
              </div>

              <div className="rounded-[var(--radius)] border border-sidebar-border p-[20px] bg-background-on-surface">
                <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground block mb-[8px]">Click Rate</span>
                <p className="font-['Sarabun',sans-serif] text-[28px] font-[number:var(--font-weight-semibold)] text-card-foreground mb-[8px]">7.2%</p>
                <div className="flex items-center gap-[4px]">
                  <TrendingDown className="size-[14px] text-status-error" />
                  <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-status-error">-3.1%</span>
                </div>
              </div>

              <div className="rounded-[var(--radius)] border border-sidebar-border p-[20px] bg-background-on-surface">
                <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground block mb-[8px]">Avg Order</span>
                <p className="font-['Sarabun',sans-serif] text-[28px] font-[number:var(--font-weight-semibold)] text-card-foreground mb-[8px]">$68.50</p>
                <div className="flex items-center gap-[4px]">
                  <TrendingUp className="size-[14px] text-status-success" />
                  <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-status-success">+5.3%</span>
                </div>
              </div>
            </div>

            {/* Two Column Layout for Cards */}
            <div className="grid grid-cols-2 gap-[24px]">
              
              {/* Left Column */}
              <div className="flex flex-col gap-[24px]">
                
                {/* Earn Items Card */}
                <div className="rounded-[var(--radius)] border border-sidebar-border bg-background-on-surface p-[24px]">
                  <h3 className="font-['Sarabun',sans-serif] text-[18px] font-[number:var(--font-weight-semibold)] text-card-foreground mb-[16px]">
                    Commission Structure
                  </h3>
                  <div className="flex flex-col gap-[16px]">
                    {brand.earnItems.map((item) => (
                      <div key={item.title} className="flex items-center justify-between p-[12px] rounded-[var(--radius)] bg-muted/50">
                        <div>
                          <p className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground mb-[2px]">
                            {item.title}
                          </p>
                          <p className="font-['Sarabun',sans-serif] text-[length:var(--text-xs)] text-muted-foreground">
                            {item.subtitle}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-['Sarabun',sans-serif] text-[18px] font-[number:var(--font-weight-semibold)] text-status-success">
                            {item.earnValue}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* About Card */}
                <div className="rounded-[var(--radius)] border border-sidebar-border bg-background-on-surface p-[24px]">
                  <h3 className="font-['Sarabun',sans-serif] text-[18px] font-[number:var(--font-weight-semibold)] text-card-foreground mb-[16px]">
                    About {brandData.name}
                  </h3>
                  <p className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-muted-foreground mb-[16px] leading-[1.6]">
                    {brand.description}
                  </p>
                  <div className="mb-[16px]">
                    <p className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] text-card-foreground mb-[8px]">
                      Looking For
                    </p>
                    <p className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground leading-[1.6]">
                      {brand.lookingFor}
                    </p>
                  </div>
                  <div>
                    <p className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] text-card-foreground mb-[8px]">
                      Business Models
                    </p>
                    <div className="flex flex-wrap gap-[8px]">
                      {brand.businessModels.map((model) => (
                        <span
                          key={model}
                          className="px-[12px] h-[26px] rounded-[var(--radius)] bg-muted font-['Sarabun',sans-serif] text-[length:var(--text-xs)] text-muted-foreground flex items-center"
                        >
                          {model}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Program Details Card */}
                <div className="rounded-[var(--radius)] border border-sidebar-border bg-background-on-surface p-[24px]">
                  <h3 className="font-['Sarabun',sans-serif] text-[18px] font-[number:var(--font-weight-semibold)] text-card-foreground mb-[16px]">
                    Program Details
                  </h3>
                  <div className="flex flex-col gap-[10px]">
                    {brand.programDetails.map((d) => (
                      <div key={d.label} className="flex items-center justify-between py-[6px]">
                        <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground">{d.label}</span>
                        <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] text-card-foreground">{d.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="flex flex-col gap-[24px]">
                
                {/* Tracking Link Card */}
                <div className="rounded-[var(--radius)] border border-sidebar-border bg-background-on-surface p-[24px]">
                  <h3 className="font-['Sarabun',sans-serif] text-[18px] font-[number:var(--font-weight-semibold)] text-card-foreground mb-[16px]">
                    Your Tracking Link
                  </h3>
                  <div className="flex flex-col gap-[12px]">
                    <input
                      type="text"
                      value={brand.trackingLink}
                      readOnly
                      className="w-full h-[40px] px-[12px] rounded-[var(--radius)] border border-sidebar-border bg-card font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground"
                    />
                    <button className="w-full h-[40px] rounded-[var(--radius)] bg-primary text-primary-foreground font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] hover:opacity-90 transition-opacity">
                      Copy Link
                    </button>
                  </div>
                </div>

                {/* Performance Summary Card */}
                <div className="rounded-[var(--radius)] border border-sidebar-border bg-background-on-surface p-[24px]">
                  <h3 className="font-['Sarabun',sans-serif] text-[18px] font-[number:var(--font-weight-semibold)] text-card-foreground mb-[16px]">
                    Performance Summary
                  </h3>
                  <div className="flex flex-col gap-[10px]">
                    {brand.performanceSummary.map((d) => (
                      <div key={d.label} className="flex items-center justify-between py-[6px]">
                        <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground">{d.label}</span>
                        <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] text-card-foreground">{d.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Key Stats Card */}
                <div className="rounded-[var(--radius)] border border-sidebar-border bg-background-on-surface p-[24px]">
                  <h3 className="font-['Sarabun',sans-serif] text-[18px] font-[number:var(--font-weight-semibold)] text-card-foreground mb-[16px]">
                    Key Stats
                  </h3>
                  <div className="grid grid-cols-2 gap-[16px]">
                    <div>
                      <span className="font-['Sarabun',sans-serif] text-[length:var(--text-xs)] text-muted-foreground block mb-[4px]">EPC</span>
                      <p className="font-['Sarabun',sans-serif] text-[20px] font-[number:var(--font-weight-semibold)] text-card-foreground">{brand.epc}</p>
                    </div>
                    <div>
                      <span className="font-['Sarabun',sans-serif] text-[length:var(--text-xs)] text-muted-foreground block mb-[4px]">Response Rate</span>
                      <p className="font-['Sarabun',sans-serif] text-[20px] font-[number:var(--font-weight-semibold)] text-card-foreground">{brand.responseRate}</p>
                    </div>
                    <div>
                      <span className="font-['Sarabun',sans-serif] text-[length:var(--text-xs)] text-muted-foreground block mb-[4px]">Approval Rate</span>
                      <p className="font-['Sarabun',sans-serif] text-[20px] font-[number:var(--font-weight-semibold)] text-card-foreground">{brand.approvalRate}</p>
                    </div>
                    <div>
                      <span className="font-['Sarabun',sans-serif] text-[length:var(--text-xs)] text-muted-foreground block mb-[4px]">Funding</span>
                      <p className="font-['Sarabun',sans-serif] text-[20px] font-[number:var(--font-weight-semibold)] text-card-foreground">{brand.fundingStatus}</p>
                    </div>
                  </div>
                </div>

                {/* Contact Card */}
                <div className="rounded-[var(--radius)] border border-sidebar-border bg-background-on-surface p-[24px]">
                  <h3 className="font-['Sarabun',sans-serif] text-[18px] font-[number:var(--font-weight-semibold)] text-card-foreground mb-[16px]">
                    Contact
                  </h3>
                  <div className="flex flex-col gap-[10px]">
                    {brand.contact.map((d) => (
                      <div key={d.label} className="flex items-center justify-between py-[6px]">
                        <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground">{d.label}</span>
                        <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] text-card-foreground">{d.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}