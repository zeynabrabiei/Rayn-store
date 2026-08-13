import Link from "next/link";

const defaultCategories = [
  {
    label: "تیشرت",
    href: "/products?category=tshirt",
  },
  {
    label: "پیراهن",
    href: "/products?category=shirt",
  },
  {
    label: "شلوار",
    href: "/products?category=pants",
  },
  {
    label: "کت و جلیقه",
    href: "/products?category=jacket",
  },
  {
    label: "هودی و سویشرت",
    href: "/products?category=hoodie",
  },
];

const defaultQuickLinks = [
  {
    label: "خانه",
    href: "/",
  },
  {
    label: "فروشگاه",
    href: "/products",
  },
  {
    label: "دسته‌بندی‌ها",
    href: "/products",
  },
  {
    label: "درباره ما",
    href: "/about",
  },
  {
    label: "تماس با ما",
    href: "/contact",
  },
];

function InstagramIcon() {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M21.3 4.3 18 19.8c-.2 1.1-.9 1.4-1.8.9l-4.9-3.6-2.4 2.3c-.3.3-.5.5-1 .5l.4-5 9.1-8.2c.4-.3-.1-.5-.6-.2L5.6 13.1l-4.8-1.5c-1-.3-1-1 .2-1.5L19.7 3c.9-.3 1.8.2 1.6 1.3Z" />
    </svg>
  );
}

function RubikaIcon() {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="4" y="4" width="16" height="16" rx="5" />
      <path d="m9 9 6 3-6 3V9Z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.4 2.1L8.1 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.6 2.6.7A2 2 0 0 1 22 16.9Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export default function Footer({
  phone = "۰۹۱۲ ۱۲۳ ۴۵۶۷",
  email = "info@rayn.com",
  address = "تهران، خیابان ولیعصر، پلاک ۱۲۳",
  instagram = "https://instagram.com/rayn_men",
  telegram = "https://t.me/rayn_men",
  rubika = "https://rubika.ir/rayn_men",
  categories = defaultCategories,
  quickLinks = defaultQuickLinks,
  year = new Date().getFullYear(),
}) {
  return (
    <footer className="bg-[#111111] text-white">

      <div className="mx-auto max-w-[1440px] px-6 py-14 sm:px-8 lg:px-12">

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">

          {/* Brand */}
          <div className="lg:col-span-1">
            <Link
              href="/"
              className="inline-flex flex-col leading-none"
            >
              <span className="text-[28px] font-semibold tracking-[0.28em]">
                RAYN
              </span>

              <span className="mt-1 text-[11px] tracking-[0.14em] text-[#d8d1c8]">
                ر ا ی ن
              </span>
            </Link>

            <p className="mt-6 max-w-[280px] text-[13px] leading-7 text-[#b9b9b9]">
              راین، انتخابی برای مردان خاص‌پسند.
              با ما استایل ساده، باکیفیت و مدرن خودت را کامل کن.
            </p>

            {/* Social */}
            <div className="mt-7 flex items-center gap-3">
              <a
                href={instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="اینستاگرام"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#333333] text-[#dddddd] transition-all hover:border-[#8a6a4a] hover:text-[#c49a6c]"
              >
                <InstagramIcon />
              </a>

              <a
                href={rubika}
                target="_blank"
                rel="noreferrer"
                aria-label="روبیکا"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#333333] text-[#dddddd] transition-all hover:border-[#8a6a4a] hover:text-[#c49a6c]"
              >
                <RubikaIcon />
              </a>

              <a
                href={telegram}
                target="_blank"
                rel="noreferrer"
                aria-label="تلگرام"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#333333] text-[#dddddd] transition-all hover:border-[#8a6a4a] hover:text-[#c49a6c]"
              >
                <TelegramIcon />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[15px] font-semibold">
              دسترسی سریع
            </h3>

            <ul className="mt-6 space-y-3.5">
              {quickLinks.map((item) => (
                <li key={`${item.href}-${item.label}`}>
                  <Link
                    href={item.href}
                    className="text-[13px] text-[#b9b9b9] transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-[15px] font-semibold">
              دسته‌بندی‌ها
            </h3>

            <ul className="mt-6 space-y-3.5">
              {categories.map((item) => (
                <li key={`${item.href}-${item.label}`}>
                  <Link
                    href={item.href}
                    className="text-[13px] text-[#b9b9b9] transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[15px] font-semibold">
              اطلاعات تماس
            </h3>

            <div className="mt-6 space-y-5">

              <a
                href={`tel:${phone.replace(/\s/g, "")}`}
                className="flex items-start gap-3 text-[13px] text-[#b9b9b9] transition-colors hover:text-white"
                dir="rtl"
              >
                <span className="mt-0.5 shrink-0 text-[#c49a6c]">
                  <PhoneIcon />
                </span>

                <span>{phone}</span>
              </a>

              <a
                href={`mailto:${email}`}
                className="flex items-start gap-3 text-[13px] text-[#b9b9b9] transition-colors hover:text-white"
              >
                <span className="mt-0.5 shrink-0 text-[#c49a6c]">
                  <MailIcon />
                </span>

                <span>{email}</span>
              </a>

              <div
                className="flex items-start gap-3 text-[13px] leading-6 text-[#b9b9b9]"
                dir="rtl"
              >
                <span className="mt-1 shrink-0 text-[#c49a6c]">
                  <MapPinIcon />
                </span>

                <span>{address}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 border-t border-[#292929] pt-6">
          <div className="flex flex-col items-center justify-between gap-3 text-[12px] text-[#858585] sm:flex-row">
            <p>
              © {year} تمامی حقوق این وب‌سایت متعلق به راین می‌باشد.
            </p>

            <p>
              طراحی و توسعه با Next.js
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
}