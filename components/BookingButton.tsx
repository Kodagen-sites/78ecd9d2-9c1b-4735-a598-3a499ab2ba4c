"use client";

import { useBookingTrigger } from "@/components/booking/BookingFlow";
import { MagneticButton } from "@/components/motion";

/**
 * Spa booking CTA. Opens the BookingDrawer (variant B1) via the trigger
 * context — Reserve/Book/Schedule actions must NEVER route to /contact.
 */
export default function BookingButton({
  children,
  slug,
  className = "",
}: {
  children: React.ReactNode;
  slug?: string;
  className?: string;
}) {
  const { open } = useBookingTrigger();
  return (
    <MagneticButton as="button" className={className} onClick={() => open(slug)}>
      {children}
    </MagneticButton>
  );
}
