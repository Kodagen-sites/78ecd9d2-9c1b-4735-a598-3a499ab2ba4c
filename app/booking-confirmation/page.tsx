import { Suspense } from "react";
import BookingConfirmation from "./confirmation-view";

export const metadata = {
  title: "Booking Confirmed",
  robots: { index: false, follow: false },
};

export default function BookingConfirmationPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-bg" />}>
      <BookingConfirmation />
    </Suspense>
  );
}
