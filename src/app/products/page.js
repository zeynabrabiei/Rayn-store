import { getProducts } from "@/lib/api";
import ProductGrid from "@/components/products/ProductGrid";

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8 lg:py-20">

      <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">

        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-black/40">
            RAYN COLLECTION
          </p>

          <h1 className="text-4xl font-black tracking-tight sm:text-5xl">
            فروشگاه
          </h1>

          <p className="mt-5 max-w-lg text-sm leading-8 text-black/50">
            مجموعه‌ای از انتخاب‌های ساده، مدرن و مناسب برای
            استایل روزمره.
          </p>
        </div>

        <div className="rounded-full border border-black/10 px-5 py-3 text-xs">
          {products.length} محصول
        </div>

      </div>

      <ProductGrid products={products} />

    </section>
  );
}