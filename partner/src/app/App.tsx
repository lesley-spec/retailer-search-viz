import { RouterProvider } from "react-router";
import { router } from "./routes";
import { BrandProfileProvider } from "./components/BrandProfileContext";
import { ProductProfileProvider } from "./components/ProductProfileContext";

export default function App() {
  return (
    <BrandProfileProvider>
      <ProductProfileProvider>
        <RouterProvider router={router} />
      </ProductProfileProvider>
    </BrandProfileProvider>
  );
}