import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-24 bg-[#111111] text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">

        <div className="grid gap-12 md:grid-cols-3">

          <div>
            <div className="text-3xl font-black tracking-[0.2em]">
              RAYN
            </div>

            <p className="mt-5 max-w-sm text-sm leading-8 text-white/50">
              راین؛ انتخابی برای استایل ساده، مدرن و ماندگار.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold">
              دسترسی سریع
            </h3>

            <div className="mt-5 flex flex-col gap-4 text-sm text-white/50">
              <Link href="/products" className="hover:text-white">
                فروشگاه
              </Link>

              <Link href="/cart" className="hover:text-white">
                سبد خرید
              </Link>

              <Link href="/contact" className="hover:text-white">
                تماس با ما
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold">
              ارتباط با راین
            </h3>

            <p className="mt-5 text-sm leading-8 text-white/50">
              برای ثبت سفارش و دریافت اطلاعات بیشتر، فعلاً
              از طریق راه‌های ارتباطی با ما در تماس باشید.
            </p>

            <Link
              href="/contact"
              className="mt-5 inline-flex border-b border-white pb-1 text-sm"
            >
              راه‌های ارتباطی
            </Link>
          </div>

        </div>

        <div className="mt-16 border-t border-white/10 pt-6 text-xs text-white/30">
          © {new Date().getFullYear()} RAYN. تمامی حقوق محفوظ است.
        </div>

      </div>
    </footer>
  );
}