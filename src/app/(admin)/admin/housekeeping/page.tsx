"use client";
import { useEffect, useState } from "react";
import { getHotel, getRoom } from "@/lib/data";
import type { RoomStatus } from "@/types";
import { SectionHeading } from "@/components/layout/section-heading";

export default function HousekeepingPage() {
  const [rooms, setRooms] = useState<RoomStatus[]>([]);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/rooms/status")
      .then((res) => res.json())
      .then((data: RoomStatus[]) => {
        if (!cancelled) setRooms(data);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  async function update(roomNumber: string, hotelSlug: string, status: string) {
    await fetch("/api/rooms/status", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ roomNumber, hotelSlug, status }),
    });
    const res = await fetch("/api/rooms/status");
    setRooms(await res.json());
  }

  return (
    <div>
      <SectionHeading
        title="Housekeeping dashboard"
        description="Room cleaning and maintenance statuses."
      />
      <div className="bg-surface border-border mt-8 overflow-hidden rounded-2xl border">
        <table className="w-full text-sm">
          <thead className="bg-surface-2 text-muted text-xs tracking-wider uppercase">
            <tr>
              <th className="p-4 text-left">Room</th>
              <th className="p-4 text-left">Property</th>
              <th className="p-4 text-left">Type</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {rooms.map((r) => (
              <tr
                key={`${r.hotelSlug}-${r.roomNumber}`}
                className="border-border border-t"
              >
                <td className="p-4">{r.roomNumber}</td>
                <td className="text-muted p-4">
                  {getHotel(r.hotelSlug)?.name}
                </td>
                <td className="text-muted p-4">{getRoom(r.roomSlug)?.name}</td>
                <td className="p-4">
                  <span className="bg-surface-2 border-border rounded-full border px-2 py-1 text-xs">
                    {r.status}
                  </span>
                </td>
                <td className="p-4">
                  <select
                    value={r.status}
                    onChange={(e) =>
                      update(r.roomNumber, r.hotelSlug, e.target.value)
                    }
                    className="border-border bg-surface h-9 rounded-lg border px-2 text-sm"
                    aria-label={`Status for room ${r.roomNumber}`}
                  >
                    <option>Clean</option>
                    <option>Dirty</option>
                    <option>Inspected</option>
                    <option>Maintenance</option>
                    <option>Occupied</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
