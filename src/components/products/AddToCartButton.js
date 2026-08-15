"use client";

import { useCart } from "@/context/CartContext";

export default function AddToCartButton({ product }) {
  const { addToCart } = useCart();

  return (
    <button
      onClick={() => addToCart(product)}
      className="mt-10 w-full rounded-full bg-[#111111] px-8 py-5 text-sm font-bold text-white transition hover:-translate-y-1 hover:shadow-2xl"
    >
      افزودن به سبد خرید
    </button>
  );
}