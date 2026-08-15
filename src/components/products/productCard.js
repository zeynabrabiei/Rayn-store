"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <article className="group">

      <Link href={`/products/${product.id}`}>
        <div className="relative aspect-4/5 overflow-hidden rounded-4xl bg-white">

          <Image
            src={product.image}
            alt={product.title}
            fill
            sizes="(max-width: 768px) 100vw, 25vw"
            className="object-contain p-8 transition duration-700 group-hover:scale-105"
          />

          <div className="absolute inset-x-4 bottom-4 translate-y-16 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <button
              type="button"
              onClick={(event) => {
                event.preventDefault();
                addToCart(product);
              }}
              className="w-full rounded-full bg-[#111111] py-4 text-sm font-bold text-white"
            >
              افزودن به سبد خرید
            </button>
          </div>
        </div>
      </Link>

      <div className="px-2 pt-5">

        <p className="mb-2 text-xs text-black/40">
          {product.category}
        </p>

        <Link href={`/products/${product.id}`}>
          <h2 className="line-clamp-2 text-sm font-bold leading-7 transition group-hover:opacity-50">
            {product.title}
          </h2>
        </Link>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-base font-black">
            ${product.price.toLocaleString()}
          </span>

          <span className="text-xs text-black/30">
            مشاهده
          </span>
        </div>

      </div>
    </article>
  );
}