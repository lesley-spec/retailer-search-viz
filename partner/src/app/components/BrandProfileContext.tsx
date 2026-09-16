import { createContext, useContext, useState, type ReactNode } from "react";
import { BrandProfileSlideout } from "./BrandProfileSlideout";
import { BrandProfileSlideout as BrandProfileSlideoutV2 } from "./BrandProfileSlideout_Variation2";
import { BrandProfileSlideout as BrandProfileSlideoutV3 } from "./BrandProfileSlideout_Variation3";
import { BrandProfileSlideout as BrandProfileSlideoutV4 } from "./BrandProfileSlideout_Variation4";
import { BrandProfileSlideout as BrandProfileSlideoutV5 } from "./BrandProfileSlideout_Variation5";

export interface BrandProfileData {
  name: string;
}

interface BrandProfileContextType {
  isOpen: boolean;
  brandData: BrandProfileData | null;
  openBrandProfile: (data: BrandProfileData) => void;
  closeBrandProfile: () => void;
}

const BrandProfileContext = createContext<BrandProfileContextType>({
  isOpen: false,
  brandData: null,
  openBrandProfile: () => {},
  closeBrandProfile: () => {},
});

export function useBrandProfile() {
  return useContext(BrandProfileContext);
}

// Map brands to their slideout variations
const BRAND_VARIATION_MAP: Record<string, number> = {
  "TechCrunch": 1,      // Single column with tabs (original)
  "Boldbody": 2,        // Sidebar navigation
  "Adidas": 3,          // Card grid layout
  "Nike": 4,            // Minimalist centered
  "Shopify": 5,         // Split header with sticky nav
  "By Humankind": 1,    // Default
  "Olynvolt": 1,        // Default
  "1 Up Nutrition": 1,  // Default
};

function getSlideoutVariation(brandName: string | null) {
  if (!brandName) return 1;
  return BRAND_VARIATION_MAP[brandName] || 1;
}

export function BrandProfileProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [brandData, setBrandData] = useState<BrandProfileData | null>(null);

  const openBrandProfile = (data: BrandProfileData) => {
    setBrandData(data);
    setIsOpen(true);
  };

  const closeBrandProfile = () => {
    setIsOpen(false);
  };

  // Select the appropriate slideout component based on brand
  const variation = getSlideoutVariation(brandData?.name || null);
  
  let SlideoutComponent;
  switch (variation) {
    case 2:
      SlideoutComponent = BrandProfileSlideoutV2;
      break;
    case 3:
      SlideoutComponent = BrandProfileSlideoutV3;
      break;
    case 4:
      SlideoutComponent = BrandProfileSlideoutV4;
      break;
    case 5:
      SlideoutComponent = BrandProfileSlideoutV5;
      break;
    default:
      SlideoutComponent = BrandProfileSlideout;
  }

  return (
    <BrandProfileContext.Provider
      value={{
        isOpen,
        brandData,
        openBrandProfile,
        closeBrandProfile,
      }}
    >
      {children}
      <SlideoutComponent
        isOpen={isOpen}
        onClose={closeBrandProfile}
        brandData={brandData}
      />
    </BrandProfileContext.Provider>
  );
}