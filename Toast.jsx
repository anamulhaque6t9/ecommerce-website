import { useEffect } from "react";
import { useCart } from "../context/CartContext";

export default function Toast() {
  const { toast, setToast } = useCart();

  // Synchronize: start a timer whenever a new message appears
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 2000);
    return () => clearTimeout(timer);
  }, [toast, setToast]);

  if (!toast) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-lg shadow-lg">
      ✅ {toast}
    </div>
  );
}