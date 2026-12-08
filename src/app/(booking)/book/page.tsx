import { Suspense } from "react";
import { BookingFlow } from "@/components/booking/booking-flow";

export default function BookPage() {
  return (
    <Suspense
      fallback={<div className="p-10 text-center">Loading booking…</div>}
    >
      <BookingFlow />
    </Suspense>
  );
}
