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
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDzdoSDNj_WsQjpK0zsgNISxXnLfCn0oXXdaMTLypV6_d0T2SdquD1NqO0_FeTv7ytESV5IVXhfHarVZqSDCons41diyHt42oZufY0qOf384A7vMz9dl9oqQs-vW7n8doUvujdmX0_t50H1317tgS4utpxGSGRMx94AZ5hSVrbO_AbwmVK19R4Ft_-x_HEuSR2XIp-bSo90C9T54gMilU5BMy1EV_HHWodjBUZwBcXhty2-oFDKzMGcT744E8Z99v8G6AdLK0aSCMQ",
  },
  {
    title: "Wedding Garland Pair",
    price: "$45.00",
    desc: "Eco-friendly alternative for ceremonies.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA7FHOpDXq3C8zsrT9mVpWuKYoNlP_J4sYWK3YmLWSp92ngkthj9aJWvhcL0rMLetJUGdEqZvBiogOp0ZYDMkgSztseiycLH5BIRiD9DOILwTmMHx5BvscqaPNfPOpypR9D_2HWbhHLzSQ7T6m1OQdeCezhiZxAKZzvWU4iadiF-_qB_eghVApeFad7gz2Jb9Nvv0z2V8Hb1l7J1SysYYFOo245ONFDQeZF9GwxuleRbRCjrXPYWyuDYKkRxponanISltekYwhuDkY",
  },
  {
    title: "Palm Rose Bouquet",
    price: "$28.00",
    desc: "Everlasting sustainable florals.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDtfXNrXfU_Q5CiQ3rAT6NNhViMaylFr7a_rwKibQCXdtMXHG6aczSjCoapkXpY2R0mjD8b_plRFjFU_jILOmb-e09ZHkAWBV7hxbbqY9fWd61pK6oCylsAWDrp0GVN-j5fuKHrz1g8a0KXFp-QRQfBG9OMtvmRvk72jb_63nQyybf5n7h6xLGDkNUDQlruaT6nwCzgKt11UkPHrmLDcq8wGWvTBmIqaLy4OwV8jHo3E9Zxg2joSMu58M2_GHv7nVMR6CdHKwvipgU",
  },
  {
    title: "Decorative Door Hanging",
    price: "$32.00",
    desc: "Traditional toran for auspicious entryways.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDMWiNYUzlcbuO9SrGH8dTWC5hvyurQ7h1X6w4OZObQUjoscADhRsKtgsPWPMt-jnVhhEvRXEQy06ouBNx246ZwJJOCdNhyv75OpsVqnlb7DlsS8i2lZ0I9VcI15CradV8vDmrC98e_1zTu291MEsmnk1TYheVif1B2K4mTb3XiImDKHaP1RB7ssGQxUwHOnFRx17KyzIjyrSqRBXoQ8H4m7dkNI-ceZajoLkrWPXjWtQOJGaa6Egewamp_bQHSPqq8Ej4HxuSaYr8",
  },
  {
    title: "Shopping Basket",
    price: "$24.00",
    desc: "Durable woven basket for plastic-free living.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC3BfL3ySgI4V7YqLLd3NCCQm0Clz3_SOf35tnaFJpZ50aDiRujg19c4tcS4U3cHV7ll8viVrTCChMe6VxeMrsOTfeafV2v9cCL6cQ6JFXEqYuLBf7pp7sh4MwqT4FtvHJKZFxYe5RgRnkYC1WTaPXiKJLctS7H31tPYfCobmKu0CGImpZvtg4pj3ggEJ8GoQpq5F7du0Wp4mr1uaXrtRj0M3az9GQOX2fwhKXYc3Ay-TOr_aRvGi4u_uaJBGuCkz-4Xoun3V9H92M",
  },
  {
    title: "Saree Gift Box",
    price: "$18.00",
    desc: "Luxurious eco-packaging for gifting.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuArAoUpSqjlUJ6haFziKSSaulHxvuat1vLNa382UrwHPgTWv-i9MRsl-1iZ1f6y8r2ajCRJecp7kIklu6DcR2OX_gpGEBCTIfogPHahQ0sCUdKFvkKXscxzqgtEx6YB6r3AaaQcDva5cHr5Ng6Jx-ed4KTJK5Df5YmK9WdYE2OQHDYPPEtRr5EL6zDTwJvQoGf-8RxAVJs8Iw5FCZ_gYgap8SlXOnvAKj6bTbpvOGPclhrDr5njp9LRAF-3yYjVpIoeSIqlc-ycI2o",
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
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAEaeopUkqhSBKqLR73pwtM4YqW0uxD3Y3cAGv9Wdqw1usxeltljb1e_SrdRnG11p5EuLyRR-KPWv65kdliUAqJrwhAnFpmilAuNWJjb3I9-zazX50yYvpCED3jS3wgcQiRsu_7VGU3VJyGmPx8uOpLo_BHyjwsTvKfug9BUewZ02RBgyqQ924c2yhFhqzx_C1oDmNlGlsUu3FfMwCCBnbKQRdjT6PiWAQ42xp3jUzGgkHggpeXiuw8aHOIi8Kbd0-a799kfg-dyhU",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuC_sVo2BOjJeV5yHnLCHoEmrfiFG5Q_smOc5_or-ExzJ5yTSmtdGHgbp1mpiULor3lCpJtNPvTmQQip3D4VFfHoPCqmH7TdgWOqaVgBUw4TVIG37gITxPAysC83_135-6vlEf9bP2MSFBAUkJdrE9qFi5SdsAzRvFsnMF8s_MmeELpHi87_D8q7m5uPNu_jDCH8nk-C-gzP4hdzuaO8ZMFi91LQb1UgfSTiKR4zsQO7rgpDvPZXu90k1059CWEfR7dgfassBqLEUJo",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBH4kN8bo9-bdfi5UYfyLYD_pEcWg6J6uU7sbgM2a3nS_EWYtJoYDBVEQkrzZ7VmbwtvZ5CW_vv7BiAydAIxiGSoCBu4081gwVgJtnN4MbMeuBcy4K9N43gcp3yHxP4eSvvNQvLUJvm-fYVNOnDE0CbZuJNgvPXoje-ds18lpYG2Rxz9Wt4N8oxS6WSz5UIyT7pxag1eJzAU7fh4Dn1B-W7qIxx_CNSiDQQreq4ry3x5rhV-GXeX5jlAqGNeCxCv30187IVaDqD8GI",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAGUJ21AQVZnyuQ6N1sONvYHLl8r1CfsHapXF7Xdkhf9DA_GB5OlqAHRGS0_0wUIeUAN4LwO7Dzuzxto8TFy7XctYOGRAPcJ8caZn3VjpGl5vlyvYhvzxamL7JJaSLUxbDzgoEHitZoxJOC-AgpV8NuN4ncByVtZoA9WJBT-yFeHETBU78KeXzCLKBOg71BMGTfn7GBy-SUgLxfT-GAso04welNXnjYcDB2Brs0OXZBRZzTbRz6WK5AGR__u05JOIikUqQh84dPn80",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCcvsXJlg2h78_2doGQxZLRucvq149MJ5zwgX2oTJel9xOvNYLMIgmVQRLxjGn8D2sRUkIpMTe63Ste7C_B-0F-R6JuTSjg3uDeHIXhi3kXyzSBMhyMMmnte_Pq5-e4_Yc5uSCQkkHqGC2viCLzipohjLm10aDAPq_bHZ_qHmLmqDYR5igTyoBYcIulbD7Q1Ef_4K4uEXLwSlyoQW5ebZvDR160VvIhEFzGSqNdelqY4Jb6fSGH1tVJF8MhowGlosUScXuOAWXhC3w",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAJ-rFaKL-WvDm50Qf8zx8_t1wo6_MssLZ2YBmf5W3BhW3-FtyvOc8CtBOi62Bia3U9MbR896dG4J9PH3fKqqYWO3EJ9cjGieidkkooEO1_yFj5B-FnHOzI45FpBe8rpirlUa5bHVogHjp7yMi8wY0C-eiPa9wlpFJtgfJA8S3xTVhBdlLfV_qpGUyZg1DKY4HH1KY4A0rNI11LfJlLuCgMBCWTo1AnceVBwSKzf-i3bVXB2znkMD4cGbuKj3lKRKOC6mpcMzDRaIc",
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
      <nav className="fixed top-0 inset-x-0 z-50 mx-auto flex max-w-[1280px] items-center justify-between bg-transparent px-margin-mobile py-md md:px-margin-desktop">
        <div className="font-display text-[28px] font-semibold text-primary">EcoTribers</div>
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
        <div className="flex items-center gap-md text-primary">
          <button className="p-sm transition-transform active:scale-95">
            <Icon name="shopping_bag" />
          </button>
          <button className="p-sm transition-transform active:scale-95">
            <Icon name="person" />
          </button>
          <button className="p-sm md:hidden">
            <Icon name="menu" />
          </button>
        </div>
      </nav>

      <main>
        {/* Hero */}
        <section className="relative flex min-h-screen items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              className="h-full w-full object-cover"
              alt="Handcrafted palm leaf decor in a sunlit minimalist living room"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBInGCGQ-wmgzPzL6Nty-g7kshEiMLC8iApiS5P87B-UwdwvNPt_HPkkcqMnj64ONqmqZ1UI1hs2xBkpGV4U-eoOQ59dmuaYnT2jEB6tuWN3Un3vD59_YDWMNOUYLjA352sTV4lU-rx6cJUVYIajmzPG2aAmjPSBAUPkXHwVJQKNppeUFm2b7_S9Btk89y2Qb5mtDBDaAVEObmzBJTtR5n0JM_v4pjSPD0Pi7vQE4AMXftBLFGfkQlDQxn7og3E6qK2GMwwV42TbMU"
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
              img="https://lh3.googleusercontent.com/aida-public/AB6AXuCkTbmvMW8_RPjLQhXtnPQEhpwTdi5CrkqwIvslkX_YZeI9MwAh7uz4gf6k4oQseVY908bJj-CN4VNSshi8cAsvUuYlGMxjKi-7r1432des_v63-Ax66WvQz1y8o0xIANIZUiHmLEm-KhuOcSnkfaFCYVgy8dvv-Jo-ehY-iK5M83ihhIbGYYsXyGFPNoSgE7u73tlaMp9w6UHSJJSK-4YkAHXlLyunqqj4WV8ER8IAMiUD8IE5L1tc6CgTEE3vqPZkB2oGHPd-yWQ"
            />
            <CategoryCard
              span="md:col-span-4 aspect-[3/4] md:aspect-auto"
              title="Home Décor"
              cta="Explore Décor"
              img="https://lh3.googleusercontent.com/aida-public/AB6AXuAIVezLyXlWsM3ewKQsDlEU5lj_NUJKYdzDBFW4LZKQdm38wljNuUj9Ply_4FiGMK7-h9qogcflmXvFEOZlaSVqsWnlrvRjXeHbY_DymyS9EYWdccIM0H7U2OS-zh6XXtbdCnQ8LeKt0fQzQseAqnYVBBIbKkDjePYPAvxFBduoY7Xh9SAGRgGZbPiOc6FvwBbb1W-fZTnSxcoPTPqmE5VCbP119qRZGZkoVpmEvOB-K9tKXMx3L4C5C9lwEzTPfNhvJ13jObSoISY"
            />
            <CategoryCard
              span="md:col-span-4 aspect-square"
              title="Pooja Essentials"
              cta="Shop Tradition"
              img="https://lh3.googleusercontent.com/aida-public/AB6AXuBTf3kMlKFWWabGddgdWnkSVhbjS56ClO264eCDxUsn0JjtCOGHuIT6EXVFFu6bfhzCfkV4jGWgo9IgQs30kydNMWJGBgi38aFoB0es0yl43zKL6l_Lt3fq_H_xWK2zSfsLP0wmrecQYEhEDaKJj5m11x7QoHs4JYtYhlEwp5MZ26INiyl8VINonrWntlq_EwRrrhGg0442GTNDt6q4XbxaUZqaobH76gsVGMXKvfeWbXkI7QFFl2DMtkq8MaDVCemr_jzy7TXqkT8"
            />
            <CategoryCard
              span="md:col-span-4 aspect-square"
              title="Storage & Organizers"
              cta="Get Organized"
              img="https://lh3.googleusercontent.com/aida-public/AB6AXuCPceLgjvTvDoWHJd4O0DsfmLHT8N5L4WKWURq-ZzfNzMrpSQtjImuRneuBLTI86ZDubs_GfwEtEp40wltajEoKTm9YwTB2UmJgpo1mpD8-6SualUy6GBh-aQzpUw0sZ7uHbEmZRS9Gq_pAHbtZDgUB7jTtxiiXdRiWqm202eDcIprL6AyGR-5pnWDM7FsQ55ykpBFWOonB2GVZ5Pxrd40BW8vGNl6xXYAeZ0RkCXSNqZTTduCpyPe-jCD15sU8wudhSXEKMTHGhZA"
            />
            <CategoryCard
              span="md:col-span-4 aspect-square"
              title="Gifts & Accessories"
              cta="Gift Responsibly"
              img="https://lh3.googleusercontent.com/aida-public/AB6AXuBu8ZpIeOtwKhH3EPyo0egWmDZs-NTzSWw2DPwCkY_OegkWQqjG7oFfI1Nt31GY7Clq9HwVs66q0SrNo7CkxiIWGiRFEKAMyDsFkIj76ofPJPn3hQOTYH83nqxxZThXU8XWb7Q3b1RfW-5FSnHb-dwjIbhWhniDLrjYjS366GApgc0ZSBYNFHldBYQTOvLlCRr3j0uSOE3czjqeSnKEWzFcUYrjhTDTIb7Gr7XtyskkNcrP_5mxesPGm2Svwdz2P4Cx21fujsqKiik"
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
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA0hVRqJVzKkinZ8qSzdJS-s9c8zXOpiKHyQhO7tyuH0fcvxW-HjDBssqD6Q6C9qB2kSmKlaKmOPzEEUsMnRSmcwilw9xhEMkmeBHphXtay8oxoHGnz6yWBYE1xuvR8MndVLBaFgsKfXBMeziNJF_oubl0AEk7yFSD8a5FQlTClOHp3tEp28DZgIXiOVLZjAcoV8xyFHWaNyaKi49-9ctt4bgDlrXnpKyyYV6SRHpWMXlC3vL33Tn_FIn080xcM-eGQAUY9HkF4z24"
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
