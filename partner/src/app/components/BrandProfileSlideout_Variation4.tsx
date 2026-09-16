import { useEffect, useState, useRef } from "react";
import { X, Heart, Copy, TrendingUp, Globe, Mail, MessageCircle } from "lucide-react";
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
  <div className="inline-flex items-center gap-[4px] px-[8px] h-[22px] rounded-[var(--radius)] bg-status-success/10">
    <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
      <path d="M6 0L7.5 4.5L12 6L7.5 7.5L6 12L4.5 7.5L0 6L4.5 4.5L6 0Z" fill="var(--status-success)" />
    </svg>
    <span className="font-['Sarabun',sans-serif] text-[length:var(--text-xs)] font-[number:var(--font-weight-medium)] text-status-success">Verified</span>
  </div>
);

const BrandLogo = ({ entry, name }: { entry: BrandCatalogEntry; name: string }) => {
  if (entry.logoImage) {
    return <img src={entry.logoImage} alt={name} className="w-full h-full object-cover" />;
  }
  return (
    <div className="w-full h-full flex items-center justify-center bg-muted">
      <span className="font-['Sarabun',sans-serif] text-[24px] font-[number:var(--font-weight-medium)] text-muted-foreground">{entry.initials}</span>
    </div>
  );
};

/* ============ VARIATION 4: Minimalist Centered Layout ============ */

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
        className="absolute inset-0 bg-background/90 backdrop-blur-md pointer-events-auto"
        onClick={onClose}
      />
      <div className="absolute top-0 right-0 w-[700px] h-full bg-background-surface/95 backdrop-blur-xl shadow-[0px_8px_48px_rgba(0,0,0,0.16)] pointer-events-auto flex flex-col">
        
        {/* Floating Close Button */}
        <div className="absolute top-[20px] right-[20px] z-10">
          <button
            onClick={onClose}
            className="size-[36px] rounded-full bg-background-on-surface/80 backdrop-blur-sm hover:bg-muted transition-all shadow-[0px_2px_8px_rgba(0,0,0,0.1)] flex items-center justify-center"
          >
            <X className="size-[18px] text-muted-foreground" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto py-[60px]">
          <div className="max-w-[520px] mx-auto px-[40px] flex flex-col items-center">
            
            {/* Brand Logo - Centered & Large */}
            <div className="size-[120px] rounded-[20px] border-2 border-sidebar-border bg-card overflow-hidden mb-[24px] flex items-center justify-center shadow-[0px_4px_16px_rgba(0,0,0,0.08)]">
              <BrandLogo entry={brand} name={brandData.name} />
            </div>

            {/* Brand Name - Centered */}
            <h2 className="font-['Sarabun',sans-serif] text-[32px] font-[number:var(--font-weight-semibold)] text-card-foreground mb-[12px] text-center">
              {brandData.name}
            </h2>

            {/* Badges - Centered */}
            <div className="flex items-center gap-[8px] mb-[32px]">
              {brand.verified && <VerifiedBadge />}
              <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground">
                {brand.country}
              </span>
            </div>

            {/* Quick Stats - Floating Cards */}
            <div className="w-full grid grid-cols-3 gap-[12px] mb-[32px]">
              <div className="rounded-[12px] border border-sidebar-border p-[16px] bg-background-on-surface/60 backdrop-blur-sm text-center">
                <p className="font-['Sarabun',sans-serif] text-[24px] font-[number:var(--font-weight-semibold)] text-card-foreground mb-[2px]">{brand.epc}</p>
                <span className="font-['Sarabun',sans-serif] text-[length:var(--text-xs)] text-muted-foreground">EPC</span>
              </div>
              <div className="rounded-[12px] border border-sidebar-border p-[16px] bg-background-on-surface/60 backdrop-blur-sm text-center">
                <p className="font-['Sarabun',sans-serif] text-[24px] font-[number:var(--font-weight-semibold)] text-card-foreground mb-[2px]">{brand.responseRate}</p>
                <span className="font-['Sarabun',sans-serif] text-[length:var(--text-xs)] text-muted-foreground">Response</span>
              </div>
              <div className="rounded-[12px] border border-sidebar-border p-[16px] bg-background-on-surface/60 backdrop-blur-sm text-center">
                <p className="font-['Sarabun',sans-serif] text-[24px] font-[number:var(--font-weight-semibold)] text-card-foreground mb-[2px]">{brand.approvalRate}</p>
                <span className="font-['Sarabun',sans-serif] text-[length:var(--text-xs)] text-muted-foreground">Approval</span>
              </div>
            </div>

            {/* Primary Action - Tracking Link */}
            <div className="w-full rounded-[16px] border border-sidebar-border p-[24px] bg-background-on-surface/80 backdrop-blur-sm mb-[24px] shadow-[0px_4px_16px_rgba(0,0,0,0.06)]">
              <p className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] text-muted-foreground mb-[12px] text-center">
                Your Tracking Link
              </p>
              <div className="flex flex-col gap-[10px]">
                <input
                  type="text"
                  value={brand.trackingLink}
                  readOnly
                  className="w-full h-[44px] px-[16px] rounded-[var(--radius)] border border-sidebar-border bg-card/50 font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-center text-muted-foreground"
                />
                <button className="w-full h-[44px] rounded-[var(--radius)] bg-primary text-primary-foreground font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-semibold)] hover:opacity-90 transition-opacity flex items-center justify-center gap-[8px] shadow-[0px_2px_8px_rgba(0,0,0,0.1)]">
                  <Copy className="size-[16px]" />
                  Copy Link
                </button>
              </div>
            </div>

            {/* Secondary Actions */}
            <div className="w-full flex justify-center gap-[12px] mb-[40px]">
              <button className="size-[44px] rounded-full border border-sidebar-border bg-background-on-surface/80 backdrop-blur-sm hover:bg-muted transition-all shadow-[0px_2px_8px_rgba(0,0,0,0.06)] flex items-center justify-center">
                <Heart className="size-[18px] text-muted-foreground" />
              </button>
              <button className="size-[44px] rounded-full border border-sidebar-border bg-background-on-surface/80 backdrop-blur-sm hover:bg-muted transition-all shadow-[0px_2px_8px_rgba(0,0,0,0.06)] flex items-center justify-center">
                <Mail className="size-[18px] text-muted-foreground" />
              </button>
              <button className="size-[44px] rounded-full border border-sidebar-border bg-background-on-surface/80 backdrop-blur-sm hover:bg-muted transition-all shadow-[0px_2px_8px_rgba(0,0,0,0.06)] flex items-center justify-center">
                <MessageCircle className="size-[18px] text-muted-foreground" />
              </button>
              <button className="size-[44px] rounded-full border border-sidebar-border bg-background-on-surface/80 backdrop-blur-sm hover:bg-muted transition-all shadow-[0px_2px_8px_rgba(0,0,0,0.06)] flex items-center justify-center">
                <Globe className="size-[18px] text-muted-foreground" />
              </button>
            </div>

            {/* Performance Card */}
            <div className="w-full rounded-[16px] border border-sidebar-border p-[24px] bg-background-on-surface/80 backdrop-blur-sm mb-[24px] shadow-[0px_4px_16px_rgba(0,0,0,0.06)]">
              <h3 className="font-['Sarabun',sans-serif] text-[18px] font-[number:var(--font-weight-semibold)] text-card-foreground mb-[20px] text-center">
                Your Performance
              </h3>
              
              {/* Revenue Card with Sparkline */}
              <div className="rounded-[12px] border border-sidebar-border p-[20px] bg-muted/30 mb-[20px]">
                <div className="flex items-center justify-between mb-[8px]">
                  <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground">Total Revenue</span>
                  <TrendingUp className="size-[16px] text-status-success" />
                </div>
                <p className="font-['Sarabun',sans-serif] text-[32px] font-[number:var(--font-weight-semibold)] text-card-foreground mb-[8px]">$12,845</p>
                <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-status-success">+18.2% this month</span>
                <div className="w-full mt-[16px] -mx-[20px] -mb-[20px] px-[20px] pb-[12px]">
                  <ResponsiveContainer width="100%" height={48}>
                    <LineChart data={[
                      { value: 820 }, { value: 1240 }, { value: 980 }, { value: 1580 },
                      { value: 1320 }, { value: 1890 }, { value: 2240 }, { value: 2100 }, { value: 2450 }
                    ]}>
                      <Line type="monotone" dataKey="value" stroke="#0066FF" strokeWidth={2.5} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Performance Summary */}
              <div className="flex flex-col gap-[12px]">
                {brand.performanceSummary.map((d) => (
                  <div key={d.label} className="flex items-center justify-between">
                    <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground">{d.label}</span>
                    <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] font-[number:var(--font-weight-semibold)] text-card-foreground">{d.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Commission Structure */}
            <div className="w-full rounded-[16px] border border-sidebar-border p-[24px] bg-background-on-surface/80 backdrop-blur-sm mb-[24px] shadow-[0px_4px_16px_rgba(0,0,0,0.06)]">
              <h3 className="font-['Sarabun',sans-serif] text-[18px] font-[number:var(--font-weight-semibold)] text-card-foreground mb-[20px] text-center">
                Commission Structure
              </h3>
              <div className="flex flex-col gap-[12px]">
                {brand.earnItems.map((item) => (
                  <div key={item.title} className="flex items-center justify-between p-[16px] rounded-[12px] bg-muted/30">
                    <div>
                      <p className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground mb-[2px]">
                        {item.title}
                      </p>
                      <p className="font-['Sarabun',sans-serif] text-[length:var(--text-xs)] text-muted-foreground">
                        {item.subtitle}
                      </p>
                    </div>
                    <p className="font-['Sarabun',sans-serif] text-[20px] font-[number:var(--font-weight-semibold)] text-status-success">
                      {item.earnValue}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* About */}
            <div className="w-full rounded-[16px] border border-sidebar-border p-[24px] bg-background-on-surface/80 backdrop-blur-sm mb-[24px] shadow-[0px_4px_16px_rgba(0,0,0,0.06)]">
              <h3 className="font-['Sarabun',sans-serif] text-[18px] font-[number:var(--font-weight-semibold)] text-card-foreground mb-[16px] text-center">
                About
              </h3>
              <p className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-muted-foreground leading-[1.7] text-center mb-[20px]">
                {brand.description}
              </p>
              <div className="mb-[20px]">
                <p className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] text-card-foreground mb-[8px] text-center">
                  Looking For
                </p>
                <p className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground leading-[1.6] text-center">
                  {brand.lookingFor}
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-[8px]">
                {brand.businessModels.map((model) => (
                  <span
                    key={model}
                    className="px-[12px] h-[28px] rounded-[var(--radius)] bg-muted font-['Sarabun',sans-serif] text-[length:var(--text-xs)] text-muted-foreground flex items-center"
                  >
                    {model}
                  </span>
                ))}
              </div>
            </div>

            {/* Contact & Details */}
            <div className="w-full rounded-[16px] border border-sidebar-border p-[24px] bg-background-on-surface/80 backdrop-blur-sm shadow-[0px_4px_16px_rgba(0,0,0,0.06)]">
              <h3 className="font-['Sarabun',sans-serif] text-[18px] font-[number:var(--font-weight-semibold)] text-card-foreground mb-[16px] text-center">
                Details
              </h3>
              <div className="flex flex-col gap-[10px] mb-[20px]">
                {brand.programDetails.map((d) => (
                  <div key={d.label} className="flex items-center justify-between">
                    <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground">{d.label}</span>
                    <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] text-card-foreground">{d.value}</span>
                  </div>
                ))}
              </div>
              <div className="h-px bg-sidebar-border mb-[20px]" />
              <div className="flex flex-col gap-[10px]">
                {brand.contact.map((d) => (
                  <div key={d.label} className="flex items-center justify-between">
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
  );
}