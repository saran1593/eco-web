import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "EcoTribers | Premium Sustainable Heritage",
  description:
    "Handcrafted palm leaf products for gifting, weddings, home décor, pooja essentials, and everyday living. Premium sustainable heritage from local artisans.",
  openGraph: {
    title: "EcoTribers | Premium Sustainable Heritage",
    description:
      "Discover beautifully crafted palm leaf products. Sustainable, plastic-free, and handmade by local artisans.",
  },
};

const Icon = ({ name, className = "" }: { name: string; className?: string }) => (
  <span className={`material-symbols-outlined ${className}`}>{name}</span>
);

const products = [
  {
    title: "Palm Leaf Wedding Invitation",
    price: "$12.00",
    desc: "Bespoke handcrafted invite cases.",
    img: "/bouquet-basket.png",
  },
  {
    title: "Wedding Garland Pair",
    price: "$45.00",
    desc: "Eco-friendly alternative for ceremonies.",
    img: "/dustbin.png",
  },
  {
    title: "Palm Rose Bouquet",
    price: "$28.00",
    desc: "Everlasting sustainable florals.",
    img: "/bouquet-basket.png",
  },
  {
    title: "Decorative Door Hanging",
    price: "$32.00",
    desc: "Traditional toran for auspicious entryways.",
    img: "/bouquet-basket.png",
  },
  {
    title: "Shopping Basket",
    price: "$24.00",
    desc: "Durable woven basket for plastic-free living.",
    img: "/dustbin.png",
  },
  {
    title: "Saree Gift Box",
    price: "$18.00",
    desc: "Luxurious eco-packaging for gifting.",
    img: "/dustbin.png",
  },
];

const testimonials = [
  {
    quote:
      "The palm leaf invitation boxes were the highlight of our wedding. Our guests loved that they were sustainable and could be reused. Truly premium quality!",
    author: "— Ananya S., Bangalore",
  },
  {
    quote:
      "Finding plastic-free storage that looks this good is a game changer. The organizers fit perfectly in my modern home décor. Highly recommended for home lovers.",
    author: "— Marcus T., London",
  },
  {
    quote:
      "Ordered 500 gift boxes for our corporate gala. The custom branding was subtle and professional. The EcoTribers team was fantastic to work with!",
    author: "— Sarah L., Event Planner",
  },
];

const instagramShots = [
  "/bouquet-basket.png",
  "/dustbin.png",
  "/bouquet-basket.png",
  "/dustbin.png",
  "/bouquet-basket.png",
  "/dustbin.png",
];

function CategoryCard({
  span,
  title,
  cta,
  desc,
  img,
}: {
  span: string;
  title: string;
  cta: string;
  desc?: string;
  img: string;
}) {
  return (
    <div className={`group relative overflow-hidden rounded-xl ${span}`}>
      <img
        src={img}
        alt={title}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/60 to-transparent p-xl">
        <h3 className="font-display text-2xl font-semibold text-white md:text-[28px]">{title}</h3>
        {desc && <p className="mb-md max-w-md text-white/80">{desc}</p>}
        <a
          href="#"
          className="text-sm font-semibold tracking-wider text-white underline underline-offset-4"
        >
          {cta}
        </a>
      </div>
    </div>
  );
}

export default function Index() {
  return (
    <div className="bg-background text-on-surface">
      {/* TopNav */}
      <nav className="fixed top-0 inset-x-0 z-50 flex items-center justify-between bg-transparent px-6 py-md md:px-12">
        <div className="flex items-center gap-sm">
          <img src="/Logo.png" alt="EcoTribers Logo" className="h-20 w-auto object-contain" />
        </div>
        <div className="hidden items-center gap-lg md:flex">
          <a
            href="#"
            className="border-b-2 border-primary pb-1 text-sm font-bold tracking-wider text-primary"
          >
            Shop
          </a>
          {["About Us", "Sustainability", "Bulk Orders", "Contact"].map((l) => (
            <a
              key={l}
              href="#"
              className="text-sm font-medium tracking-wider text-on-surface transition-colors hover:text-primary-container"
            >
              {l}
            </a>
          ))}
        </div>
        {/* <div className="flex items-center gap-md text-primary">
          <button className="p-sm transition-transform active:scale-95">
            <Icon name="shopping_bag" />
          </button>
          <button className="p-sm transition-transform active:scale-95">
            <Icon name="person" />
          </button>
          <button className="p-sm md:hidden">
            <Icon name="menu" />
          </button>
        </div> */}
      </nav>

      <main>
        {/* Hero */}
        <section className="relative flex min-h-screen items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              className="h-full w-full object-cover"
              alt="Handcrafted palm leaf decor in a sunlit minimalist living room"
              src="/bouquet-basket.png"
            />
            <div className="hero-gradient absolute inset-0" />
          </div>
          <div className="relative z-10 mx-auto w-full max-w-[1280px] px-margin-mobile py-xxl md:px-margin-desktop">
            <div className="max-w-2xl">
              <h1 className="mb-md font-display text-[40px] leading-tight font-bold tracking-tight text-on-surface md:text-[56px] md:leading-[64px]">
                Handcrafted Sustainability Inspired By Tradition
              </h1>
              <p className="mb-xl text-lg leading-relaxed text-on-surface-variant">
                Discover beautifully crafted palm leaf products for gifting, weddings, home décor,
                pooja essentials, and everyday living.
              </p>
              <div className="flex flex-col gap-md sm:flex-row">
                <a
                  href="#"
                  className="rounded-xl bg-primary px-xl py-md text-center text-sm font-semibold tracking-wider text-on-primary transition-all hover:bg-primary-container active:scale-95"
                >
                  Shop Collection
                </a>
                <a
                  href="#"
                  className="rounded-xl border-2 border-primary px-xl py-md text-center text-sm font-semibold tracking-wider text-primary transition-all hover:bg-primary hover:text-on-primary active:scale-95"
                >
                  Explore Craft Story
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Bar */}
        <section className="bg-surface-container-low py-lg">
          <div className="mx-auto max-w-[1280px] px-margin-mobile md:px-margin-desktop">
            <div className="grid grid-cols-2 gap-gutter text-center md:grid-cols-4">
              {[
                ["pan_tool", "100% Handmade"],
                ["eco", "Eco-Friendly"],
                ["recycling", "Plastic-Free"],
                ["groups", "Local Artisans"],
              ].map(([icon, label]) => (
                <div key={label} className="flex flex-col items-center gap-xs">
                  <Icon name={icon} className="text-primary" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Category Showcase */}
        <section className="mx-auto max-w-[1280px] px-margin-mobile py-xxl md:px-margin-desktop">
          <div className="mb-xl flex items-end justify-between">
            <div>
              <h2 className="font-display text-[28px] font-semibold md:text-[40px]">
                Curated Collections
              </h2>
              <p className="mt-xs text-on-surface-variant">
                Thoughtfully designed heritage for modern spaces.
              </p>
            </div>
            <a
              href="#"
              className="hidden border-b border-primary font-semibold text-primary md:block"
            >
              View All Categories
            </a>
          </div>
          <div className="grid grid-cols-1 gap-gutter md:grid-cols-12">
            <CategoryCard
              span="md:col-span-8 aspect-[16/9]"
              title="Wedding Collection"
              cta="Discover Wedding"
              desc="Timeless sustainable accessories for your special day."
              img="/bouquet-basket.png"
            />
            <CategoryCard
              span="md:col-span-4 aspect-[3/4] md:aspect-auto"
              title="Home Décor"
              cta="Explore Décor"
              img="/dustbin.png"
            />
            <CategoryCard
              span="md:col-span-4 aspect-square"
              title="Pooja Essentials"
              cta="Shop Tradition"
              img="/bouquet-basket.png"
            />
            <CategoryCard
              span="md:col-span-4 aspect-square"
              title="Storage & Organizers"
              cta="Get Organized"
              img="/bouquet-basket.png"
            />
            <CategoryCard
              span="md:col-span-4 aspect-square"
              title="Gifts & Accessories"
              cta="Gift Responsibly"
              img="/dustbin.png"
            />
          </div>
        </section>

        {/* Philosophy */}
        <section className="bg-surface-container py-xxl">
          <div className="mx-auto max-w-[1280px] px-margin-mobile text-center md:px-margin-desktop">
            <h2 className="mb-xxl font-display text-[28px] font-semibold md:text-[40px]">
              The EcoTribers Philosophy
            </h2>
            <div className="grid grid-cols-1 gap-xl md:grid-cols-4">
              {[
                [
                  "nature_people",
                  "Sustainable Materials",
                  "Ethically sourced palm leaves that are 100% biodegradable and organic.",
                ],
                [
                  "brush",
                  "Artisan Crafted",
                  "Every piece is hand-woven by local artisans using age-old techniques.",
                ],
                [
                  "auto_awesome",
                  "Reusable & Durable",
                  "Designed for longevity, bridging the gap between beauty and utility.",
                ],
                [
                  "temple_hindu",
                  "Cultural Heritage",
                  "Preserving traditional crafts for the modern conscientious lifestyle.",
                ],
              ].map(([icon, title, desc]) => (
                <div key={title} className="flex flex-col items-center">
                  <div className="mb-md flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                    <Icon name={icon} className="!text-4xl text-primary" />
                  </div>
                  <h4 className="mb-xs font-display text-2xl font-semibold">{title}</h4>
                  <p className="text-on-surface-variant">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="mx-auto max-w-[1280px] px-margin-mobile py-xxl md:px-margin-desktop">
          <h2 className="mb-xl text-center font-display text-[28px] font-semibold md:text-[40px]">
            Signature Creations
          </h2>
          <div className="grid grid-cols-1 gap-gutter md:grid-cols-3">
            {products.map((p) => (
              <div
                key={p.title}
                className="group overflow-hidden rounded-xl bg-surface-container-lowest shadow-sm transition-shadow hover:shadow-lg"
              >
                <div className="aspect-square overflow-hidden bg-surface-variant">
                  <img
                    src={p.img}
                    alt={p.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-md">
                  <div className="mb-xs flex items-start justify-between">
                    <h3 className="font-body text-base font-semibold">{p.title}</h3>
                    <span className="text-sm font-semibold text-primary">{p.price}</span>
                  </div>
                  <p className="mb-md text-xs text-on-surface-variant">{p.desc}</p>
                  <button className="w-full rounded-lg border border-primary py-sm text-sm font-semibold tracking-wider text-primary transition-colors hover:bg-primary hover:text-on-primary">
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-xl text-center">
            <a
              href="#"
              className="inline-flex items-center gap-sm font-bold text-primary hover:underline"
            >
              View Entire Heritage Catalog
              <Icon name="trending_flat" />
            </a>
          </div>
        </section>

        {/* Impact */}
        <section className="relative overflow-hidden bg-primary py-xxl text-on-primary">
          <div className="pointer-events-none absolute right-0 top-0 -translate-y-1/4 translate-x-1/4 opacity-10">
            <Icon name="eco" className="!text-[400px]" />
          </div>
          <div className="relative z-10 mx-auto max-w-[1280px] px-margin-mobile md:px-margin-desktop">
            <h2 className="mb-xl text-center font-display text-[28px] font-semibold md:text-[40px]">
              Impact Beyond Products
            </h2>
            <div className="grid grid-cols-2 gap-gutter text-center md:grid-cols-4">
              {[
                ["5k+", "Reduces Plastic Waste"],
                ["200+", "Supports Local Artisans"],
                ["100%", "Promotes Sustainable Living"],
                ["Ancient", "Preserves Craftsmanship"],
              ].map(([num, label]) => (
                <div key={label}>
                  <div className="mb-xs font-display text-4xl font-bold md:text-[56px]">{num}</div>
                  <p className="text-xs uppercase tracking-widest text-on-primary-container">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="mx-auto max-w-[1280px] px-margin-mobile py-xxl md:px-margin-desktop">
          <div className="grid grid-cols-1 items-center gap-xxl md:grid-cols-2">
            <div className="aspect-[4/5] overflow-hidden rounded-xl md:aspect-auto md:h-full">
              <img
                className="h-full w-full object-cover"
                alt="Artisan hands weaving a palm leaf basket"
                src="/dustbin.png"
              />
            </div>
            <div>
              <span className="mb-md block text-sm font-semibold uppercase tracking-widest text-primary">
                Our Story
              </span>
              <h2 className="mb-lg font-display text-[28px] font-semibold md:text-[40px]">
                From Palm Leaves to Purpose
              </h2>
              <p className="mb-md text-lg leading-relaxed text-on-surface-variant">
                EcoTribers was born from a desire to bridge the gap between traditional rural
                craftsmanship and the modern demand for sustainability. We empower artisan
                communities to transform naturally shed palm leaves into high-end lifestyle
                products.
              </p>
              <p className="mb-xl text-lg leading-relaxed text-on-surface-variant">
                Every weave tells a story of heritage, every product supports a family, and every
                purchase chooses the planet over plastic. Join us in our journey to make sustainable
                living a premium heritage.
              </p>
              <a
                href="#"
                className="inline-block rounded-xl bg-primary px-xl py-md text-sm font-semibold tracking-wider text-on-primary transition-all hover:bg-primary-container"
              >
                Meet Our Artisans
              </a>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="bg-surface-container-low py-xxl">
          <div className="mx-auto max-w-[1280px] px-margin-mobile md:px-margin-desktop">
            <h2 className="mb-xl text-center font-display text-[28px] font-semibold md:text-[40px]">
              Echoes of Our Tribe
            </h2>
            <div className="grid grid-cols-1 gap-gutter md:grid-cols-3">
              {testimonials.map((t) => (
                <div
                  key={t.author}
                  className="rounded-xl border border-outline-variant/30 bg-surface-container-lowest p-xl shadow-sm"
                >
                  <div className="mb-md flex text-primary">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Icon key={i} name="star" />
                    ))}
                  </div>
                  <p className="mb-xl italic text-on-surface-variant">{t.quote}</p>
                  <div className="text-sm font-semibold">{t.author}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bulk Orders */}
        <section className="mx-auto max-w-[1000px] px-margin-mobile py-xxl">
          <div className="flex flex-col items-center gap-xl rounded-xl bg-tertiary-fixed p-xl text-on-tertiary-fixed md:flex-row md:p-xxl">
            <div className="flex-1">
              <h2 className="mb-md font-display text-[28px] font-semibold md:text-[40px]">
                Need 100+ Pieces?
              </h2>
              <p className="mb-xl text-lg opacity-90">
                Custom branding and wholesale pricing available for weddings, corporate gifting, and
                large events. Our artisans are ready for your grand vision.
              </p>
              <a
                href="#"
                className="inline-block rounded-xl bg-tertiary px-xl py-md text-sm font-semibold tracking-wider text-on-tertiary transition-all hover:opacity-90"
              >
                Request Bulk Pricing
              </a>
            </div>
            <div className="flex aspect-square w-full items-center justify-center rounded-xl bg-white/20 md:w-1/3">
              <Icon name="inventory" className="!text-8xl" />
            </div>
          </div>
        </section>

        {/* Instagram */}
        <section className="py-xxl">
          <div className="mx-auto mb-lg flex max-w-[1280px] items-center justify-between px-margin-mobile md:px-margin-desktop">
            <h2 className="font-display text-2xl font-semibold md:text-[28px]">@EcoTribers_Home</h2>
            <a href="#" className="font-semibold text-primary">
              Follow Our Journey
            </a>
          </div>
          <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-sm px-sm md:grid-cols-6 md:px-0">
            {instagramShots.map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`Instagram ${i + 1}`}
                className="aspect-square w-full object-cover"
              />
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-outline-variant bg-surface-container-lowest">
        <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 gap-gutter px-margin-mobile py-xl md:grid-cols-4 md:px-margin-desktop">
          <div>
            <div className="mb-md font-display text-[28px] font-semibold text-primary">
              EcoTribers
            </div>
            <p className="mb-lg text-on-surface-variant">
              Authentic palm leaf craft for the modern conscious home.
            </p>
            <div className="flex gap-md">
              {["facebook", "photo_camera", "chat"].map((i) => (
                <a
                  key={i}
                  href="#"
                  className="text-primary transition-transform duration-200 hover:scale-110"
                >
                  <Icon name={i} />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="mb-lg text-sm font-semibold uppercase tracking-wider">Shop</h4>
            <ul className="flex flex-col gap-sm">
              {["Shop All", "Weddings", "Home Decor", "Organizers"].map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    className="text-on-surface-variant transition-colors hover:text-primary hover:underline"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-lg text-sm font-semibold uppercase tracking-wider">Company</h4>
            <ul className="flex flex-col gap-sm">
              {["Our Story", "Sustainability Report", "Bulk Inquiry", "Contact Us"].map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    className="text-on-surface-variant transition-colors hover:text-primary hover:underline"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-lg text-sm font-semibold uppercase tracking-wider">Stay Connected</h4>
            <p className="mb-md text-xs text-on-surface-variant">
              Join our tribe for exclusive access to heritage drops.
            </p>
            <div className="flex gap-xs">
              <input
                type="email"
                placeholder="Email Address"
                className="w-full rounded-lg border border-outline-variant bg-surface-container-low px-sm py-xs focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <button className="rounded-lg bg-primary px-md py-xs text-on-primary transition-all active:scale-95">
                Join
              </button>
            </div>
            <div className="mt-lg flex items-center gap-sm">
              <Icon name="call" className="text-primary" />
              <span className="text-sm">+91 98765 43210 (WhatsApp)</span>
            </div>
          </div>
        </div>
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-md border-t border-outline-variant px-margin-mobile py-lg md:flex-row md:px-margin-desktop">
          <p className="text-xs text-on-surface-variant">
            © 2024 EcoTribers. Premium Sustainable Heritage.
          </p>
          <div className="flex gap-lg">
            <a href="#" className="text-xs text-on-surface-variant hover:underline">
              Terms of Service
            </a>
            <a href="#" className="text-xs text-on-surface-variant hover:underline">
              Privacy Policy
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
