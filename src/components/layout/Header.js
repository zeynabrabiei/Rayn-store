import Link from "next/link";

const navItems = [
  {
    label: "فروشگاه",
    href: "/products",
  },
  {
    label: "دسته‌بندی‌ها",
    href: "/products#products",
  },
  {
    label: "تماس با ما",
    href: "/contact",
  },
];

function SearchIcon() {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c.9-4 3.6-6 8-6s7.1 2 8 6" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 8h12l1 12H5L6 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    >
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </svg>
  );
}

export default function Header({ cartCount = 0 }) {
  return (
    <header className="w-full border-b border-[#ece9e4] bg-white">
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">

        {/* Logo */}
        <Link
          href="/"
          aria-label="RAYN"
          className="flex flex-col items-center leading-none"
        >
          <span className="text-[27px] font-semibold tracking-[0.28em] text-[#111111]">
            RAYN
          </span>

          <span className="mt-1 text-[11px] tracking-[0.15em] text-[#111111]">
            ر ا ی ن
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-9 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-[14px] font-medium text-[#222222] transition-colors duration-200 hover:text-[#8a6a4a]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3 sm:gap-4">

          {/* Search */}
          <button
            type="button"
            aria-label="جستجو"
            className="hidden text-[#111111] transition-colors hover:text-[#8a6a4a] sm:block"
          >
            <SearchIcon />
          </button>

          {/* Account */}
          <Link
            href="/account"
            aria-label="حساب کاربری"
            className="text-[#111111] transition-colors hover:text-[#8a6a4a]"
          >
            <UserIcon />
          </Link>

          {/* Cart */}
          <Link
            href="/cart"
            aria-label="سبد خرید"
            className="relative text-[#111111] transition-colors hover:text-[#8a6a4a]"
          >
            <BagIcon />

            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#111111] px-1 text-[9px] font-medium text-white">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </Link>

          {/* Mobile Menu */}
          <button
            type="button"
            aria-label="منو"
            className="text-[#111111] lg:hidden"
          >
            <MenuIcon />
          </button>
        </div>
      </div>
    </header>
  );
}