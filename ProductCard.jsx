import { useCart } from "../context/CartContext";
import { money, stars } from "../utils/format";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <article className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition flex flex-col">
      <a
        href={"#/product/" + product.id}
        className="flex items-center justify-center text-7xl bg-slate-100 rounded-t-xl h-40"
      >
        {product.emoji}
      </a>

      <div className="p-4 flex flex-col flex-1">
        <span className="text-xs uppercase tracking-wide text-indigo-500 font-semibold">
          {product.category}
        </span>
        <a href={"#/product/" + product.id} className="font-semibold text-lg hover:text-indigo-600">
          {product.name}
        </a>
        <p className="text-amber-500 text-sm">
          {stars(product.rating)} <span className="text-slate-500">({product.rating})</span>
        </p>

        <div className="mt-auto pt-3 flex items-center justify-between">
          <span className="text-xl font-bold">{money(product.price)}</span>
          <button
            onClick={() => addToCart(product.id)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-3 py-2 rounded-lg"
          >
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}