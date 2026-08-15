import Image from "next/image";
import Link from "next/link";
import { getProductById } from "@/lib/api";
import AddToCartButton from "@/components/products/AddToCartButton";

export default async function ProductPage({ params }) {
  const { id } = await params;

  const product = await getProductById(id);

  return (
    <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-20">

      <Link
        href="/products"
        className="mb-10 inline-flex text-sm text-black/50 hover:text-black"
      >
        ← بازگشت به فروشگاه
      </Link>

      <div className="grid overflow-hidden rounded-[2.5rem] bg-white lg:grid-cols-2">

        <div className="relative min-h-125 bg-[#F2F0EB]">
          <Image
            src={product.image}
            alt={product.title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-contain p-16"
          />
        </div>

        <div className="flex flex-col justify-center p-8 lg:p-16">

          <span className="text-xs uppercase tracking-[0.2em] text-black/40">
            {product.category}
          </span>

          <h1 className="mt-5 text-3xl font-black leading-normal lg:text-5xl">
            {product.title}
          </h1>

          <div className="mt-8 text-2xl font-black">
            ${product.price.toLocaleString()}
          </div>

          <p className="mt-8 text-sm leading-8 text-black/50">
            این محصول یکی از انتخاب‌های مجموعه راین است.
            جزئیات کامل محصول پس از اتصال API اصلی فروشگاه
            در این بخش نمایش داده خواهد شد.
          </p>

          <AddToCartButton product={product} />

        </div>

      </div>

    </section>
  );
}