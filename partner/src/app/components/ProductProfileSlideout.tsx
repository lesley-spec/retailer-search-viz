import { useEffect, useRef } from "react";
import { X, Heart, Copy, Plus } from "lucide-react";
import type { ProductProfileData } from "./ProductProfileContext";
import { useBrandProfile } from "./BrandProfileContext";
import imgBrandProfilePicture from "figma:asset/7582cfd7dca9a384cd94bd5dbf01449baba1c8d7.png";
import imgBrandProfilePicture1 from "figma:asset/67ebe0da87e1da7484e3d8089b50b34a7112d635.png";
import imgBrandProfilePicture2 from "figma:asset/28392af648c9119a3a661cc089686bb4ab5b9df5.png";
import imgBrandProfilePicture3 from "figma:asset/ec184e1d6f3eda925b99dcf740ceb6fee09c59c3.png";

/* ============ Types ============ */

interface ProductProfileSlideoutProps {
  isOpen: boolean;
  onClose: () => void;
  productData: ProductProfileData | null;
}

interface BrandOffer {
  brandImage: string;
  brandName: string;
  role: string;
  price: string;
  priceStrike?: string;
  stockStatus: string;
  stockColor: string;
  earnPct: string;
  isJoined?: boolean;
  badge?: string;
  onBrandClick?: () => void;
}

interface ProductOffers {
  joined: BrandOffer[];
  preQualified: BrandOffer[];
  other: BrandOffer[];
}

/* ============ Brand avatar mapping ============ */

const brandAvatars: Record<string, string> = {
  "Adidas": imgBrandProfilePicture,
  "Nike": imgBrandProfilePicture1,
  "Puma": imgBrandProfilePicture2,
  "Shopify": imgBrandProfilePicture3,
  "SoFi": imgBrandProfilePicture3,
  "Amex": imgBrandProfilePicture2,
  "TechCrunch": imgBrandProfilePicture1,
  "Boldbody": imgBrandProfilePicture2,
  "Levi's": imgBrandProfilePicture3,
  "By Humankind": imgBrandProfilePicture1,
};

function getBrandAvatar(brand: string): string {
  return brandAvatars[brand] ?? imgBrandProfilePicture;
}

/* ============ Per-product offer catalogs ============ */

const productOffersCatalog: Record<string, ProductOffers> = {
  "Ultraboost 22": {
    joined: [
      { brandImage: getBrandAvatar("Adidas"), brandName: "Adidas", role: "Brand Creator", price: "$70.00", stockStatus: "In Stock", stockColor: "#20BC47", earnPct: "5.00%", isJoined: true },
    ],
    preQualified: [
      { brandImage: getBrandAvatar("Nike"), brandName: "Nike", role: "Nike Partners", price: "$74.99", stockStatus: "Out of Stock", stockColor: "#BF1044", earnPct: "8.00%", badge: "Pre-Qualified" },
    ],
    other: [
      { brandImage: getBrandAvatar("Puma"), brandName: "Puma", role: "Puma Affiliate", price: "$65.00", stockStatus: "In Stock", stockColor: "#20BC47", earnPct: "4.30%" },
      { brandImage: getBrandAvatar("Shopify"), brandName: "Shopify", role: "Shopify Affiliates", price: "$55.00", priceStrike: "$70.00", stockStatus: "In Stock", stockColor: "#20BC47", earnPct: "$58 CPA" },
    ],
  },
  "Airmax 90": {
    joined: [
      { brandImage: getBrandAvatar("Nike"), brandName: "Nike", role: "Nike Partners", price: "$130.00", stockStatus: "In Stock", stockColor: "#20BC47", earnPct: "20.70%", isJoined: true },
    ],
    preQualified: [
      { brandImage: getBrandAvatar("Adidas"), brandName: "Adidas", role: "Brand Creator", price: "$120.00", stockStatus: "In Stock", stockColor: "#20BC47", earnPct: "5.00%", badge: "Pre-Qualified" },
    ],
    other: [
      { brandImage: getBrandAvatar("Puma"), brandName: "Puma", role: "Puma Affiliate", price: "$110.00", stockStatus: "In Stock", stockColor: "#20BC47", earnPct: "4.30%" },
      { brandImage: getBrandAvatar("TechCrunch"), brandName: "TechCrunch", role: "TC Sponsored", price: "$95.00", priceStrike: "$120.00", stockStatus: "In Stock", stockColor: "#20BC47", earnPct: "12.00%" },
    ],
  },
  "RS- X Sneakers": {
    joined: [
      { brandImage: getBrandAvatar("Puma"), brandName: "Puma", role: "Puma Affiliate", price: "$110.00", stockStatus: "In Stock", stockColor: "#20BC47", earnPct: "4.30%", isJoined: true },
    ],
    preQualified: [
      { brandImage: getBrandAvatar("Nike"), brandName: "Nike", role: "Nike Partners", price: "$125.00", stockStatus: "Out of Stock", stockColor: "#BF1044", earnPct: "8.00%", badge: "Pre-Qualified" },
    ],
    other: [
      { brandImage: getBrandAvatar("Adidas"), brandName: "Adidas", role: "Brand Creator", price: "$95.00", stockStatus: "In Stock", stockColor: "#20BC47", earnPct: "5.00%" },
      { brandImage: getBrandAvatar("Boldbody"), brandName: "Boldbody", role: "Boldbody Creators", price: "$85.00", priceStrike: "$110.00", stockStatus: "In Stock", stockColor: "#20BC47", earnPct: "$250 CPA" },
    ],
  },
  "Lending - Dash Quality Start": {
    joined: [
      { brandImage: getBrandAvatar("SoFi"), brandName: "SoFi", role: "SoFi Partners", price: "$0.00", stockStatus: "In Stock", stockColor: "#20BC47", earnPct: "11.40%", isJoined: true },
    ],
    preQualified: [
      { brandImage: getBrandAvatar("Shopify"), brandName: "Shopify", role: "Shopify Affiliates", price: "$0.00", stockStatus: "In Stock", stockColor: "#20BC47", earnPct: "$58 CPA", badge: "Pre-Qualified" },
    ],
    other: [
      { brandImage: getBrandAvatar("TechCrunch"), brandName: "TechCrunch", role: "TC Sponsored", price: "$0.00", stockStatus: "In Stock", stockColor: "#20BC47", earnPct: "12.00%" },
      { brandImage: getBrandAvatar("Boldbody"), brandName: "Boldbody", role: "Boldbody Creators", price: "$0.00", stockStatus: "In Stock", stockColor: "#20BC47", earnPct: "$250 CPA" },
    ],
  },
  "Amex Consumer Cards": {
    joined: [
      { brandImage: getBrandAvatar("Amex"), brandName: "Amex", role: "Amex Partners", price: "$0.00", stockStatus: "In Stock", stockColor: "#20BC47", earnPct: "6.70%", isJoined: true },
    ],
    preQualified: [
      { brandImage: getBrandAvatar("TechCrunch"), brandName: "TechCrunch", role: "TC Sponsored", price: "$0.00", stockStatus: "In Stock", stockColor: "#20BC47", earnPct: "12.00%", badge: "Pre-Qualified" },
    ],
    other: [
      { brandImage: getBrandAvatar("Shopify"), brandName: "Shopify", role: "Shopify Affiliates", price: "$0.00", stockStatus: "In Stock", stockColor: "#20BC47", earnPct: "$58 CPA" },
      { brandImage: getBrandAvatar("Nike"), brandName: "Nike", role: "Nike Partners", price: "$0.00", stockStatus: "In Stock", stockColor: "#20BC47", earnPct: "8.00%" },
    ],
  },
  "Nike Jordan": {
    joined: [
      { brandImage: getBrandAvatar("Nike"), brandName: "Nike", role: "Nike Partners", price: "$180.00", stockStatus: "In Stock", stockColor: "#20BC47", earnPct: "8.00%", isJoined: true },
    ],
    preQualified: [
      { brandImage: getBrandAvatar("Adidas"), brandName: "Adidas", role: "Brand Creator", price: "$160.00", stockStatus: "In Stock", stockColor: "#20BC47", earnPct: "5.00%", badge: "Pre-Qualified" },
    ],
    other: [
      { brandImage: getBrandAvatar("Puma"), brandName: "Puma", role: "Puma Affiliate", price: "$145.00", stockStatus: "Out of Stock", stockColor: "#BF1044", earnPct: "4.30%" },
      { brandImage: getBrandAvatar("Boldbody"), brandName: "Boldbody", role: "Boldbody Creators", price: "$120.00", priceStrike: "$150.00", stockStatus: "In Stock", stockColor: "#20BC47", earnPct: "$250 CPA" },
    ],
  },
  "Levi's 501": {
    joined: [
      { brandImage: getBrandAvatar("Levi's"), brandName: "Levi's", role: "Levi's Affiliates", price: "$98.00", stockStatus: "In Stock", stockColor: "#20BC47", earnPct: "7.00%", isJoined: true },
    ],
    preQualified: [
      { brandImage: getBrandAvatar("Nike"), brandName: "Nike", role: "Nike Partners", price: "$85.00", stockStatus: "In Stock", stockColor: "#20BC47", earnPct: "8.00%", badge: "Pre-Qualified" },
    ],
    other: [
      { brandImage: getBrandAvatar("Adidas"), brandName: "Adidas", role: "Brand Creator", price: "$75.00", stockStatus: "In Stock", stockColor: "#20BC47", earnPct: "5.00%" },
      { brandImage: getBrandAvatar("Shopify"), brandName: "Shopify", role: "Shopify Affiliates", price: "$65.00", priceStrike: "$85.00", stockStatus: "In Stock", stockColor: "#20BC47", earnPct: "$58 CPA" },
    ],
  },
  "Nike Dunk Low": {
    joined: [
      { brandImage: getBrandAvatar("Nike"), brandName: "Nike", role: "Nike Partners", price: "$110.00", stockStatus: "In Stock", stockColor: "#20BC47", earnPct: "8.00%", isJoined: true },
    ],
    preQualified: [
      { brandImage: getBrandAvatar("Adidas"), brandName: "Adidas", role: "Brand Creator", price: "$100.00", stockStatus: "Out of Stock", stockColor: "#BF1044", earnPct: "5.00%", badge: "Pre-Qualified" },
    ],
    other: [
      { brandImage: getBrandAvatar("Puma"), brandName: "Puma", role: "Puma Affiliate", price: "$95.00", stockStatus: "In Stock", stockColor: "#20BC47", earnPct: "4.30%" },
      { brandImage: getBrandAvatar("By Humankind"), brandName: "By Humankind", role: "Humankind Affiliates", price: "$45.00", priceStrike: "$60.00", stockStatus: "In Stock", stockColor: "#20BC47", earnPct: "10.00%" },
    ],
  },
  "Puma RS-X": {
    joined: [
      { brandImage: getBrandAvatar("Puma"), brandName: "Puma", role: "Puma Affiliate", price: "$110.00", stockStatus: "In Stock", stockColor: "#20BC47", earnPct: "4.30%", isJoined: true },
    ],
    preQualified: [
      { brandImage: getBrandAvatar("Nike"), brandName: "Nike", role: "Nike Partners", price: "$120.00", stockStatus: "In Stock", stockColor: "#20BC47", earnPct: "8.00%", badge: "Pre-Qualified" },
    ],
    other: [
      { brandImage: getBrandAvatar("Adidas"), brandName: "Adidas", role: "Brand Creator", price: "$100.00", stockStatus: "In Stock", stockColor: "#20BC47", earnPct: "5.00%" },
      { brandImage: getBrandAvatar("Shopify"), brandName: "Shopify", role: "Shopify Affiliates", price: "$85.00", priceStrike: "$110.00", stockStatus: "In Stock", stockColor: "#20BC47", earnPct: "$58 CPA" },
    ],
  },
  "Nike": {
    joined: [
      { brandImage: getBrandAvatar("Nike"), brandName: "Nike", role: "Nike Partners", price: "$150.00", stockStatus: "In Stock", stockColor: "#20BC47", earnPct: "8.00%", isJoined: true },
    ],
    preQualified: [
      { brandImage: getBrandAvatar("Adidas"), brandName: "Adidas", role: "Brand Creator", price: "$130.00", stockStatus: "In Stock", stockColor: "#20BC47", earnPct: "5.00%", badge: "Pre-Qualified" },
    ],
    other: [
      { brandImage: getBrandAvatar("TechCrunch"), brandName: "TechCrunch", role: "TC Sponsored", price: "$0.00", stockStatus: "In Stock", stockColor: "#20BC47", earnPct: "12.00%" },
      { brandImage: getBrandAvatar("Boldbody"), brandName: "Boldbody", role: "Boldbody Creators", price: "$0.00", stockStatus: "In Stock", stockColor: "#20BC47", earnPct: "$250 CPA" },
    ],
  },
};

/* ============ Sub-components ============ */

function BrandAvatar({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="size-[40px] rounded-[var(--radius)] border border-sidebar-border bg-card overflow-hidden shrink-0 flex items-center justify-center">
      <img alt={alt} className="size-full object-contain" src={src} />
    </div>
  );
}

function StatusDot({ color }: { color: string }) {
  return (
    <svg className="size-[8px] shrink-0" viewBox="0 0 8 8" fill="none">
      <circle cx="4" cy="4" r="4" fill={color} />
    </svg>
  );
}

function OfferRow({
  brandImage,
  brandName,
  role,
  price,
  priceStrike,
  stockStatus,
  stockColor,
  earnPct,
  isJoined,
  badge,
  onBrandClick,
}: BrandOffer & { onBrandClick?: () => void }) {
  return (
    <div className="flex gap-[10px] items-start px-[32px] w-full">
      <BrandAvatar src={brandImage} alt={brandName} />

      {/* Brand info */}
      <div className="flex-1 flex flex-col items-start min-w-0">
        <span
          className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground leading-[18px] truncate cursor-pointer hover:text-accent transition-colors"
          onClick={onBrandClick}
        >
          {brandName}
        </span>
        <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] font-[number:var(--font-weight-normal)] text-muted-foreground leading-[24px]">
          {role}
        </span>
        {priceStrike ? (
          <div className="flex gap-[8px] items-center">
            <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-normal)] text-destructive-foreground leading-[18px]">
              {price}
            </span>
            <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-normal)] text-muted-foreground leading-[18px] line-through">
              {priceStrike}
            </span>
          </div>
        ) : (
          <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-normal)] text-muted-foreground leading-[18px]">
            {price}
          </span>
        )}
        {badge && (
          <span className="mt-[4px] inline-flex items-center justify-center h-[24px] px-[12px] rounded-button bg-muted font-['Sarabun',sans-serif] text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] bg-clip-text bg-gradient-to-r from-[#f77300] to-[#eb0987]" style={{ WebkitTextFillColor: "transparent", WebkitBackgroundClip: "text" }}>
            <span className="bg-muted rounded-button px-[12px] h-[24px] flex items-center">
              <span className="bg-gradient-to-r from-[#f77300] to-[#eb0987] bg-clip-text" style={{ WebkitTextFillColor: "transparent", WebkitBackgroundClip: "text" }}>
                {badge}
              </span>
            </span>
          </span>
        )}
      </div>

      {/* Right side: status + earn + action */}
      <div className="flex gap-[10px] items-center shrink-0">
        <div className="flex flex-col items-end justify-center w-[91px]">
          <div className="flex gap-[4px] items-center justify-end w-full">
            <StatusDot color={stockColor} />
            <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-normal)] text-card-foreground leading-[18px] truncate text-right">
              {stockStatus}
            </span>
          </div>
          <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-normal)] text-card-foreground leading-[24px]">
            Earn {earnPct}
          </span>
        </div>

        {isJoined ? (
          <button className="size-[40px] rounded-button bg-accent flex items-center justify-center shrink-0 cursor-pointer hover:opacity-90 transition-opacity">
            <Copy className="size-[16px] text-accent-foreground" />
          </button>
        ) : (
          <button className="size-[40px] rounded-button bg-muted border border-muted flex items-center justify-center shrink-0 cursor-pointer hover:bg-sidebar-border transition-colors">
            <Plus className="size-[16px] text-card-foreground" />
          </button>
        )}
      </div>
    </div>
  );
}

function SectionSeparator() {
  return <div className="h-px w-full bg-sidebar-border" />;
}

function SectionLabel({ label }: { label: string }) {
  return (
    <div className="px-[32px] w-full">
      <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground leading-[20px]">
        {label}
      </span>
    </div>
  );
}

/* ============ Main Slideout ============ */

export function ProductProfileSlideout({ isOpen, onClose, productData }: ProductProfileSlideoutProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { openBrandProfile } = useBrandProfile();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      if (scrollRef.current) scrollRef.current.scrollTop = 0;
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !productData) return null;

  const offers = productOffersCatalog[productData.name];
  /* Fallback: if product not in catalog, build a generic set */
  const resolvedOffers: ProductOffers = offers ?? {
    joined: [
      { brandImage: getBrandAvatar("Nike"), brandName: "Nike", role: "Nike Partners", price: "$0.00", stockStatus: "In Stock", stockColor: "#20BC47", earnPct: "8.00%", isJoined: true },
    ],
    preQualified: [
      { brandImage: getBrandAvatar("Adidas"), brandName: "Adidas", role: "Brand Creator", price: "$0.00", stockStatus: "In Stock", stockColor: "#20BC47", earnPct: "5.00%", badge: "Pre-Qualified" },
    ],
    other: [
      { brandImage: getBrandAvatar("Puma"), brandName: "Puma", role: "Puma Affiliate", price: "$0.00", stockStatus: "In Stock", stockColor: "#20BC47", earnPct: "4.30%" },
    ],
  };

  return (
    <div className="fixed inset-0 z-[1000]">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[rgba(0,0,0,0.5)] transition-opacity"
        onClick={onClose}
      />

      {/* Slideout Panel */}
      <div className="absolute right-0 top-0 bottom-0 w-full max-w-[1000px] bg-card rounded-tl-[var(--radius)] rounded-bl-[var(--radius)] shadow-[-4px_0_24px_rgba(0,0,0,0.12)] flex flex-col animate-in slide-in-from-right duration-300">
        {/* Top bar */}
        <div className="flex items-center px-[24px] py-[16px] border-b border-sidebar-border shrink-0">
          <button
            onClick={onClose}
            className="size-[40px] rounded-full bg-muted flex items-center justify-center cursor-pointer hover:bg-sidebar-border transition-colors"
            aria-label="Close"
          >
            <X className="size-[12px] text-foreground" />
          </button>
        </div>

        {/* Scrollable body */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto min-h-0">
          <div className="flex min-h-full">
            {/* ── Left column: Product image ── */}
            <div className="w-[50%] p-[30px] flex flex-col gap-[12px]">
              <div className="relative w-full aspect-square rounded-[var(--radius)] border border-sidebar-border bg-muted overflow-hidden">
                {/* Heart button */}
                <button className="absolute top-[12px] right-[12px] z-10 size-[30px] rounded-[var(--radius)] border border-sidebar-border bg-card flex items-center justify-center cursor-pointer hover:bg-muted transition-colors">
                  <Heart className="size-[14px] text-card-foreground" />
                </button>

                {/* Product image */}
                <img
                  alt={productData.name}
                  className="w-full h-full object-cover"
                  src={productData.image}
                />
              </div>
            </div>

            {/* Vertical separator */}
            <div className="w-px bg-sidebar-border shrink-0 self-stretch" />

            {/* ── Right column: Product info & offers ── */}
            <div className="w-[50%] flex flex-col gap-[20px] pt-[30px] pb-[40px]">
              {/* Title + description */}
              <div className="flex flex-col gap-[24px] px-[32px]">
                <h2 className="font-['Sarabun',sans-serif] text-[length:var(--text-xl)] font-[number:var(--font-weight-medium)] text-card-foreground capitalize">
                  {productData.name}
                </h2>

                <div className="flex flex-col gap-[8px]">
                  <span className="font-['Sarabun',sans-serif] text-[length:var(--text-lg)] font-[number:var(--font-weight-medium)] text-card-foreground">
                    Offer From
                  </span>
                  <p className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-normal)] text-muted-foreground leading-[18px]">
                    Click a brand to explore offer details, or copy your tracking link instantly.
                  </p>
                </div>
              </div>

              {/* Joined section */}
              {resolvedOffers.joined.length > 0 && (
                <>
                  <SectionLabel label="Joined" />
                  {resolvedOffers.joined.map((offer, i) => (
                    <OfferRow key={`joined-${offer.brandName}-${i}`} {...offer} onBrandClick={() => openBrandProfile({ name: offer.brandName })} />
                  ))}
                  <SectionSeparator />
                </>
              )}

              {/* Pre-Qualified section */}
              {resolvedOffers.preQualified.length > 0 && (
                <>
                  <SectionLabel label="Pre-Qualified" />
                  {resolvedOffers.preQualified.map((offer, i) => (
                    <OfferRow key={`preq-${offer.brandName}-${i}`} {...offer} onBrandClick={() => openBrandProfile({ name: offer.brandName })} />
                  ))}
                  <SectionSeparator />
                </>
              )}

              {/* Other section */}
              {resolvedOffers.other.length > 0 && (
                <>
                  <SectionLabel label="Other" />
                  {resolvedOffers.other.map((offer, i) => (
                    <div key={`other-${offer.brandName}-${i}`} className="contents">
                      <OfferRow {...offer} onBrandClick={() => openBrandProfile({ name: offer.brandName })} />
                      {i < resolvedOffers.other.length - 1 && <SectionSeparator />}
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}