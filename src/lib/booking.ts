export function nightsBetween(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 0;
  const a = new Date(checkIn);
  const b = new Date(checkOut);
  if (isNaN(a.getTime()) || isNaN(b.getTime())) return 0;
  return Math.round((b.getTime() - a.getTime()) / 86400000);
}

export function validateDates(
  checkIn: string,
  checkOut: string
): { valid: boolean; nights: number; error?: string } {
  const nights = nightsBetween(checkIn, checkOut);
  if (!checkIn || !checkOut)
    return { valid: false, nights: 0, error: "Both dates required" };
  if (nights <= 0)
    return { valid: false, nights, error: "Check-out must be after check-in" };
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (new Date(checkIn) < today)
    return { valid: false, nights, error: "Check-in cannot be in the past" };
  return { valid: true, nights };
}

export function validateGuests(
  guests: number,
  rooms: number
): { valid: boolean; error?: string } {
  if (!Number.isInteger(guests) || guests < 1)
    return { valid: false, error: "At least 1 guest required" };
  if (guests > 12) return { valid: false, error: "Maximum 12 guests" };
  if (!Number.isInteger(rooms) || rooms < 1)
    return { valid: false, error: "At least 1 room required" };
  if (rooms > 4) return { valid: false, error: "Maximum 4 rooms" };
  if (guests > rooms * 4)
    return { valid: false, error: "Too many guests for selected rooms" };
  return { valid: true };
}

export function roomFitsCapacity(
  roomCapacity: number,
  guests: number,
  rooms: number
): boolean {
  const perRoom = Math.ceil(guests / rooms);
  return roomCapacity >= perRoom;
}

export function calculateTotal(
  pricePerNight: number,
  nights: number,
  roomCount: number
): number {
  if (nights <= 0 || roomCount <= 0) return 0;
  return pricePerNight * nights * roomCount;
}

export function validateGuestDetails(
  name: string,
  email: string
): { valid: boolean; error?: string } {
  if (!name.trim()) return { valid: false, error: "Name required" };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return { valid: false, error: "Valid email required" };
  return { valid: true };
}
