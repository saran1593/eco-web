"use client";

import { useState } from "react";
import EnquiryModal, { type Product } from "./EnquiryModal";

const Icon = ({
  name,
  className = "",
}: {
  name: string;
  className?: string;
}) => <span className={`material-symbols-outlined ${className}`}>{name}</span>;

interface ExtendedProduct extends Product {
  image?: string;
  badge?: string;
  description?: string;
  sizes?: string[];
  size?: string;
}

interface ProductsClientProps {
  products: ExtendedProduct[];
}

export default function ProductsClient({ products }: ProductsClientProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [preselectedId, setPreselectedId] = useState<number | null>(null);

  const openModal = (productId?: number) => {
    setPreselectedId(productId ?? null);
    setModalOpen(true);
  };

  return (
    <>
      <div className="grid grid-cols-2 gap-gutter md:grid-cols-3 lg:grid-cols-4">
        {products.map((p) => (
          <div
            key={p.id}
            className="group overflow-hidden rounded-xl bg-surface-container-lowest shadow-sm transition-shadow hover:shadow-lg"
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
            <div className="p-md">
              <h3 className="mb-xs font-body text-base font-semibold leading-snug">
                {p.name}
              </h3>
              <p className="mb-sm text-xs text-on-surface-variant line-clamp-2">
                {p.description}
              </p>
              {p.sizes ? (
                <div className="mb-sm flex flex-wrap gap-xs">
                  {p.sizes.map((s: string) => (
                    <span
                      key={s}
                      className="rounded border border-outline-variant px-xs py-[2px] text-[10px] text-on-surface-variant"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              ) : p.size ? (
                <div className="mb-sm">
                  <span className="rounded border border-outline-variant px-xs py-[2px] text-[10px] text-on-surface-variant">
                    {p.size}
                  </span>
                </div>
              ) : null}
              <button
                id={`enquire-btn-${p.id}`}
                onClick={() => openModal(p.id)}
                className="w-full rounded-lg border border-primary py-sm text-sm font-semibold tracking-wider text-primary transition-colors hover:bg-primary hover:text-on-primary"
              >
                Enquire Now
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Global enquiry CTA */}
      <div className="mt-xl text-center">
        <a
          href="#"
          className="inline-flex items-center gap-sm font-bold text-primary hover:underline"
        >
          View Entire Heritage Catalog
          <Icon name="trending_flat" />
        </a>
      </div>

      <EnquiryModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        products={products}
        preselectedProductId={preselectedId}
      />
    </>
  );
}
