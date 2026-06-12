"use client";

import { useEffect, useRef, useState } from "react";

/* ─── Types ─────────────────────────────────────────────────────────────── */
export interface Product {
  id: number;
  name: string;
  category: string;
}

interface EnquiryModalProps {
  open: boolean;
  onClose: () => void;
  products: Product[];
  /** Pre-select a product when opened from a product card */
  preselectedProductId?: number | null;
}

/* ─── Helpers ────────────────────────────────────────────────────────────── */
const Icon = ({
  name,
  className = "",
}: {
  name: string;
  className?: string;
}) => <span className={`material-symbols-outlined ${className}`}>{name}</span>;

/* ─── Component ──────────────────────────────────────────────────────────── */
export default function EnquiryModal({
  open,
  onClose,
  products,
  preselectedProductId,
}: EnquiryModalProps) {
  /* form state */
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [quantities, setQuantities] = useState<Record<number, string>>({});
  const [reason, setReason] = useState("");
  const [mobile, setMobile] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const dropdownRef = useRef<HTMLDivElement>(null);
  const firstInputRef = useRef<HTMLInputElement>(null);

  /* Pre-select product when modal opens from a card */
  useEffect(() => {
    if (open) {
      if (preselectedProductId != null) {
        setSelectedIds([preselectedProductId]);
        setQuantities({ [preselectedProductId]: "" });
      }
      setTimeout(() => firstInputRef.current?.focus(), 100);
    }
  }, [open, preselectedProductId]);

  /* Close dropdown on outside click */
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  /* Trap scroll when open */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  /* Keyboard close */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  /* ── Toggle product selection ── */
  const toggleProduct = (id: number) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        const next = prev.filter((x) => x !== id);
        setQuantities((q) => {
          const copy = { ...q };
          delete copy[id];
          return copy;
        });
        return next;
      }
      setQuantities((q) => ({ ...q, [id]: "" }));
      return [...prev, id];
    });
  };

  /* ── Validation ── */
  const validate = () => {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = "Name is required.";
    if (!location.trim()) errs.location = "Location is required.";
    if (selectedIds.length === 0)
      errs.products = "Please select at least one product.";
    selectedIds.forEach((id) => {
      const qty = quantities[id] ?? "";
      const product = products.find((p) => p.id === id);
      if (!qty || isNaN(Number(qty)) || Number(qty) <= 0)
        errs[`qty_${id}`] =
          `Enter a valid quantity for ${product?.name ?? "product"}.`;
    });
    if (!reason.trim()) errs.reason = "Please share your reason for purchase.";
    if (!mobile.trim()) errs.mobile = "Mobile number is required.";
    else if (!/^\+?[\d\s\-()]{7,15}$/.test(mobile))
      errs.mobile = "Enter a valid mobile number.";
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setIsSubmitting(true);

    const payload = {
      type: "enquiry",
      name,
      location,
      products: selectedProducts.map((p) => ({
        name: p.name,
        qty: quantities[p.id] || "1",
      })),
      reason,
      mobile,
    };

    try {
      await fetch(
        "https://script.google.com/macros/s/AKfycbzpueATo2Hht3y8x6_jT8qSDBjca0opDyqUkVlIlDN0hThA9pMyvTlBsRqQOx-jB1hV/exec",
        {
          method: "POST",
          mode: "no-cors",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        },
      );
      setSubmitted(true);
    } catch (error) {
      console.error("Submission error", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setName("");
    setLocation("");
    setSelectedIds([]);
    setQuantities({});
    setReason("");
    setMobile("");
    setErrors({});
    setSubmitted(false);
  };

  const selectedProducts = products.filter((p) => selectedIds.includes(p.id));

  if (!open) return null;

  return (
    /* Backdrop */
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1rem",
        backgroundColor: "rgba(28,28,22,0.60)",
        backdropFilter: "blur(6px)",
        WebkitBackdropFilter: "blur(6px)",
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Enquiry Form"
    >
      {/* Modal card */}
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          maxHeight: "95vh",
          width: "100%",
          maxWidth: "600px",
          overflow: "hidden",
          borderRadius: "1rem",
          boxShadow: "0 25px 50px -12px rgba(0,0,0,0.4)",
          backgroundColor: "var(--surface-container-lowest)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* ── Header ── */}
        <div
          className="flex items-center justify-between px-6 py-4"
          style={{
            background:
              "linear-gradient(135deg, var(--primary) 0%, var(--primary-container) 100%)",
          }}
        >
          <div>
            <h2
              className="text-xl font-bold text-white"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Enquire Now
            </h2>
            <p className="mt-0.5 text-xs text-white/80">
              Tell us what you need — we'll get back to you!
            </p>
          </div>
          <button
            id="enquiry-modal-close"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/20 hover:text-white"
            aria-label="Close modal"
          >
            <Icon name="close" />
          </button>
        </div>

        {/* ── Body ── */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {submitted ? (
            /* ── Success state ── */
            <div className="flex flex-col items-center justify-center gap-4 py-10 text-center">
              <div
                className="flex h-20 w-20 items-center justify-center rounded-full"
                style={{ background: "rgba(13,99,27,0.12)" }}
              >
                <span style={{ color: "var(--primary)" }}>
                  <Icon name="check_circle" className="!text-5xl" />
                </span>
              </div>
              <h3
                className="text-2xl font-semibold"
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--primary)",
                }}
              >
                Enquiry Submitted!
              </h3>
              <p
                style={{ color: "var(--on-surface-variant)" }}
                className="text-sm leading-relaxed"
              >
                Thank you, <strong>{name}</strong>! We've received your enquiry
                and will reach out to <strong>{mobile}</strong> shortly.
              </p>
              <button
                id="enquiry-new-enquiry"
                onClick={handleReset}
                className="mt-2 rounded-xl px-6 py-2 text-sm font-semibold text-white transition-all active:scale-95 hover:opacity-90"
                style={{ backgroundColor: "var(--primary)" }}
              >
                Submit Another Enquiry
              </button>
            </div>
          ) : (
            <form
              id="enquiry-form"
              onSubmit={handleSubmit}
              noValidate
              className="flex flex-col gap-5"
            >
              {/* Name */}
              <Field
                label="Name"
                required
                error={errors.name}
                id="enquiry-name"
              >
                <input
                  id="enquiry-name"
                  ref={firstInputRef}
                  type="text"
                  placeholder="Your full name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setErrors((er) => ({ ...er, name: "" }));
                  }}
                  className={inputClass(!!errors.name)}
                />
              </Field>

              {/* Location */}
              <Field
                label="Location"
                required
                error={errors.location}
                id="enquiry-location"
              >
                <input
                  id="enquiry-location"
                  type="text"
                  placeholder="City / State"
                  value={location}
                  onChange={(e) => {
                    setLocation(e.target.value);
                    setErrors((er) => ({ ...er, location: "" }));
                  }}
                  className={inputClass(!!errors.location)}
                />
              </Field>

              {/* Product dropdown checkbox */}
              <div>
                <label
                  className="mb-1.5 block text-sm font-semibold"
                  style={{ color: "var(--on-surface)" }}
                >
                  Products <span style={{ color: "var(--tertiary)" }}>*</span>
                </label>
                <div ref={dropdownRef} className="relative">
                  <button
                    id="enquiry-product-dropdown"
                    type="button"
                    onClick={() => setDropdownOpen((o) => !o)}
                    className={`flex w-full items-center justify-between rounded-xl border px-3 py-2.5 text-left text-sm transition-all focus:outline-none focus:ring-2 focus:ring-offset-1 ${
                      errors.products
                        ? "border-red-400 focus:ring-red-300"
                        : "focus:ring-green-300"
                    }`}
                    style={{
                      borderColor: errors.products
                        ? "#f87171"
                        : "var(--outline-variant)",
                      backgroundColor: "var(--surface-container-low)",
                      color:
                        selectedIds.length > 0
                          ? "var(--on-surface)"
                          : "var(--on-surface-variant)",
                    }}
                    aria-haspopup="listbox"
                    aria-expanded={dropdownOpen}
                  >
                    <span className="flex flex-wrap gap-1">
                      {selectedIds.length === 0
                        ? "Select products…"
                        : selectedProducts.map((p) => (
                            <span
                              key={p.id}
                              className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium text-white"
                              style={{ backgroundColor: "var(--primary)" }}
                            >
                              {p.name}
                            </span>
                          ))}
                    </span>
                    <Icon
                      name={
                        dropdownOpen
                          ? "keyboard_arrow_up"
                          : "keyboard_arrow_down"
                      }
                      className="ml-2 shrink-0 !text-base"
                    />
                  </button>

                  {/* Dropdown list */}
                  {dropdownOpen && (
                    <div
                      className="absolute z-50 mt-1 max-h-52 w-full overflow-y-auto rounded-xl border py-1 shadow-lg"
                      role="listbox"
                      aria-multiselectable="true"
                      style={{
                        borderColor: "var(--outline-variant)",
                        backgroundColor: "var(--surface-container-lowest)",
                      }}
                    >
                      {products.map((p) => {
                        const checked = selectedIds.includes(p.id);
                        return (
                          <label
                            key={p.id}
                            htmlFor={`product-check-${p.id}`}
                            className="flex cursor-pointer items-center gap-3 px-3 py-2 text-sm transition-colors hover:bg-green-50"
                            role="option"
                            aria-selected={checked}
                          >
                            <input
                              id={`product-check-${p.id}`}
                              type="checkbox"
                              checked={checked}
                              onChange={() => {
                                toggleProduct(p.id);
                                setErrors((er) => ({ ...er, products: "" }));
                              }}
                              className="h-4 w-4 rounded accent-green-700"
                            />
                            <span style={{ color: "var(--on-surface)" }}>
                              {p.name}
                            </span>
                            <span
                              className="ml-auto text-[10px] uppercase tracking-wider"
                              style={{ color: "var(--on-surface-variant)" }}
                            >
                              {p.category}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  )}
                </div>
                {errors.products && <ErrMsg msg={errors.products} />}
              </div>

              {/* Number of items — dynamic per product */}
              {selectedProducts.length > 0 && (
                <div>
                  <label
                    className="mb-1.5 block text-sm font-semibold"
                    style={{ color: "var(--on-surface)" }}
                  >
                    Number of Items{" "}
                    <span style={{ color: "var(--tertiary)" }}>*</span>
                  </label>
                  <div className="flex flex-col gap-3">
                    {selectedProducts.map((p) => (
                      <div key={p.id} className="flex items-center gap-3">
                        <span
                          className="w-full max-w-[180px] truncate text-xs font-medium"
                          style={{ color: "var(--on-surface-variant)" }}
                        >
                          {p.name}
                        </span>
                        <input
                          id={`enquiry-qty-${p.id}`}
                          type="number"
                          min={1}
                          placeholder="Qty"
                          value={quantities[p.id] ?? ""}
                          onChange={(e) => {
                            setQuantities((q) => ({
                              ...q,
                              [p.id]: e.target.value,
                            }));
                            setErrors((er) => ({ ...er, [`qty_${p.id}`]: "" }));
                          }}
                          className={`${inputClass(!!errors[`qty_${p.id}`])} max-w-[120px]`}
                        />
                        {errors[`qty_${p.id}`] && (
                          <span className="text-xs text-red-500">
                            {errors[`qty_${p.id}`]}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Reason for purchase */}
              <Field
                label="Reason for Purchase"
                required
                error={errors.reason}
                id="enquiry-reason"
              >
                <textarea
                  id="enquiry-reason"
                  rows={3}
                  placeholder="E.g. Wedding favours, corporate gifting, home décor…"
                  value={reason}
                  onChange={(e) => {
                    setReason(e.target.value);
                    setErrors((er) => ({ ...er, reason: "" }));
                  }}
                  className={`${inputClass(!!errors.reason)} resize-none`}
                />
              </Field>

              {/* Mobile number + WhatsApp toggle */}
              <div>
                <label
                  className="mb-1.5 block text-sm font-semibold"
                  style={{ color: "var(--on-surface)" }}
                >
                  Mobile Number{" "}
                  <span style={{ color: "var(--tertiary)" }}>*</span>
                </label>
                <div className="relative">
                  <input
                    id="enquiry-mobile"
                    type="tel"
                    value={mobile}
                    onChange={(e) => {
                      setMobile(e.target.value);
                      setErrors((er) => ({ ...er, mobile: "" }));
                    }}
                    className={`${inputClass(!!errors.mobile)}`}
                  />
                </div>
                {errors.mobile && <ErrMsg msg={errors.mobile} />}
                {!errors.mobile && (
                  <p
                    className="mt-1 flex items-center gap-1 text-xs"
                    style={{ color: "var(--on-surface-variant)" }}
                  >
                    <Icon name="info" className="!text-sm" />
                    Please provide a WhatsApp number for faster communication.
                  </p>
                )}
              </div>
            </form>
          )}
        </div>

        {/* ── Footer (submit) ── */}
        {!submitted && (
          <div
            className="flex items-center justify-between gap-3 border-t px-6 py-4"
            style={{
              borderColor: "var(--outline-variant)",
              backgroundColor: "var(--surface-container-low)",
            }}
          >
            <button
              id="enquiry-cancel"
              type="button"
              onClick={onClose}
              className="rounded-xl border px-5 py-2.5 text-sm font-semibold transition-all hover:bg-gray-50 active:scale-95"
              style={{
                borderColor: "var(--outline-variant)",
                color: "var(--on-surface-variant)",
              }}
            >
              Cancel
            </button>
            <button
              id="enquiry-submit"
              type="submit"
              form="enquiry-form"
              disabled={isSubmitting}
              className={`flex items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold text-white shadow-md transition-all ${isSubmitting ? "opacity-70 cursor-not-allowed" : "hover:opacity-90 active:scale-95"}`}
              style={{ backgroundColor: "var(--primary)" }}
            >
              <Icon
                name={isSubmitting ? "hourglass_empty" : "send"}
                className="!text-base"
              />
              {isSubmitting ? "Sending..." : "Send Enquiry"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── Sub-components ─────────────────────────────────────────────────────── */
function Field({
  label,
  required,
  error,
  id,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  id: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-semibold"
        style={{ color: "var(--on-surface)" }}
      >
        {label}
        {required && <span style={{ color: "var(--tertiary)" }}> *</span>}
      </label>
      {children}
      {error && <ErrMsg msg={error} />}
    </div>
  );
}

function ErrMsg({ msg }: { msg: string }) {
  return (
    <p className="mt-1 flex items-center gap-1 text-xs text-red-500">
      <Icon name="error" className="!text-sm" />
      {msg}
    </p>
  );
}

function inputClass(hasError: boolean) {
  return [
    "w-full rounded-xl border px-3 py-2.5 text-sm transition-all",
    "focus:outline-none focus:ring-2 focus:ring-offset-1",
    hasError ? "border-red-400 focus:ring-red-300" : "focus:ring-green-300",
  ].join(" ");
}
