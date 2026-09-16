import { createContext, useContext, useState, type ReactNode } from "react";
import { ProductProfileSlideout } from "./ProductProfileSlideout";

export interface ProductProfileData {
  name: string;
  image: string;
}

interface ProductProfileContextType {
  isOpen: boolean;
  productData: ProductProfileData | null;
  openProductProfile: (data: ProductProfileData) => void;
  closeProductProfile: () => void;
}

const ProductProfileContext = createContext<ProductProfileContextType>({
  isOpen: false,
  productData: null,
  openProductProfile: () => {},
  closeProductProfile: () => {},
});

export function useProductProfile() {
  return useContext(ProductProfileContext);
}

export function ProductProfileProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [productData, setProductData] = useState<ProductProfileData | null>(null);

  const openProductProfile = (data: ProductProfileData) => {
    setProductData(data);
    setIsOpen(true);
  };

  const closeProductProfile = () => {
    setIsOpen(false);
  };

  return (
    <ProductProfileContext.Provider
      value={{
        isOpen,
        productData,
        openProductProfile,
        closeProductProfile,
      }}
    >
      {children}
      <ProductProfileSlideout
        isOpen={isOpen}
        onClose={closeProductProfile}
        productData={productData}
      />
    </ProductProfileContext.Provider>
  );
}
