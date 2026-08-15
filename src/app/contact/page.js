import Link from "next/link";

export const metadata = {
  title: "تماس با ما | RAYN",
  description: "راه‌های ارتباطی با فروشگاه راین",
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-7xl px-5 py-14 lg:px-8 lg:py-24">

      <section className="relative overflow-hidden rounded-[3rem] bg-[#111111] px-7 py-16 text-white sm:px-12 lg:px-20 lg:py-24">

        <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full border border-white/10" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full border border-white/10" />

        <div className="relative max-w-3xl">

          <span className="inline-flex rounded-full border border-white/15 px-4 py-2 text-xs text-white/60">
            RAYN STORE
          </span>

          <h1 className="mt-8 text-4xl font-black leading-normal sm:text-5xl lg:text-7xl">
            فروش آنلاین
            <br />
            <span className="text-white/40">
              به‌زودی آغاز می‌شود.
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-sm leading-8 text-white/50 sm:text-base">
            در حال آماده‌سازی زیرساخت فروش آنلاین راین هستیم.
            تا زمان فعال شدن پرداخت آنلاین، برای ثبت سفارش،
            استعلام موجودی و دریافت اطلاعات محصولات می‌توانید
            از طریق راه‌های ارتباطی زیر با ما در تماس باشید.
          </p>

        </div>

      </section>

      <section className="mt-8 grid gap-5 md:grid-cols-3">

        <a
          href="tel:+989000000000"
          className="group rounded-4xl bg-white p-7 transition duration-500 hover:-translate-y-1 hover:shadow-xl"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F2F0EB]">
            ☎
          </div>

          <p className="mt-7 text-xs text-black/40">
            تماس تلفنی
          </p>

          <h2 className="mt-2 text-lg font-black">
            0900 000 0000
          </h2>

          <span className="mt-6 inline-block text-xs text-black/40 transition group-hover:text-black">
            تماس با ما ←
          </span>
        </a>

        <a
          href="https://instagram.com/"
          target="_blank"
          rel="noreferrer"
          className="group rounded-4xl bg-white p-7 transition duration-500 hover:-translate-y-1 hover:shadow-xl"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F2F0EB]">
            ◎
          </div>

          <p className="mt-7 text-xs text-black/40">
            اینستاگرام
          </p>

          <h2 className="mt-2 text-lg font-black">
            @rayn.store
          </h2>

          <span className="mt-6 inline-block text-xs text-black/40 transition group-hover:text-black">
            مشاهده صفحه ←
          </span>
        </a>

        <a
          href="https://t.me/"
          target="_blank"
          rel="noreferrer"
          className="group rounded-4xl bg-white p-7 transition duration-500 hover:-translate-y-1 hover:shadow-xl"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F2F0EB]">
            ↗
          </div>

          <p className="mt-7 text-xs text-black/40">
            تلگرام
          </p>

          <h2 className="mt-2 text-lg font-black">
            @rayn_store
          </h2>

          <span className="mt-6 inline-block text-xs text-black/40 transition group-hover:text-black">
            ارتباط با ما ←
          </span>
        </a>

      </section>

      <section className="mt-8 rounded-4xl border border-black/5 bg-white p-8 text-center sm:p-12">

        <span className="text-xs font-bold tracking-[0.3em] text-black/30">
          STAY TUNED
        </span>

        <h2 className="mt-5 text-2xl font-black">
          به‌زودی امکان خرید مستقیم از سایت فعال می‌شود.
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-8 text-black/40">
          تا آن زمان، تیم راین از طریق تلفن و شبکه‌های اجتماعی
          پاسخگوی شما خواهد بود.
        </p>

        <Link
          href="/products"
          className="mt-8 inline-flex rounded-full bg-black px-8 py-4 text-sm font-bold text-white"
        >
          بازگشت به فروشگاه
        </Link>

      </section>

    </main>
  );
}

// import Link from "next/link";

// export const metadata = {
//   title: "درباره ما | RAYN",
//   description: "درباره برند راین و راه‌های ارتباط با ما",
// };

// export default function AboutPage() {
//   return (
//     <main className="min-h-screen bg-[#F7F4EF]">
//       {/* Hero */}
//       <section className="mx-auto max-w-360 px-5 pb-14 pt-10 sm:px-8 lg:px-12 lg:pb-20 lg:pt-16">
//         <div className="grid min-h-120 overflow-hidden rounded-[24px] bg-[#E8E1D7] lg:grid-cols-2">
          
//           <div className="flex items-center p-8 sm:p-12 lg:p-16">
//             <div>
//               <p className="mb-4 text-xs font-medium tracking-[0.25em] text-[#8A6A4A]">
//                 ABOUT RAYN
//               </p>

//               <h1 className="text-4xl font-semibold leading-[1.4] text-[#111111] sm:text-5xl lg:text-6xl">
//                 درباره
//                 <br />
//                 راین
//               </h1>

//               <p className="mt-6 max-w-130 text-sm leading-8 text-[#666666] sm:text-base">
//                 راین با تمرکز بر پوشاک مردانه ساده، کاربردی و باکیفیت
//                 شکل گرفته است؛ جایی که طراحی مینیمال و انتخاب درست در
//                 کنار هم قرار می‌گیرند.
//               </p>

//               <Link
//                 href="/products"
//                 className="mt-8 inline-flex bg-[#111111] px-7 py-3.5 text-sm font-medium text-white transition hover:bg-[#5C4632]"
//               >
//                 مشاهده محصولات
//               </Link>
//             </div>
//           </div>

//           {/* تصویر برند - بعداً عکس واقعی اینجا قرار می‌گیرد */}
//           <div className="flex min-h-[360px] items-center justify-center bg-[#D8CFC3] lg:min-h-full">
//             <span className="text-5xl font-semibold tracking-[0.25em] text-[#8A6A4A] sm:text-6xl">
//               RAYN
//             </span>
//           </div>
//         </div>
//       </section>

//       {/* Story */}
//       <section className="mx-auto max-w-[1100px] px-5 py-16 text-center sm:px-8 lg:py-24">
//         <p className="text-xs font-medium tracking-[0.25em] text-[#8A6A4A]">
//           OUR STORY
//         </p>

//         <h2 className="mt-4 text-3xl font-semibold text-[#111111] sm:text-4xl">
//           سادگی، چیزی بیشتر از یک انتخاب است
//         </h2>

//         <p className="mx-auto mt-7 max-w-[780px] text-sm leading-8 text-[#666666] sm:text-base">
//           ما در راین تلاش می‌کنیم محصولاتی ارائه دهیم که فقط برای یک
//           فصل یا یک ترند نباشند. هدف ما ایجاد مجموعه‌ای از لباس‌های
//           کاربردی و ساده است که بتوانند بخشی از استایل روزمره شما باشند.
//         </p>
//       </section>

//       {/* Values */}
//       <section className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 lg:px-12 lg:py-20">
//         <div className="mb-10 text-center">
//           <p className="text-xs font-medium tracking-[0.25em] text-[#8A6A4A]">
//             WHY RAYN
//           </p>

//           <h2 className="mt-3 text-3xl font-semibold text-[#111111]">
//             چرا راین؟
//           </h2>
//         </div>

//         <div className="grid gap-5 md:grid-cols-3">
//           <FeatureCard
//             number="01"
//             title="کیفیت"
//             text="تلاش می‌کنیم کیفیت متریال و دوخت در انتخاب محصولات اولویت داشته باشد."
//           />

//           <FeatureCard
//             number="02"
//             title="سادگی"
//             text="طراحی‌های ساده و کاربردی بخش مهمی از هویت راین هستند."
//           />

//           <FeatureCard
//             number="03"
//             title="اعتماد"
//             text="شفافیت در ارائه اطلاعات محصولات و ارتباط با مشتری برای ما مهم است."
//           />
//         </div>
//       </section>

//       {/* Contact */}
//       <section className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
//         <div className="overflow-hidden rounded-[24px] bg-[#111111] text-white">
          
//           <div className="grid lg:grid-cols-2">
//             {/* Contact Info */}
//             <div className="p-8 sm:p-12 lg:p-16">
//               <p className="text-xs font-medium tracking-[0.25em] text-[#C49A6C]">
//                 CONTACT
//               </p>

//               <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
//                 با ما در ارتباط باشید
//               </h2>

//               <p className="mt-5 max-w-[500px] text-sm leading-8 text-[#B9B9B9]">
//                 برای دریافت اطلاعات بیشتر درباره محصولات، خرید حضوری
//                 یا هرگونه سؤال می‌توانید از راه‌های ارتباطی زیر با ما
//                 در تماس باشید.
//               </p>

//               <div className="mt-9 space-y-6">
//                 <ContactItem
//                   title="شماره تماس"
//                   value="۰۹۱۲ ۱۲۳ ۴۵۶۷"
//                   href="tel:09121234567"
//                 />

//                 <ContactItem
//                   title="اینستاگرام"
//                   value="@rayn_men"
//                   href="https://instagram.com/rayn_men"
//                 />

//                 <ContactItem
//                   title="تلگرام"
//                   value="@rayn_men"
//                   href="https://t.me/rayn_men"
//                 />

//                 <ContactItem
//                   title="روبیکا"
//                   value="@rayn_men"
//                   href="https://rubika.ir/rayn_men"
//                 />

//                 <ContactItem
//                   title="ایمیل"
//                   value="info@rayn.com"
//                   href="mailto:info@rayn.com"
//                 />

//                 <div>
//                   <span className="text-xs text-[#8F8F8F]">
//                     آدرس فروشگاه
//                   </span>

//                   <p className="mt-1 text-sm leading-7 text-[#EEEEEE]">
//                     تهران، خیابان ولیعصر، پلاک ۱۲۳
//                   </p>
//                 </div>

//                 <div>
//                   <span className="text-xs text-[#8F8F8F]">
//                     ساعات کاری
//                   </span>

//                   <p className="mt-1 text-sm text-[#EEEEEE]">
//                     شنبه تا پنجشنبه، ۱۰ صبح تا ۹ شب
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* Contact Form */}
//             <div className="bg-[#1A1A1A] p-8 sm:p-12 lg:p-16">
//               <h3 className="text-2xl font-semibold">
//                 برای ما پیام بفرستید
//               </h3>

//               <p className="mt-3 text-sm leading-7 text-[#999999]">
//                 پیام خود را برای ما ارسال کنید تا در سریع‌ترین زمان
//                 با شما تماس بگیریم.
//               </p>

//               <form className="mt-8 space-y-5">
//                 <div>
//                   <label className="mb-2 block text-xs text-[#B9B9B9]">
//                     نام و نام خانوادگی
//                   </label>

//                   <input
//                     type="text"
//                     placeholder="نام شما"
//                     className="w-full border border-[#333333] bg-transparent px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-[#666666] focus:border-[#C49A6C]"
//                   />
//                 </div>

//                 <div>
//                   <label className="mb-2 block text-xs text-[#B9B9B9]">
//                     شماره تماس
//                   </label>

//                   <input
//                     type="tel"
//                     placeholder="۰۹۱۲..."
//                     dir="rtl"
//                     className="w-full border border-[#333333] bg-transparent px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-[#666666] focus:border-[#C49A6C]"
//                   />
//                 </div>

//                 <div>
//                   <label className="mb-2 block text-xs text-[#B9B9B9]">
//                     پیام شما
//                   </label>

//                   <textarea
//                     rows="5"
//                     placeholder="پیام خود را بنویسید..."
//                     className="w-full resize-none border border-[#333333] bg-transparent px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-[#666666] focus:border-[#C49A6C]"
//                   />
//                 </div>

//                 <button
//                   type="submit"
//                   className="w-full bg-[#C49A6C] px-6 py-3.5 text-sm font-medium text-white transition hover:bg-[#A87D53]"
//                 >
//                   ارسال پیام
//                 </button>
//               </form>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Address */}
//       <section className="mx-auto max-w-[1440px] px-5 pb-20 sm:px-8 lg:px-12">
//         <div className="grid overflow-hidden rounded-[24px] bg-white lg:grid-cols-[1fr_1.2fr]">
          
//           <div className="p-8 sm:p-12 lg:p-14">
//             <p className="text-xs font-medium tracking-[0.25em] text-[#8A6A4A]">
//               OUR STORE
//             </p>

//             <h2 className="mt-4 text-3xl font-semibold text-[#111111]">
//               فروشگاه حضوری راین
//             </h2>

//             <p className="mt-5 text-sm leading-8 text-[#666666]">
//               برای مشاهده و خرید حضوری محصولات می‌توانید به فروشگاه
//               راین مراجعه کنید.
//             </p>

//             <div className="mt-8 border-t border-[#ECE8E1] pt-6">
//               <span className="text-xs text-[#999999]">
//                 آدرس
//               </span>

//               <p className="mt-2 text-sm leading-7 text-[#222222]">
//                 تهران، خیابان ولیعصر، پلاک ۱۲۳
//               </p>
//             </div>
//           </div>

//           {/* Map Placeholder */}
//           <div className="flex min-h-[350px] items-center justify-center bg-[#E8E1D7]">
//             <div className="text-center">
//               <p className="text-2xl font-semibold text-[#8A6A4A]">
//                 RAYN STORE
//               </p>

//               <p className="mt-2 text-sm text-[#777777]">
//                 نقشه فروشگاه در این قسمت قرار می‌گیرد
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }

// function FeatureCard({ number, title, text }) {
//   return (
//     <div className="rounded-[20px] border border-[#DED8D0] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(0,0,0,0.06)]">
//       <span className="text-xs tracking-[0.2em] text-[#C49A6C]">
//         {number}
//       </span>

//       <h3 className="mt-5 text-xl font-semibold text-[#111111]">
//         {title}
//       </h3>

//       <p className="mt-4 text-sm leading-7 text-[#6B6B6B]">
//         {text}
//       </p>
//     </div>
//   );
// }

// function ContactItem({ title, value, href }) {
//   return (
//     <div>
//       <span className="text-xs text-[#8F8F8F]">
//         {title}
//       </span>

//       <a
//         href={href}
//         target={href.startsWith("http") ? "_blank" : undefined}
//         rel={href.startsWith("http") ? "noreferrer" : undefined}
//         className="mt-1 block text-sm text-[#EEEEEE] transition hover:text-[#C49A6C]"
//         dir="ltr"
//       >
//         {value}
//       </a>
//     </div>
//   );
// }