import { useEffect } from "react";
import { PRODUCTS } from "./data/products";
import useHashRoute from "./hooks/useHashRoute";
import { CartProvider } from "./context/CartContext";
import Navbar from "./components/Navbar";
import Toast from "./components/Toast";
import ProductsPage from "./pages/ProductsPage";
import ProductDetails from "./pages/ProductDetails";
import Checkout from "./pages/Checkout";

export default function App() {
  const route = useHashRoute(); // "/", "/product/3", "/checkout"
  const parts = route.split("/").filter(Boolean); // ["product", "3"]

  // Synchronize: update the browser tab title whenever the page changes
  useEffect(() => {
    if (parts[0] === "product") {
      const p = PRODUCTS.find((item) => item.id === Number(parts[1]));
      document.title = (p ? p.name : "Not found") + " | ShopEasy";
    } else if (parts[0] === "checkout") {
      document.title = "Checkout | ShopEasy";
    } else {
      document.title = "ShopEasy - Products";
    }
  }, [route]); // eslint-disable-line react-hooks/exhaustive-deps

  // Choose which page to show
  let page;
  if (parts[0] === "product") page = <ProductDetails id={Number(parts[1])} />;
  else if (parts[0] === "checkout") page = <Checkout />;
  else page = <ProductsPage />;

  return (
    <CartProvider>
      <Navbar />
      {page}
      <Toast />
      <footer className="text-center text-slate-500 text-sm py-8">
        &copy; {new Date().getFullYear()} ShopEasy. Made with React and Tailwind CSS.
      </footer>
    </CartProvider>
  );
}