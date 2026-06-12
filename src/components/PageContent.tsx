"use client";

import { useEffect, useState } from "react";
import EnquiryModal, { type Product } from "./EnquiryModal";

/* ─── Data ───────────────────────────────────────────────────────────────── */
const products: (Product & {
  description: string;
  image: string;
  badge?: string;
  size?: string;
  sizes?: string[];
})[] = [
  {
    id: 1,
    category: "Invitation Card",
    name: "Nature-Inspired Invitation Card",
    description:
      "Crafted from authentic palm leaves with timeless tradition. A unique blend of nature, culture, and elegance.",
    badge: "New Product",
    image: "/bouquet-basket.png",
  },
  {
    id: 2,
    category: "Garland",
    name: "Garland Pair",
    description:
      "Lightweight and easy to hold, making it ideal for ceremonies and photos.",
    image: "/dustbin.png",
  },
  {
    id: 3,
    category: "Wedding Bouquet",
    name: "Wedding Bouquet Pair",
    description:
      "Designed to complement traditional ceremonies, it enhances every moment with charm and grace.",
    image: "/bouquet-basket.png",
  },
  {
    id: 4,
    category: "Decorations",
    name: "Ring Parrot",
    description:
      "Colorful handcrafted palm leaf parrot hanging designed with elegant rings.",
    image: "/dustbin.png",
  },
  {
    id: 5,
    category: "Decorations",
    name: "Door Hanging Pair",
    description:
      "Traditional palm leaf door hanging decor with floral patterns and natural textures.",
    size: "4 Feet",
    image: "/bouquet-basket.png",
  },
  {
    id: 6,
    category: "Handmade Art",
    name: "Lotus with Flower Base",
    description:
      "Elegance inspired by lotus beauty with a premium festive feel.",
    image: "/dustbin.png",
  },
  {
    id: 7,
    category: "Handmade Art",
    name: "Parrot Strings on Ring",
    description:
      "Colorful parrots full of positivity and traditional creativity.",
    image: "/bouquet-basket.png",
  },
  {
    id: 8,
    category: "Handmade Art",
    name: "Parrot Car Decor",
    description:
      "A handmade touch that turns every ride into a beautiful vibe.",
    image: "/dustbin.png",
  },
  {
    id: 9,
    category: "Storage Boxes",
    name: "Round Box",
    description: "Compact palm leaf box with a modern touch.",
    sizes: ["5Bx3H", "6Bx3H"],
    image: "/bouquet-basket.png",
  },
  {
    id: 10,
    category: "Storage Boxes",
    name: "Vegetable Basket",
    description: "Handwoven palm leaf round vegetables storage box.",
    sizes: ["10Dx4H", "11Dx4H"],
    image: "/dustbin.png",
  },
  {
    id: 11,
    category: "Pooja",
    name: "Return Gift Tray",
    description:
      "Traditional pooja essentials with purity, positivity and devotion.",
    sizes: ["15Lx13Wx4H", "16Lx14Wx4H"],
    image: "/bouquet-basket.png",
  },
  {
    id: 12,
    category: "Accessories",
    name: "Star Keychain",
    description: "Beautiful handcrafted keychains with vibrant patterns.",
    image: "/dustbin.png",
  },
  {
    id: 13,
    category: "Basket",
    name: "Shopping Basket",
    sizes: ["8Lx6Wx6H", "9Lx7Wx8H", "10Lx8Wx10H"],
    description: "Lightweight yet strong and suitable for everyday use.",
    image: "/bouquet-basket.png",
  },
  {
    id: 14,
    category: "Box",
    name: "Oval Box",
    size: "7Lx5Bx3H",
    description: "Elegant handcrafted storage solution.",
    image: "/dustbin.png",
  },
  {
    id: 15,
    category: "Gift Bag",
    name: "Return Gift Bag",
    sizes: ["7Lx3Wx6H", "7Lx4Wx9H"],
    description: "Perfect for festive gifting and traditional rituals.",
    image: "/bouquet-basket.png",
  },
  {
    id: 16,
    category: "Organizer",
    name: "Pouch",
    sizes: ["4Lx4H", "5Lx5H", "7Lx4H"],
    description: "Ideal for travel and personal care items.",
    image: "/dustbin.png",
  },
  {
    id: 17,
    category: "Organizer",
    name: "Pencil Pouch",
    size: "2.5Bx8H",
    description: "Colorful handwoven pouch for stationery.",
    image: "/bouquet-basket.png",
  },
  {
    id: 18,
    category: "Palm Fan",
    name: "Hand Held Fan",
    description: "Traditional handwoven palm fan made from natural materials.",
    image: "/dustbin.png",
  },
  {
    id: 19,
    category: "Pooja Basket",
    name: "Pooja Basket",
    size: "9Bx3H",
    description: "Perfect for pooja offerings and festive decorations.",
    image: "/bouquet-basket.png",
  },
  {
    id: 20,
    category: "Saree Box",
    name: "Saree Box",
    size: "12Lx6Bx4H",
    description: "Handcrafted storage box for sarees and sacred items.",
    image: "/dustbin.png",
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

/* ─── Icon helper ────────────────────────────────────────────────────────── */
const Icon = ({
  name,
  className = "",
}: {
  name: string;
  className?: string;
}) => <span className={`material-symbols-outlined ${className}`}>{name}</span>;

/* ─── CategoryCard ───────────────────────────────────────────────────────── */
function CategoryCard({
  span,
  title,
  cta,
  desc,
  img,
  onEnquire,
}: {
  span: string;
  title: string;
  cta: string;
  desc?: string;
  img: string;
  onEnquire: () => void;
}) {
  return (
    <div className={`group relative overflow-hidden rounded-xl ${span}`}>
      <img
        src={img}
        alt={title}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/60 to-transparent p-xl">
        <h3 className="font-display text-2xl font-semibold text-white md:text-[28px]">
          {title}
        </h3>
        {desc && <p className="mb-md max-w-md text-white/80">{desc}</p>}
        <button
          onClick={onEnquire}
          className="w-fit text-sm font-semibold tracking-wider text-white underline underline-offset-4 transition-opacity hover:opacity-80"
        >
          {cta}
        </button>
      </div>
    </div>
  );
}

/* ─── Nav config ────────────────────────────────────────────────────────── */
const NAV_ITEMS = [
  { label: "Collections", sectionId: "collections" },
  { label: "Products", sectionId: "products" },
  { label: "About Us", sectionId: "our-story" },
  { label: "Bulk Orders", sectionId: "bulk-orders" },
  { label: "Contact", sectionId: "contact" },
] as const;

export default function PageContent() {
  const [modalOpen, setModalOpen] = useState(false);
  const [preselectedId, setPreselectedId] = useState<number | null>(null);
  const [activeSection, setActiveSection] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const openModal = (productId?: number) => {
    setPreselectedId(productId ?? null);
    setModalOpen(true);
    setMenuOpen(false);
  };

  const scrollTo = (sectionId: string) => {
    setMenuOpen(false);
    if (sectionId === "contact") {
      openModal();
      return;
    }
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-45% 0px -45% 0px",
      threshold: 0,
    };

    const observers: IntersectionObserver[] = [];

    NAV_ITEMS.forEach(({ sectionId }) => {
      if (sectionId === "contact") return;
      const element = document.getElementById(sectionId);
      if (element) {
        const observer = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(sectionId);
            }
          });
        }, observerOptions);
        observer.observe(element);
        observers.push(observer);
      }
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <div className="bg-background text-on-surface">
      {/* TopNav */}
      <nav
        className="fixed top-0 inset-x-0 z-50 flex flex-col pl-2 pr-6 py-0.5 md:pl-0 md:px-12 transition-colors duration-300"
        style={{
          backgroundColor:
            activeSection || menuOpen
              ? "rgba(253, 249, 239, 0.95)"
              : "transparent",
          backdropFilter: activeSection || menuOpen ? "blur(10px)" : "none",
          borderBottom:
            activeSection || menuOpen
              ? "1px solid var(--md-sys-color-outline-variant, rgba(0,0,0,0.1))"
              : "none",
        }}
      >
        <div className="flex w-full items-center justify-between">
          <div className="flex items-center gap-sm">
            <img
              src="/Logo.png"
              alt="EcoTribers Logo"
              className="h-20 w-auto object-contain cursor-pointer transition-transform duration-200 hover:scale-105"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            />
          </div>

          {/* Hamburger Icon */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-on-surface hover:bg-surface-variant/20 md:hidden"
            aria-label="Toggle menu"
          >
            <Icon name={menuOpen ? "close" : "menu"} className="text-2xl" />
          </button>

          {/* Desktop Nav */}
          <div className="hidden items-center gap-lg md:flex">
            {NAV_ITEMS.map(({ label, sectionId }) => {
              const isActive = activeSection === sectionId;
              return (
                <button
                  key={sectionId}
                  onClick={() => scrollTo(sectionId)}
                  className={`text-sm font-medium tracking-wider transition-colors ${
                    isActive
                      ? "border-b-2 border-primary pb-1 font-bold text-primary"
                      : "text-on-surface hover:text-primary"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile Dropdown Nav */}
        {menuOpen && (
          <div className="flex flex-col gap-md py-md border-t border-outline-variant md:hidden">
            {NAV_ITEMS.map(({ label, sectionId }) => {
              const isActive = activeSection === sectionId;
              return (
                <button
                  key={sectionId}
                  onClick={() => scrollTo(sectionId)}
                  className={`py-xs text-left text-sm font-medium tracking-wider transition-colors px-sm rounded-lg hover:bg-surface-variant/20 ${
                    isActive
                      ? "text-primary font-bold bg-primary/10"
                      : "text-on-surface"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        )}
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
                Discover beautifully crafted palm leaf products for gifting,
                weddings, home décor, pooja essentials, and everyday living.
              </p>
              <div className="flex flex-col gap-md sm:flex-row">
                <button
                  id="hero-shop-collection"
                  onClick={() => openModal()}
                  className="rounded-xl bg-primary px-xl py-md text-center text-sm font-semibold tracking-wider text-on-primary transition-all hover:bg-primary-container active:scale-95"
                >
                  Shop Collection
                </button>
                <button
                  id="hero-explore-craft"
                  onClick={() => openModal()}
                  className="rounded-xl border-2 border-primary px-xl py-md text-center text-sm font-semibold tracking-wider text-primary transition-all hover:bg-primary hover:text-on-primary active:scale-95"
                >
                  Explore Craft Story
                </button>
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
        <section
          id="collections"
          className="mx-auto max-w-[1280px] px-margin-mobile py-xxl md:px-margin-desktop"
        >
          <div className="mb-xl flex items-end justify-between">
            <div>
              <h2 className="font-display text-[28px] font-semibold md:text-[40px]">
                Curated Collections
              </h2>
              <p className="mt-xs text-on-surface-variant">
                Thoughtfully designed heritage for modern spaces.
              </p>
            </div>
            <button
              id="view-all-categories"
              onClick={() => openModal()}
              className="hidden border-b border-primary font-semibold text-primary md:block"
            >
              View All Categories
            </button>
          </div>
          <div className="grid grid-cols-1 gap-gutter md:grid-cols-12">
            <CategoryCard
              span="md:col-span-8 aspect-[16/9]"
              title="Wedding Collection"
              cta="Discover Wedding"
              desc="Timeless sustainable accessories for your special day."
              img="/bouquet-basket.png"
              onEnquire={() => openModal()}
            />
            <CategoryCard
              span="md:col-span-4 aspect-[3/4] md:aspect-auto"
              title="Home Décor"
              cta="Explore Décor"
              img="/dustbin.png"
              onEnquire={() => openModal()}
            />
            <CategoryCard
              span="md:col-span-4 aspect-square"
              title="Pooja Essentials"
              cta="Shop Tradition"
              img="/bouquet-basket.png"
              onEnquire={() => openModal()}
            />
            <CategoryCard
              span="md:col-span-4 aspect-square"
              title="Storage & Organizers"
              cta="Get Organized"
              img="/bouquet-basket.png"
              onEnquire={() => openModal()}
            />
            <CategoryCard
              span="md:col-span-4 aspect-square"
              title="Gifts & Accessories"
              cta="Gift Responsibly"
              img="/dustbin.png"
              onEnquire={() => openModal()}
            />
          </div>
        </section>

        {/* Philosophy */}
        <section id="philosophy" className="bg-surface-container py-xxl">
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
                  <h4 className="mb-xs font-display text-2xl font-semibold">
                    {title}
                  </h4>
                  <p className="text-on-surface-variant">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section
          id="products"
          className="mx-auto max-w-[1280px] px-margin-mobile py-xxl md:px-margin-desktop"
        >
          <h2 className="mb-xl text-center font-display text-[28px] font-semibold md:text-[40px]">
            Signature Creations
          </h2>
          <div className="grid grid-cols-2 gap-gutter md:grid-cols-3 lg:grid-cols-4">
            {products.map((p) => (
              <div
                key={p.id}
                className="group flex flex-col overflow-hidden rounded-xl bg-surface-container-lowest shadow-sm transition-shadow hover:shadow-lg"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-surface-variant">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {p.badge && (
                    <span className="absolute left-sm top-sm rounded-full bg-primary px-sm py-xs text-[10px] font-bold uppercase tracking-wider text-on-primary">
                      {p.badge}
                    </span>
                  )}
                  <span className="absolute right-sm top-sm rounded-full bg-black/50 px-sm py-xs text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                    {p.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-md">
                  <div className="mb-xs flex items-start justify-between gap-1">
                    <h3 className="font-body text-base font-semibold leading-snug">
                      {p.name}
                    </h3>
                    {p.size && (
                      <span className="shrink-0 rounded border border-outline-variant px-xs py-[2px] text-[10px] text-on-surface-variant">
                        {p.size}
                      </span>
                    )}
                  </div>
                  <p className="mb-sm text-xs text-on-surface-variant line-clamp-2">
                    {p.description}
                  </p>
                  {p.sizes && (
                    <div className="mb-sm flex flex-wrap gap-xs">
                      {p.sizes.map((s) => (
                        <span
                          key={s}
                          className="rounded border border-outline-variant px-xs py-[2px] text-[10px] text-on-surface-variant"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  )}
                  <button
                    id={`enquire-btn-${p.id}`}
                    onClick={() => openModal(p.id)}
                    className="mt-auto w-full rounded-lg border border-primary py-sm text-sm font-semibold tracking-wider text-primary transition-colors hover:bg-primary hover:text-on-primary"
                  >
                    Enquire Now
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-xl text-center">
            <button
              id="view-catalog"
              onClick={() => openModal()}
              className="inline-flex items-center gap-sm font-bold text-primary hover:underline"
            >
              View Entire Heritage Catalog
              <Icon name="trending_flat" />
            </button>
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
                  <div className="mb-xs font-display text-4xl font-bold md:text-[56px]">
                    {num}
                  </div>
                  <p className="text-xs uppercase tracking-widest text-on-primary-container">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section
          id="our-story"
          className="mx-auto max-w-[1280px] px-margin-mobile py-xxl md:px-margin-desktop"
        >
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
                EcoTribers was born from a desire to bridge the gap between
                traditional rural craftsmanship and the modern demand for
                sustainability. We empower artisan communities to transform
                naturally shed palm leaves into high-end lifestyle products.
              </p>
              <p className="mb-xl text-lg leading-relaxed text-on-surface-variant">
                Every weave tells a story of heritage, every product supports a
                family, and every purchase chooses the planet over plastic. Join
                us in our journey to make sustainable living a premium heritage.
              </p>
              <button
                id="meet-artisans"
                onClick={() => openModal()}
                className="inline-block rounded-xl bg-primary px-xl py-md text-sm font-semibold tracking-wider text-on-primary transition-all hover:bg-primary-container active:scale-95"
              >
                Meet Our Artisans
              </button>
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
                  <p className="mb-xl italic text-on-surface-variant">
                    {t.quote}
                  </p>
                  <div className="text-sm font-semibold">{t.author}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bulk Orders */}
        <section
          id="bulk-orders"
          className="mx-auto max-w-[1000px] px-margin-mobile py-xxl"
        >
          <div className="flex flex-col items-center gap-xl rounded-xl bg-tertiary-fixed p-xl text-on-tertiary-fixed md:flex-row md:p-xxl">
            <div className="flex-1">
              <h2 className="mb-md font-display text-[28px] font-semibold md:text-[40px]">
                Need 100+ Pieces?
              </h2>
              <p className="mb-xl text-lg opacity-90">
                Custom branding and wholesale pricing available for weddings,
                corporate gifting, and large events. Our artisans are ready for
                your grand vision.
              </p>
              <button
                id="request-bulk-pricing"
                onClick={() => openModal()}
                className="inline-block rounded-xl bg-tertiary px-xl py-md text-sm font-semibold tracking-wider text-on-tertiary transition-all hover:opacity-90 active:scale-95"
              >
                Request Bulk Pricing
              </button>
            </div>
            <div className="flex aspect-square w-full items-center justify-center rounded-xl bg-white/20 md:w-1/3">
              <Icon name="inventory" className="!text-8xl" />
            </div>
          </div>
        </section>

        {/* Instagram */}
        <section className="py-xxl">
          <div className="mx-auto mb-lg flex max-w-[1280px] items-center justify-between px-margin-mobile md:px-margin-desktop">
            <h2 className="font-display text-2xl font-semibold md:text-[28px]">
              @EcoTribers_Home
            </h2>
            <a
              id="follow-journey"
              href="https://www.instagram.com/ecotribers/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary hover:underline cursor-pointer"
            >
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
        <div className="grid w-full grid-cols-1 gap-gutter px-6 py-xl md:grid-cols-4 md:px-12">
          <div>
            <div className="mb-md">
              <img
                src="/Logo.png"
                alt="EcoTribers Logo"
                className="h-18 w-auto object-contain cursor-pointer transition-transform duration-200 hover:scale-105"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              />
            </div>
            <p className="mb-lg text-on-surface-variant text-sm">
              Authentic palm leaf craft for the modern conscious home.
            </p>
            <div className="flex gap-md">
              <a
                href="https://www.instagram.com/ecotribers/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary transition-transform duration-200 hover:scale-110"
              >
                <span className="material-symbols-outlined">photo_camera</span>
              </a>
              <button
                onClick={() => openModal()}
                className="text-primary transition-transform duration-200 hover:scale-110"
              >
                <span className="material-symbols-outlined">chat</span>
              </button>
            </div>
          </div>

          <div>
            <h4 className="mb-lg text-sm font-semibold uppercase tracking-wider">
              Shop
            </h4>
            <ul className="flex flex-col gap-sm text-sm">
              {["Shop All", "Weddings", "Home Decor", "Organizers"].map((l) => (
                <li key={l}>
                  <button
                    onClick={() => openModal()}
                    className="text-on-surface-variant transition-colors hover:text-primary cursor-pointer text-left"
                  >
                    {l}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-lg text-sm font-semibold uppercase tracking-wider">
              Explore
            </h4>
            <ul className="flex flex-col gap-sm text-sm">
              {NAV_ITEMS.map(({ label, sectionId }) => (
                <li key={sectionId}>
                  <button
                    onClick={() => scrollTo(sectionId)}
                    className="text-on-surface-variant transition-colors hover:text-primary cursor-pointer text-left"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-lg text-sm font-semibold uppercase tracking-wider">
              Get in Touch
            </h4>
            <ul className="flex flex-col gap-sm text-sm text-on-surface-variant">
              <li className="flex items-center gap-sm">
                <img
                  src="/mail.png"
                  alt="Email"
                  className="w-5 h-5 object-contain shrink-0"
                />
                <a
                  href="mailto:ecotriberss@gmail.com"
                  className="hover:text-primary transition-colors duration-200 cursor-pointer break-all"
                >
                  ecotriberss@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-sm">
                <img
                  src="/whatsapp.png"
                  alt="WhatsApp"
                  className="w-5 h-5 object-contain shrink-0"
                />
                <a
                  href="https://wa.me/919345791262"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors duration-200 cursor-pointer"
                >
                  +91 93457 91262
                </a>
              </li>
              <li className="flex items-center gap-sm">
                <img
                  src="/insta-logo.png"
                  alt="Instagram"
                  className="w-5 h-5 object-contain shrink-0"
                />
                <a
                  href="https://www.instagram.com/ecotribers/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors duration-200 cursor-pointer break-all"
                >
                  Ecotribers
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex w-full flex-col items-center justify-between gap-md border-t border-outline-variant px-6 py-lg md:flex-row md:px-12">
          <p className="text-xs text-on-surface-variant">
            &copy; {new Date().getFullYear()} EcoTribers. Premium Sustainable
            Heritage.
          </p>
          <div className="flex text-xs text-on-surface-variant">
            @ Powered by&nbsp;
            <a
              href="https://agiletribers.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline transition-colors duration-200 cursor-pointer"
            >
              Agiletribers
            </a>
          </div>
        </div>
      </footer>

      {/* Global Enquiry Modal */}
      <EnquiryModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        products={products}
        preselectedProductId={preselectedId}
      />
    </div>
  );
}
