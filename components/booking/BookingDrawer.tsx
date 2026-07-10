"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, Clock, ChevronRight, Loader2 } from "lucide-react";
import { siteConfig } from "@/content/site-config";

const TIME_SLOTS = [
  "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
  "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM",
];

/**
 * BookingDrawer — premium slide-in booking experience.
 *
 * Replaces the basic full-page reservation form for V1/luxury hotel sites
 * (booking engine + hospitality industry). Slides in from the right with:
 *   - Date range picker (custom calendar, not browser default)
 *   - Room selector cards (visual, not <select> dropdown)
 *   - Guest count stepper
 *   - Live total preview that animates as inputs change
 *   - "Continue to Payment" → Paystack handoff
 *
 * Triggered from any "Reserve" / "Book now" button anywhere on the site.
 * Use the BookingDrawerProvider in App.tsx to expose the open() trigger
 * via useBookingDrawer() hook.
 *
 * This component composes existing primitives:
 *   - motion/AnimatePresence for slide
 *   - forms/DateRangePicker for dates
 *   - motion/MagneticButton for the primary CTA
 *
 * Implements production-hardening rule 33.4d (booking_pattern: drawer)
 * for hospitality + V1 voice sites.
 */

export type Room = {
  slug: string;
  name: string;
  description: string;
  pricePerNight: number;       // in major currency unit (e.g. 185000 for ₦185,000)
  currency: string;            // "NGN", "USD", "EUR"
  maxGuests: number;
  squareMeters?: number;
  image?: string;              // URL or placeholder gradient
  amenities?: string[];        // ["King bed", "City view", "Marble bath"]
};

export type BookingDrawerProps = {
  open: boolean;
  onClose: () => void;
  rooms: Room[];
  defaultRoomSlug?: string;        // e.g. when triggered from a specific room card
  locationName?: string;            // "Eko Heritage Lagos"
  depositPercent?: number;          // 30 = 30% deposit
  paymentProvider?: "paystack" | "stripe" | "flutterwave";
  onConfirm?: (booking: BookingDraft) => Promise<void>;
};

export type BookingDraft = {
  roomSlug: string;
  checkIn: string;       // ISO yyyy-mm-dd
  checkOut: string;
  guests: number;
  fullName: string;
  email: string;
  phone: string;
  totalCents: number;
  depositCents: number;
};

// ─── Currency formatting helpers ─────────────────────────────────────
const SYMBOLS: Record<string, string> = {
  NGN: "₦",
  USD: "$",
  EUR: "€",
  GBP: "£",
  KES: "KSh",
  ZAR: "R",
};

function fmt(amount: number, currency: string) {
  const symbol = SYMBOLS[currency] ?? currency + " ";
  return `${symbol}${amount.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
}

export default function BookingDrawer({
  open,
  onClose,
  rooms,
  defaultRoomSlug,
  locationName,
  depositPercent = 30,
  paymentProvider = "paystack",
  onConfirm,
}: BookingDrawerProps) {
  // ─── Form state ────────────────────────────────────────────────────
  const [step, setStep] = useState<"select" | "details" | "review">("select");
  const [roomSlug, setRoomSlug] = useState(defaultRoomSlug || rooms[0]?.slug || "");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const room = rooms.find(r => r.slug === roomSlug) ?? rooms[0];
  const subtotal = room ? room.pricePerNight : 0;
  const todayStr = new Date().toISOString().slice(0, 10);
  
  // ─── Reset on close ────────────────────────────────────────────────
  useEffect(() => {
    if (!open) {
      // Don't reset immediately — wait for slide-out animation
      const t = setTimeout(() => {
        setStep("select");
        setSubmitting(false);
      }, 400);
      return () => clearTimeout(t);
    }
  }, [open]);
  
  // ─── ESC key closes drawer ─────────────────────────────────────────
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  
  // ─── Lock body scroll while drawer is open ─────────────────────────
  useEffect(() => {
    if (open) {
      const orig = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => { document.body.style.overflow = orig; };
    }
  }, [open]);
  
  // ─── Validation ────────────────────────────────────────────────────
  const canProceedFromSelect = !!(roomSlug && date && time);
  const canProceedFromDetails = fullName.trim().length >= 2 && /\S+@\S+\.\S+/.test(email) && phone.trim().length >= 6;
  
  const router = useRouter();

  // ─── Submit handler ────────────────────────────────────────────────
  // Default: POST to the /api/reservations route the skill ships, save
  // the reservation, then navigate to /booking-confirmation?id=...
  // Override: pass `onConfirm` for Paystack/Stripe deposit flows — the
  // provider-specific redirect happens inside that handler.
  const handleConfirm = async () => {
    if (!room) return;
    setSubmitting(true);
    const draft = {
      roomSlug,
      checkIn: date,
      checkOut: date,
      time,
      notes,
      guests: 1,
      fullName,
      email,
      phone,
      totalCents: subtotal * 100,
      depositCents: 0,
    };
    try {
      if (onConfirm) {
        await onConfirm(draft);
        // Provider-specific redirect happens inside onConfirm
        return;
      }
      // Default flow — no payment provider wired
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
      });
      const data = await res.json();
      if (!data?.ok) throw new Error(data?.error || "Reservation failed");
      // Cache client-side so the confirmation page works in mock mode
      // (when Supabase isn't wired yet) — the API's in-memory fallback
      // doesn't survive across serverless function instances.
      try {
        window.localStorage.setItem(
          `kodagen-reservation:${data.reservationId}`,
          JSON.stringify({
            id: data.reservationId,
            status: "placed",
            ...draft,
            created_at: new Date().toISOString(),
          }),
        );
      } catch { /* private mode — fall back to server fetch */ }
      onClose();
      router.push(`/booking-confirmation?id=${encodeURIComponent(data.reservationId)}`);
    } catch (err) {
      console.error("Booking failed:", err);
      setSubmitting(false);
    }
  };
  
  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            aria-hidden="true"
          />
          
          {/* Drawer */}
          <motion.aside
            role="dialog"
            aria-label="Booking"
            aria-modal="true"
            className="fixed right-0 top-0 bottom-0 w-full max-w-[560px] z-50 flex flex-col bg-card text-text-primary shadow-2xl border-l border-border/40"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 280 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-7 py-5 border-b border-border/30">
              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-primary/80">Book Appointment</p>
                <h2 className="font-display text-xl mt-1">
                  {locationName ?? siteConfig.company.name}
                </h2>
              </div>
              <button
                onClick={onClose}
                aria-label="Close booking"
                className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-bg/40 transition-colors"
              >
                <X size={18} />
              </button>
            </div>
            
            {/* Step indicator */}
            <div className="flex items-center gap-2 px-7 py-4 border-b border-border/20 text-xs font-mono tracking-[0.15em] uppercase text-text-secondary">
              <StepDot active={step === "select"} done={step !== "select"} label="Service" />
              <ChevronRight size={12} className="opacity-30" />
              <StepDot active={step === "details"} done={step === "review"} label="Details" />
              <ChevronRight size={12} className="opacity-30" />
              <StepDot active={step === "review"} done={false} label="Review" />
            </div>
            
            {/* Body — scrollable */}
            <div className="flex-1 overflow-y-auto px-7 py-6">
              <AnimatePresence mode="wait">
                {step === "select" && (
                  <motion.div
                    key="select"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-7"
                  >
                    {/* Treatment cards */}
                    <div>
                      <label className="font-mono text-[10px] tracking-[0.2em] uppercase text-primary/80 mb-3 block">
                        Treatment
                      </label>
                      <div className="grid gap-3">
                        {rooms.map(r => (
                          <RoomCard
                            key={r.slug}
                            room={r}
                            selected={r.slug === roomSlug}
                            onSelect={() => setRoomSlug(r.slug)}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Appointment date */}
                    <div>
                      <label className="font-mono text-[10px] tracking-[0.2em] uppercase text-primary/80 mb-3 block flex items-center gap-2">
                        <Calendar size={12} /> Date
                      </label>
                      <input
                        type="date"
                        value={date}
                        min={todayStr}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full px-4 py-3 bg-bg/30 border border-border/40 rounded-lg text-sm outline-none focus:border-primary focus:bg-bg/50 transition-colors"
                      />
                    </div>

                    {/* Time slot */}
                    <div>
                      <label className="font-mono text-[10px] tracking-[0.2em] uppercase text-primary/80 mb-3 block flex items-center gap-2">
                        <Clock size={12} /> Time
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {TIME_SLOTS.map((slot) => (
                          <button
                            key={slot}
                            onClick={() => setTime(slot)}
                            className={`py-2.5 rounded-lg border text-xs font-mono tracking-wide transition-all ${
                              time === slot
                                ? "border-primary bg-primary/10 text-primary ring-1 ring-primary/30"
                                : "border-border/40 bg-bg/30 text-text-secondary hover:border-border hover:bg-bg/50"
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
                
                {step === "details" && (
                  <motion.div
                    key="details"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-5"
                  >
                    <FloatingInput
                      label="Full name"
                      value={fullName}
                      onChange={setFullName}
                      autoFocus
                    />
                    <FloatingInput
                      label="Email"
                      type="email"
                      value={email}
                      onChange={setEmail}
                    />
                    <FloatingInput
                      label="Phone (with country code)"
                      type="tel"
                      value={phone}
                      onChange={setPhone}
                      placeholder="+234 801 234 5678"
                    />
                    <FloatingInput
                      label="Notes (optional)"
                      value={notes}
                      onChange={setNotes}
                      placeholder="Anything we should know before your session?"
                    />
                    <p className="text-xs text-text-secondary leading-relaxed pt-2">
                      We use this to confirm your appointment and reach you about your session. Nothing else.
                    </p>
                  </motion.div>
                )}
                
                {step === "review" && (
                  <motion.div
                    key="review"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-5"
                  >
                    <ReviewRow label="Client" value={fullName} />
                    <ReviewRow label="Contact" value={`${email} · ${phone}`} />
                    <ReviewRow label="Date" value={formatDate(date)} />
                    <ReviewRow label="Time" value={time} />
                    <ReviewRow label="Treatment" value={room?.name ?? ""} />
                    {notes && <ReviewRow label="Notes" value={notes} />}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            {/* Sticky footer with total + CTA */}
            <div className="border-t border-border/30 bg-card">
              {/* Total preview */}
              <div className="px-7 py-4 space-y-1.5 text-sm">
                <Row label="Treatment" value={room?.name ?? "—"} muted small />
                <Row
                  label="Session total"
                  value={room ? fmt(room.pricePerNight, room.currency) : "—"}
                  highlight
                />
                <Row label="Payable at appointment" value={fmt(subtotal, room?.currency ?? "USD")} muted small />
              </div>
              
              {/* Action button */}
              <div className="px-7 pb-5 pt-1">
                {step === "select" && (
                  <PrimaryAction
                    onClick={() => setStep("details")}
                    disabled={!canProceedFromSelect}
                    label="Continue"
                  />
                )}
                {step === "details" && (
                  <PrimaryAction
                    onClick={() => setStep("review")}
                    disabled={!canProceedFromDetails}
                    label="Review"
                  />
                )}
                {step === "review" && (
                  <PrimaryAction
                    onClick={handleConfirm}
                    disabled={submitting}
                    loading={submitting}
                    label="Confirm appointment"
                  />
                )}
                <p className="text-[10px] text-center text-text-secondary mt-2 font-mono tracking-[0.15em] uppercase">
                  We&apos;ll confirm by email · No payment required to reserve
                </p>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

// ─── Sub-components ────────────────────────────────────────────────────

function StepDot({ active, done, label }: { active: boolean; done: boolean; label: string }) {
  return (
    <div className={`flex items-center gap-2 ${active ? "text-primary" : done ? "text-text-secondary" : "opacity-50"}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${active ? "bg-primary" : done ? "bg-text-secondary" : "bg-border"}`} />
      {label}
    </div>
  );
}

function RoomCard({ room, selected, onSelect }: { room: Room; selected: boolean; onSelect: () => void }) {
  return (
    <button
      onClick={onSelect}
      className={`group w-full text-left rounded-2xl overflow-hidden border transition-all ${
        selected
          ? "border-primary bg-primary/5 ring-2 ring-primary/30"
          : "border-border/40 bg-bg/30 hover:border-border hover:bg-bg/50"
      }`}
    >
      <div className="flex gap-4 p-4">
        {/* Image / placeholder */}
        <div
          className="relative w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 bg-gradient-to-br from-primary/20 to-primary/5"
          style={room.image ? { backgroundImage: `url(${room.image})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}
        >
          {!room.image && (
            <div className="absolute inset-0 flex items-center justify-center font-display text-2xl text-primary/40">
              {room.name.charAt(0)}
            </div>
          )}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display text-base leading-tight">{room.name}</h3>
            <span className="font-mono text-xs text-primary whitespace-nowrap">
              {fmt(room.pricePerNight, room.currency)}
            </span>
          </div>
          <p className="text-xs text-text-secondary mt-1 line-clamp-2">{room.description}</p>
          {room.squareMeters && (
            <p className="font-mono text-[10px] text-text-secondary/70 mt-2 tracking-wider">
              {room.squareMeters}m² · sleeps {room.maxGuests}
            </p>
          )}
        </div>
      </div>
    </button>
  );
}

function FloatingInput({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  autoFocus,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  autoFocus?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  const lifted = focused || value.length > 0;
  
  return (
    <div className="relative">
      <label
        className={`absolute left-4 transition-all pointer-events-none font-mono tracking-[0.05em] ${
          lifted
            ? "top-1.5 text-[10px] uppercase text-primary tracking-[0.2em]"
            : "top-3.5 text-sm text-text-secondary"
        }`}
      >
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder={lifted ? placeholder : ""}
        autoFocus={autoFocus}
        className={`w-full px-4 pt-6 pb-2 bg-bg/30 border rounded-lg text-sm transition-colors outline-none ${
          focused ? "border-primary bg-bg/50" : "border-border/40"
        }`}
      />
    </div>
  );
}

function Row({ label, value, muted, highlight, small }: { label: string; value: string; muted?: boolean; highlight?: boolean; small?: boolean }) {
  return (
    <div className={`flex justify-between ${small ? "text-xs" : ""} ${muted ? "text-text-secondary" : ""} ${highlight ? "text-primary font-medium" : ""}`}>
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}

function ReviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-primary/80 mb-1">{label}</p>
      <p className="text-sm">{value}</p>
    </div>
  );
}

function PrimaryAction({
  onClick,
  disabled,
  loading,
  label,
}: {
  onClick: () => void;
  disabled?: boolean;
  loading?: boolean;
  label: string;
}) {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled || loading}
      whileHover={!disabled ? { scale: 1.01 } : {}}
      whileTap={!disabled ? { scale: 0.99 } : {}}
      className={`w-full py-3.5 rounded-full font-medium text-sm transition-all flex items-center justify-center gap-2 ${
        disabled
          ? "bg-bg/40 text-text-secondary/50 cursor-not-allowed"
          : "bg-primary text-bg hover:brightness-110"
      }`}
    >
      {loading && <Loader2 size={14} className="animate-spin" />}
      {label}
    </motion.button>
  );
}

function formatDate(iso: string): string {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}
