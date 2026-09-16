import { useState, useEffect } from "react";
import { useSearchParams } from "react-router";
import { Search, SlidersHorizontal, Star, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { useBrandProfile } from "../BrandProfileContext";

const categories = ["All", "Fashion", "Health & Fitness", "Technology", "Travel", "Home & Garden", "Finance", "Food & Drink"];

const featuredBrands = [
  { id: "1", name: "Adidas", category: "Fashion", commission: "5%", rating: 4.8, partners: "12.4K", description: "Global sportswear and athletic footwear brand with a strong affiliate program.", image: "" },
  { id: "2", name: "Nike", category: "Fashion", commission: "8%", rating: 4.9, partners: "18.2K", description: "World-leading sports apparel brand offering competitive commissions for affiliates.", image: "" },
  { id: "3", name: "Shopify", category: "Technology", commission: "$58 CPA", rating: 4.7, partners: "8.1K", description: "E-commerce platform powering millions of businesses. High CPA payouts available.", image: "" },
  { id: "4", name: "Expedia", category: "Travel", commission: "6%", rating: 4.5, partners: "5.6K", description: "Leading travel booking platform with commissions on hotels, flights, and packages.", image: "" },
  { id: "5", name: "Blue Apron", category: "Food & Drink", commission: "$15 CPA", rating: 4.3, partners: "3.2K", description: "Meal kit delivery service offering generous per-lead commissions to partners.", image: "" },
  { id: "6", name: "Wayfair", category: "Home & Garden", commission: "7%", rating: 4.6, partners: "6.8K", description: "Online furniture and home décor retailer with high average order values.", image: "" },
  { id: "7", name: "NordVPN", category: "Technology", commission: "40%", rating: 4.8, partners: "9.4K", description: "Leading VPN provider with one of the highest commission rates in tech.", image: "" },
  { id: "8", name: "Peloton", category: "Health & Fitness", commission: "$100 CPA", rating: 4.4, partners: "4.1K", description: "Connected fitness brand offering flat-rate payouts for equipment referrals.", image: "" },
];

const trendingPrograms = [
  { name: "TikTok Shop Affiliates", growth: "+320%", category: "Technology" },
  { name: "Temu Partners", growth: "+245%", category: "Fashion" },
  { name: "Athletic Greens", growth: "+180%", category: "Health & Fitness" },
  { name: "Notion Affiliates", growth: "+156%", category: "Technology" },
  { name: "Lululemon", growth: "+134%", category: "Fashion" },
];

export function DiscoverPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const { openBrandProfile } = useBrandProfile();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    if (searchParams.get("pipeline") === "ups") {
      openBrandProfile({ name: "Expedia" });
    }
    // openBrandProfile is recreated each render — omit from deps to avoid a loop.
  }, [searchParams]);

  const filtered = featuredBrands.filter((b) => {
    const matchSearch = b.name.toLowerCase().includes(search.toLowerCase());
    const matchCategory = activeCategory === "All" || b.category === activeCategory;
    return matchSearch && matchCategory;
  });

  return (
    <div className="flex flex-col gap-[24px] p-[32px] w-[90%] mx-auto">
      {/* Header */}
      <div>
        <h3 className="text-card-foreground mb-[4px]">Discover Programs</h3>
        <p className="text-muted-foreground">Explore top affiliate programs and find new brands to partner with</p>
      </div>

      <div className="rounded-[var(--radius)] border border-sidebar-border bg-muted px-[16px] py-[12px]">
        <p className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-card-foreground">
          Pipeline test — UPS send proposal. Open <strong>Expedia</strong> (or any brand that is not Adidas/Nike/Shopify) to try Details with a persistent Send proposal CTA.
        </p>
      </div>

      {/* Search + Filter */}
      <div className="flex items-center gap-[12px]">
        <div className="flex-1 flex items-center gap-[8px] h-[40px] px-[12px] rounded-lg border border-sidebar-border bg-card">
          <Search className="size-[16px] text-muted-foreground shrink-0" />
          <input
            type="text"
            placeholder="Search brands, niches, or programs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 bg-transparent outline-none text-card-foreground placeholder:text-muted-foreground"
          />
        </div>
        <button className="flex items-center gap-[8px] h-[40px] px-[16px] rounded-lg border border-sidebar-border bg-card text-card-foreground cursor-pointer hover:bg-muted transition-colors">
          <SlidersHorizontal className="size-[14px]" />
          <span className="text-[length:var(--text-base)] font-[number:var(--font-weight-medium)]">Filters</span>
        </button>
      </div>

      {/* Category pills */}
      <div className="flex gap-[8px] flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`h-[32px] px-[16px] rounded-button text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] cursor-pointer transition-colors ${
              activeCategory === cat
                ? "bg-foreground text-background"
                : "bg-muted text-card-foreground hover:bg-sidebar-border"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Trending sidebar + grid layout */}
      <div className="flex gap-[24px]">
        {/* Main grid */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-[16px]">
            <h4 className="text-card-foreground">Featured Programs</h4>
            <span className="text-[length:var(--text-sm)] text-muted-foreground">{filtered.length} programs</span>
          </div>
          <div className="grid grid-cols-2 gap-[16px]">
            {filtered.map((brand) => (
              <div
                key={brand.id}
                className={`bg-card rounded-lg border border-sidebar-border p-[20px] hover:shadow-sm transition-shadow cursor-pointer`}
                onClick={() => openBrandProfile({ name: brand.name })}
              >
                <div className="flex items-start gap-[12px] mb-[12px]">
                  <div className="bg-muted rounded-lg size-[48px] flex items-center justify-center shrink-0">
                    <span className="text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground">
                      {brand.name.substring(0, 2).toUpperCase()}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-[8px]">
                      <h4 className="text-card-foreground truncate">{brand.name}</h4>
                      <div className="flex items-center gap-[2px] shrink-0">
                        <Star className="size-[12px] text-[#ffb800] fill-[#ffb800]" />
                        <span className="text-[length:var(--text-sm)] text-card-foreground">{brand.rating}</span>
                      </div>
                    </div>
                    <p className="text-[length:var(--text-sm)] text-muted-foreground">{brand.category} &middot; {brand.partners} partners</p>
                  </div>
                </div>
                <p className="text-muted-foreground mb-[16px] line-clamp-2">{brand.description}</p>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center h-[24px] px-[8px] rounded-[4px] bg-[#b6ffc9] text-[#275143] text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)]">
                    Earn {brand.commission}
                  </span>
                  <button className="text-accent text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] flex items-center gap-[4px] cursor-pointer hover:opacity-80 transition-opacity">
                    Apply <ArrowRight className="size-[14px]" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="bg-card rounded-lg border border-sidebar-border py-[48px] flex flex-col items-center gap-[8px]">
              <p className="text-muted-foreground">No programs found matching your criteria.</p>
            </div>
          )}
        </div>

        {/* Trending sidebar */}
        <div className="w-[260px] shrink-0">
          <div className="bg-card rounded-lg border border-sidebar-border p-[20px] sticky top-[32px]">
            <h4 className="text-card-foreground mb-[16px]">Trending Programs</h4>
            <div className="flex flex-col gap-[12px]">
              {trendingPrograms.map((prog) => (
                <div key={prog.name} className="flex items-center justify-between gap-[8px]">
                  <div className="min-w-0">
                    <p className="font-[number:var(--font-weight-medium)] text-card-foreground truncate">{prog.name}</p>
                    <p className="text-[length:var(--text-sm)] text-muted-foreground">{prog.category}</p>
                  </div>
                  <span className="text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] text-[#275143] shrink-0">
                    {prog.growth}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}