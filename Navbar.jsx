import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { itemCount } = useCart();

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-4 h-16">
        <a href="#/" className="text-2xl font-bold text-indigo-600">🛍️ ShopEasy</a>
        <div className="flex items-center gap-6 font-medium">
          <a href="#/" className="hover:text-indigo-600">Products</a>
          <a href="#/checkout" className="relative hover:text-indigo-600">
            🛒 Cart
            {itemCount > 0 && (
              <span className="absolute -top-3 -right-5 bg-rose-500 text-white text-xs font-bold rounded-full h-5 min-w-[1.25rem] px-1 flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </a>
        </div>
      </nav>
    </header>
  );
}