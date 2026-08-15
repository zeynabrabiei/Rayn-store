"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const {
    cart,
    cartTotal,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useCart();

  if (!cart.length) {
    return (
      <section className="mx-auto flex min-h-[70vh] max-w-7xl items-center justify-center px-5">
        <div className="text-center">

          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-white text-3xl">
            🛍
          </div>

          <h1 className="mt-8 text-3xl font-black">
            سبد خرید شما خالی است
          </h1>

          <p className="mt-4 text-sm text-black/40">
            هنوز محصولی به سبد خرید اضافه نکرده‌اید.
          </p>

          <Link
            href="/products"
            className="mt-8 inline-flex rounded-full bg-black px-8 py-4 text-sm font-bold text-white"
          >
            مشاهده محصولات
          </Link>

        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8 lg:py-20">

      <div className="mb-12">
        <p className="text-xs font-bold tracking-[0.3em] text-black/40">
          YOUR BAG
        </p>

        <h1 className="mt-3 text-4xl font-black">
          سبد خرید
        </h1>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">

        <div className="space-y-4">

          {cart.map((item) => (
            <div
              key={item.id}
              className="flex gap-5 rounded-4xl bg-white p-5"
            >

              <img
                src={item.image}
                alt={item.title}
                className="h-28 w-24 rounded-2xl bg-[#F4F1EB] object-contain p-3"
              />

              <div className="flex min-w-0 flex-1 flex-col justify-between">

                <div className="flex justify-between gap-4">

                  <h2 className="line-clamp-2 text-sm font-bold leading-7">
                    {item.title}
                  </h2>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-xs text-black/30 hover:text-red-500"
                  >
                    حذف
                  </button>

                </div>

                <div className="flex items-center justify-between">

                  <div className="flex items-center gap-3 rounded-full border border-black/10 p-1">
                    <button
                      onClick={() => increaseQuantity(item.id)}
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-black text-white"
                    >
                      +
                    </button>

                    <span className="w-5 text-center text-xs">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => decreaseQuantity(item.id)}
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-black text-white"
                    >
                      −
                    </button>
                  </div>

                  <span className="font-black">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>

                </div>

              </div>
            </div>
          ))}

        </div>

        <aside className="h-fit rounded-4xl bg-[#111111] p-7 text-white">

          <h2 className="text-lg font-bold">
            خلاصه سفارش
          </h2>

          <div className="mt-8 flex justify-between text-sm text-white/50">
            <span>مجموع</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>

          <div className="my-6 border-t border-white/10" />

          <div className="flex justify-between">
            <span className="font-bold">
              مبلغ نهایی
            </span>

            <span className="text-xl font-black">
              ${cartTotal.toFixed(2)}
            </span>
          </div>

          <Link
            href="/contact"
            className="mt-8 block rounded-full bg-white py-4 text-center text-sm font-black text-black transition hover:bg-white/90"
          >
            ثبت سفارش و ارتباط با ما
          </Link>

          <p className="mt-5 text-center text-xs leading-6 text-white/40">
            پرداخت آنلاین به‌زودی فعال خواهد شد.
          </p>

        </aside>

      </div>

    </section>
  );
}