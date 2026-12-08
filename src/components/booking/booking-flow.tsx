"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { Input, Textarea } from "@/components/ui/input";
import { hotels, rooms, getRoomsForHotel } from "@/lib/data";
import {
  validateDates,
  validateGuests,
  roomFitsCapacity,
  calculateTotal,
} from "@/lib/booking";
import { formatCurrency } from "@/lib/utils";
import { motion, AnimatePresence } from "motion/react";

type Step = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export function BookingFlow() {
  const searchParams = useSearchParams();
  const preHotel = searchParams.get("hotel") || "";
  const preRoom = searchParams.get("room") || "";

  const [step, setStep] = useState<Step>(1);
  const [hotelSlug, setHotelSlug] = useState(preHotel);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);
  const [roomCount, setRoomCount] = useState(1);
  const [selectedRoom, setSelectedRoom] = useState(preRoom);
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [confirmationId, setConfirmationId] = useState("");

  const hotel = hotels.find((h) => h.slug === hotelSlug);
  const availableRooms = useMemo(() => {
    if (!hotelSlug) return [];
    return getRoomsForHotel(hotelSlug).filter((r) =>
      roomFitsCapacity(r.capacity, guests, roomCount)
    );
  }, [hotelSlug, guests, roomCount]);

  const selectedRoomObj = rooms.find((r) => r.slug === selectedRoom);
  const dateValidation = useMemo(
    () => validateDates(checkIn, checkOut),
    [checkIn, checkOut]
  );
  const nights = dateValidation.nights > 0 ? dateValidation.nights : 0;
  const guestValidation = useMemo(
    () => validateGuests(guests, roomCount),
    [guests, roomCount]
  );

  const total = calculateTotal(selectedRoomObj?.price ?? 0, nights, roomCount);

  function next() {
    setStep((s) => (s < 10 ? ((s + 1) as Step) : s));
  }
  function back() {
    setStep((s) => (s > 1 ? ((s - 1) as Step) : s));
  }

  async function submitBooking() {
    const res = await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        hotelSlug,
        roomSlug: selectedRoom,
        checkIn,
        checkOut,
        guests,
        rooms: roomCount,
        guestName,
        guestEmail,
        specialRequests,
        total,
      }),
    });
    const data = await res.json();
    setConfirmationId(data.id);
    setStep(10);
  }

  const steps = [
    "Property",
    "Dates",
    "Guests",
    "Availability",
    "Room",
    "Summary",
    "Guest info",
    "Requests",
    "Payment",
    "Confirmation",
  ];

  return (
    <div className="bg-surface-2 min-h-screen">
      <div className="bg-midnight text-ivory py-6">
        <Container>
          <Link href="/" className="font-serif text-xl tracking-[0.25em]">
            WOOSTAY
          </Link>
          <p className="text-ivory/60 mt-1 text-xs">
            Simulated booking — portfolio demonstration only
          </p>
        </Container>
      </div>
      <main id="main-content" tabIndex={-1}>
        <Container className="py-10">
          <div className="sr-only" aria-live="polite" aria-atomic="true">
            Step {step} of 10: {steps[step - 1]}
          </div>
          {/* progress */}
          <div
            className="mb-8 flex flex-wrap gap-2"
            aria-label="Booking progress"
          >
            {steps.map((s, i) => (
              <div
                key={s}
                className={`rounded-full px-3 py-1 text-xs ${step === i + 1 ? "bg-forest text-ivory" : step > i + 1 ? "bg-champagne/30 text-foreground" : "bg-surface border-border text-muted border"}`}
              >
                {i + 1}. {s}
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.3 }}
            >
              {step === 1 && (
                <div>
                  <SectionHeading
                    title="Select a property"
                    description="Choose where you'd like to stay."
                  />
                  <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
                    {hotels.map((h) => (
                      <button
                        key={h.slug}
                        onClick={() => {
                          setHotelSlug(h.slug);
                          setSelectedRoom("");
                          next();
                        }}
                        className={`rounded-2xl border p-4 text-left ${hotelSlug === h.slug ? "border-forest bg-forest/5" : "border-border bg-surface"} hover:border-forest transition-colors`}
                      >
                        <div className="relative mb-3 h-40 overflow-hidden rounded-xl">
                          <Image
                            src={h.images[0]}
                            alt={h.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <h3 className="font-serif text-lg">{h.name}</h3>
                        <p className="text-muted text-sm">{h.location}</p>
                        <p className="mt-1 text-sm">
                          From {formatCurrency(h.priceFrom)}/night
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="max-w-md">
                  <SectionHeading title="Choose your dates" />
                  <div className="mt-8 space-y-4">
                    <div>
                      <label htmlFor="check-in" className="text-muted text-sm">
                        Check-in
                      </label>
                      <Input
                        id="check-in"
                        type="date"
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        aria-invalid={!dateValidation.valid && checkIn !== ""}
                      />
                    </div>
                    <div>
                      <label htmlFor="check-out" className="text-muted text-sm">
                        Check-out
                      </label>
                      <Input
                        id="check-out"
                        type="date"
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        aria-invalid={!dateValidation.valid && checkOut !== ""}
                      />
                    </div>
                    {nights > 0 && (
                      <p className="text-champagne text-sm">
                        {nights} night{nights > 1 ? "s" : ""}
                      </p>
                    )}
                    {!dateValidation.valid && (checkIn || checkOut) && (
                      <p className="text-sm text-red-700" role="alert">
                        {dateValidation.error}
                      </p>
                    )}
                    <div className="flex gap-3 pt-4">
                      <button
                        onClick={back}
                        className="border-border h-11 rounded-full border px-5 text-sm"
                      >
                        Back
                      </button>
                      <button
                        onClick={next}
                        disabled={!dateValidation.valid}
                        className="bg-forest text-ivory h-11 rounded-full px-5 text-sm disabled:opacity-50"
                      >
                        Continue
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="max-w-md">
                  <SectionHeading title="Guests & rooms" />
                  <div className="mt-8 space-y-4">
                    <div>
                      <label htmlFor="guests" className="text-muted text-sm">
                        Guests
                      </label>
                      <Input
                        id="guests"
                        type="number"
                        min={1}
                        max={12}
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        aria-invalid={!guestValidation.valid}
                      />
                    </div>
                    <div>
                      <label htmlFor="rooms" className="text-muted text-sm">
                        Rooms
                      </label>
                      <Input
                        id="rooms"
                        type="number"
                        min={1}
                        max={4}
                        value={roomCount}
                        onChange={(e) => setRoomCount(Number(e.target.value))}
                        aria-invalid={!guestValidation.valid}
                      />
                    </div>
                    {!guestValidation.valid && (
                      <p className="text-sm text-red-700" role="alert">
                        {guestValidation.error}
                      </p>
                    )}
                    <div className="flex gap-3 pt-4">
                      <button
                        onClick={back}
                        className="border-border h-11 rounded-full border px-5 text-sm"
                      >
                        Back
                      </button>
                      <button
                        onClick={next}
                        disabled={!guestValidation.valid}
                        className="bg-forest text-ivory h-11 rounded-full px-5 text-sm disabled:opacity-50"
                      >
                        Continue
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div>
                  <SectionHeading
                    title="Available rooms"
                    description={
                      hotel ? `${hotel.name} · ${checkIn} → ${checkOut}` : ""
                    }
                  />
                  <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
                    {availableRooms.length === 0 && (
                      <p className="text-muted">
                        No rooms match your criteria.
                      </p>
                    )}
                    {availableRooms.map((r) => (
                      <button
                        key={r.slug}
                        onClick={() => {
                          setSelectedRoom(r.slug);
                          next();
                        }}
                        className={`rounded-2xl border p-4 text-left ${selectedRoom === r.slug ? "border-forest bg-forest/5" : "border-border bg-surface"} hover:border-forest transition-colors`}
                      >
                        <div className="relative mb-3 h-40 overflow-hidden rounded-xl">
                          <Image
                            src={r.images[0]}
                            alt={r.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <h3 className="font-serif text-lg">{r.name}</h3>
                        <p className="text-muted text-sm">
                          {r.type} · {r.size} m² · up to {r.capacity} guests
                        </p>
                        <p className="mt-1 text-sm">
                          {formatCurrency(r.price)}/night
                        </p>
                      </button>
                    ))}
                  </div>
                  <div className="mt-6">
                    <button
                      onClick={back}
                      className="border-border h-11 rounded-full border px-5 text-sm"
                    >
                      Back
                    </button>
                  </div>
                </div>
              )}

              {step === 5 && selectedRoomObj && (
                <div className="max-w-lg">
                  <SectionHeading title="Room & rate" />
                  <div className="bg-surface border-border mt-6 rounded-2xl border p-6">
                    <h3 className="font-serif text-2xl">
                      {selectedRoomObj.name}
                    </h3>
                    <p className="text-muted mt-1 text-sm">
                      {selectedRoomObj.type} · {selectedRoomObj.bed} ·{" "}
                      {selectedRoomObj.view} view
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {selectedRoomObj.amenities.map((a) => (
                        <span
                          key={a}
                          className="bg-surface-2 rounded-full px-3 py-1 text-xs"
                        >
                          {a}
                        </span>
                      ))}
                    </div>
                    <div className="border-border mt-6 space-y-2 border-t pt-4 text-sm">
                      <div className="flex justify-between">
                        <span>
                          {formatCurrency(selectedRoomObj.price)} × {nights}{" "}
                          nights × {roomCount} room(s)
                        </span>
                        <span className="font-medium">
                          {formatCurrency(total)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-6 flex gap-3">
                    <button
                      onClick={back}
                      className="border-border h-11 rounded-full border px-5 text-sm"
                    >
                      Back
                    </button>
                    <button
                      onClick={next}
                      className="bg-forest text-ivory h-11 rounded-full px-5 text-sm"
                    >
                      Continue
                    </button>
                  </div>
                </div>
              )}

              {step === 6 && (
                <div className="max-w-lg">
                  <SectionHeading title="Booking summary" />
                  <div className="bg-surface border-border mt-6 space-y-3 rounded-2xl border p-6 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted">Property</span>
                      <span className="font-medium">{hotel?.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted">Room</span>
                      <span className="font-medium">
                        {selectedRoomObj?.name}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted">Dates</span>
                      <span className="font-medium">
                        {checkIn} → {checkOut} ({nights} nights)
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted">Guests</span>
                      <span className="font-medium">{guests}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted">Rooms</span>
                      <span className="font-medium">{roomCount}</span>
                    </div>
                    <div className="border-border flex justify-between border-t pt-3">
                      <span className="font-medium">Total</span>
                      <span className="font-serif text-xl">
                        {formatCurrency(total)}
                      </span>
                    </div>
                  </div>
                  <div className="mt-6 flex gap-3">
                    <button
                      onClick={back}
                      className="border-border h-11 rounded-full border px-5 text-sm"
                    >
                      Back
                    </button>
                    <button
                      onClick={next}
                      className="bg-forest text-ivory h-11 rounded-full px-5 text-sm"
                    >
                      Continue
                    </button>
                  </div>
                </div>
              )}

              {step === 7 && (
                <div className="max-w-md">
                  <SectionHeading title="Guest information" />
                  <div className="mt-6 space-y-4">
                    <div>
                      <label
                        htmlFor="guest-name"
                        className="text-muted text-sm"
                      >
                        Full name
                      </label>
                      <Input
                        id="guest-name"
                        placeholder="Full name"
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        required
                        aria-required="true"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="guest-email"
                        className="text-muted text-sm"
                      >
                        Email address
                      </label>
                      <Input
                        id="guest-email"
                        type="email"
                        placeholder="Email address"
                        value={guestEmail}
                        onChange={(e) => setGuestEmail(e.target.value)}
                        required
                        aria-required="true"
                      />
                    </div>
                    <div className="flex gap-3 pt-2">
                      <button
                        onClick={back}
                        className="border-border h-11 rounded-full border px-5 text-sm"
                      >
                        Back
                      </button>
                      <button
                        onClick={next}
                        disabled={!guestName || !guestEmail}
                        className="bg-forest text-ivory h-11 rounded-full px-5 text-sm disabled:opacity-50"
                      >
                        Continue
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {step === 8 && (
                <div className="max-w-md">
                  <SectionHeading title="Special requests" />
                  <div className="mt-6 space-y-4">
                    <div>
                      <label
                        htmlFor="special-requests"
                        className="text-muted text-sm"
                      >
                        Special requests
                      </label>
                      <Textarea
                        id="special-requests"
                        placeholder="Dietary needs, accessibility, celebrations..."
                        value={specialRequests}
                        onChange={(e) => setSpecialRequests(e.target.value)}
                        rows={5}
                      />
                    </div>
                    <div className="flex gap-3">
                      <button
                        onClick={back}
                        className="border-border h-11 rounded-full border px-5 text-sm"
                      >
                        Back
                      </button>
                      <button
                        onClick={next}
                        className="bg-forest text-ivory h-11 rounded-full px-5 text-sm"
                      >
                        Continue
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {step === 9 && (
                <div className="max-w-md">
                  <SectionHeading
                    title="Simulated payment"
                    description="No real payment is processed. Use any placeholder values."
                  />
                  <div className="mt-6 space-y-4">
                    <div>
                      <label
                        htmlFor="card-number"
                        className="text-muted text-sm"
                      >
                        Card number (demo)
                      </label>
                      <Input
                        id="card-number"
                        placeholder="Card number (demo)"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        inputMode="numeric"
                        aria-describedby="payment-demo-note"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor="card-expiry"
                          className="text-muted text-sm"
                        >
                          Expiry (demo)
                        </label>
                        <Input id="card-expiry" placeholder="MM/YY" />
                      </div>
                      <div>
                        <label
                          htmlFor="card-cvc"
                          className="text-muted text-sm"
                        >
                          CVC (demo)
                        </label>
                        <Input
                          id="card-cvc"
                          placeholder="CVC"
                          inputMode="numeric"
                        />
                      </div>
                    </div>
                    <p id="payment-demo-note" className="text-muted text-xs">
                      This is a portfolio demonstration. Do not enter real card
                      details.
                    </p>
                    <div className="flex gap-3 pt-2">
                      <button
                        onClick={back}
                        className="border-border h-11 rounded-full border px-5 text-sm"
                      >
                        Back
                      </button>
                      <button
                        onClick={submitBooking}
                        className="bg-forest text-ivory h-11 rounded-full px-5 text-sm"
                      >
                        Complete booking
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {step === 10 && (
                <div
                  className="mx-auto max-w-lg py-12 text-center"
                  role="status"
                  aria-live="polite"
                >
                  <div
                    className="bg-forest/10 text-forest mx-auto flex h-16 w-16 items-center justify-center rounded-full text-3xl"
                    aria-hidden="true"
                  >
                    ✓
                  </div>
                  <h2 className="mt-6 font-serif text-4xl">
                    Booking confirmed
                  </h2>
                  <p className="text-muted mt-2">
                    Confirmation {confirmationId}
                  </p>
                  <p className="text-muted mt-4 text-sm">
                    {hotel?.name} · {selectedRoomObj?.name} · {checkIn} →{" "}
                    {checkOut}
                  </p>
                  <p className="text-muted text-sm">
                    Total {formatCurrency(total)} (simulated)
                  </p>
                  <div className="mt-8 flex justify-center gap-3">
                    <Link
                      href="/guest"
                      className="bg-forest text-ivory h-11 rounded-full px-5 text-sm leading-[44px]"
                    >
                      View in guest portal
                    </Link>
                    <Link
                      href="/"
                      className="border-border h-11 rounded-full border px-5 text-sm leading-[44px]"
                    >
                      Home
                    </Link>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </Container>
      </main>
    </div>
  );
}
