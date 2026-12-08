export type Image = { src: string; alt: string };

export type Hotel = {
  slug: string;
  name: string;
  tagline: string;
  location: string;
  country: string;
  region: string;
  description: string;
  longDescription: string;
  images: string[];
  amenities: string[];
  rating: number;
  reviewCount: number;
  priceFrom: number;
  featured: boolean;
  destinationSlug: string;
  rooms: string[]; // room slugs
};

export type Destination = {
  slug: string;
  name: string;
  country: string;
  region: string;
  description: string;
  longDescription: string;
  image: string;
  hotels: string[]; // hotel slugs
  highlights: string[];
};

export type Room = {
  slug: string;
  name: string;
  hotelSlug: string;
  type: string;
  description: string;
  longDescription: string;
  images: string[];
  size: number; // sqm
  capacity: number;
  bed: string;
  view: string;
  amenities: string[];
  price: number;
  featured: boolean;
};

export type Dining = {
  slug: string;
  name: string;
  hotelSlug: string;
  cuisine: string;
  description: string;
  image: string;
  hours: string;
  dressCode: string;
  chef: string;
};

export type Spa = {
  slug: string;
  name: string;
  hotelSlug: string;
  description: string;
  image: string;
  treatments: string[];
};

export type Experience = {
  slug: string;
  name: string;
  category: string;
  description: string;
  image: string;
  duration: string;
  price: number;
  hotelSlug?: string;
};

export type Offer = {
  slug: string;
  title: string;
  description: string;
  image: string;
  discount: string;
  validUntil: string;
  code: string;
  hotelSlug?: string;
};

export type JournalPost = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  date: string;
  category: string;
};

export type Guest = {
  id: string;
  name: string;
  email: string;
  phone: string;
  tier: "Member" | "Silver" | "Gold" | "Platinum";
  preferences: string[];
  reservations: string[]; // reservation ids
};

export type Reservation = {
  id: string;
  guestId: string;
  guestName: string;
  hotelSlug: string;
  roomSlug: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  rooms: number;
  status: "Confirmed" | "CheckedIn" | "CheckedOut" | "Cancelled";
  total: number;
  specialRequests: string;
  createdAt: string;
};

export type Staff = {
  id: string;
  name: string;
  role: "Manager" | "Reception" | "Housekeeping" | "Concierge" | "F&B" | "Spa";
  hotelSlug: string;
  email: string;
  phone: string;
  status: "Active" | "Off duty";
};

export type RoomStatus = {
  roomNumber: string;
  hotelSlug: string;
  roomSlug: string;
  status: "Clean" | "Dirty" | "Inspected" | "Maintenance" | "Occupied";
  lastCleaned: string;
};

export type ConciergeRequest = {
  id: string;
  guestId?: string;
  guestName: string;
  hotelSlug: string;
  type: "Dining" | "Spa" | "Experience" | "Transport" | "Other";
  title: string;
  details: string;
  status: "New" | "InProgress" | "Completed" | "Cancelled";
  createdAt: string;
  updatedAt: string;
};
