
import { getProducts } from "@/lib/api";
import Link from "next/link";

export const metadata = {
  title: "RAYN | راین",
  description: "فروشگاه پوشاک مردانه راین",
};

export default async function HomePage() {
  let products = [];

  try {
    products = await getProducts();
  } catch (error) {
    console.error("Products API Error:", error);
  }

  return (
    <main className="min-h-screen bg-[#F7F4EF]">
      {/* Hero */}
      <section className="mx-auto max-w-[1440px] px-5 pb-12 pt-10 sm:px-8 lg:px-12 lg:pb-20 lg:pt-16">
        <div className="grid min-h-[520px] items-center overflow-hidden rounded-[24px] bg-[#E8E1D7] lg:grid-cols-2">
          <div className="p-8 sm:p-12 lg:p-16">
            <p className="mb-4 text-xs tracking-[0.25em] text-[#8A6A4A]">
              RAYN MEN
            </p>

            <h1 className="max-w-[600px] text-4xl font-semibold leading-[1.4] text-[#111111] sm:text-5xl lg:text-6xl">
              استایل ساده،
              <br />
              انتخاب متفاوت
            </h1>

            <p className="mt-6 max-w-[500px] text-sm leading-8 text-[#666666] sm:text-base">
              مجموعه‌ای از پوشاک مردانه با طراحی مینیمال،
              کیفیت مناسب و استایل روزمره.
            </p>

            <Link
              href="#products"
              className="mt-8 inline-flex bg-[#111111] px-8 py-4 text-sm font-medium text-white transition hover:bg-[#5C4632]"
            >
              مشاهده محصولات
            </Link>
          </div>

          {/* موقتاً به جای عکس واقعی */}
          <div className="flex min-h-[380px] items-center justify-center bg-[#D8CFC3] lg:min-h-full">
            <span className="text-5xl font-semibold tracking-[0.25em] text-[#8A6A4A]">
              RAYN
            </span>
          </div>
        </div>
      </section>

      {/* Products */}
      <section
        id="products"
        className="mx-auto max-w-[1440px] px-5 pb-20 sm:px-8 lg:px-12"
      >
        <div className="mb-10 flex items-end justify-between border-b border-[#DED8D0] pb-7">
          <div>
            <p className="mb-2 text-xs tracking-[0.2em] text-[#8A6A4A]">
              COLLECTION
            </p>

            <h2 className="text-3xl font-semibold text-[#111111]">
              محصولات راین
            </h2>
          </div>

          <span className="text-sm text-[#777777]">
            {products.length} محصول
          </span>
        </div>

        {products.length === 0 ? (
          <div className="flex min-h-[280px] items-center justify-center rounded-2xl border border-[#DED8D0] bg-white">
            <div className="text-center">
              <p className="font-medium text-[#222222]">
                محصولی برای نمایش وجود ندارد
              </p>

              <p className="mt-2 text-sm text-[#777777]">
                دریافت محصولات با مشکل مواجه شد.
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                className="group"
              >
                <article>
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#ECE8E1]">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="pt-4">
                    <p className="mb-2 text-xs text-[#888888]">
                      {product.category}
                    </p>

                    <h3 className="line-clamp-2 text-[15px] font-medium leading-6 text-[#111111] transition-colors group-hover:text-[#8A6A4A]">
                      {product.title}
                    </h3>

                    <p className="mt-3 text-sm font-semibold text-[#111111]">
                      {Number(product.price).toLocaleString("fa-IR")} تومان
                    </p>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}