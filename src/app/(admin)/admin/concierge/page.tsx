"use client";
import { useEffect, useState } from "react";
import { SectionHeading } from "@/components/layout/section-heading";
import { getHotel } from "@/lib/data";
import type { ConciergeRequest } from "@/types";

export default function AdminConcierge() {
  const [requests, setRequests] = useState<ConciergeRequest[]>([]);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/concierge")
      .then((res) => res.json())
      .then((data: ConciergeRequest[]) => {
        if (!cancelled) setRequests(data);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  async function update(id: string, status: string) {
    await fetch("/api/concierge", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    const res = await fetch("/api/concierge");
    setRequests(await res.json());
  }

  return (
    <div>
      <SectionHeading
        title="Concierge & service requests"
        description="Guest requests flow here in real time (demo)."
      />
      <div className="mt-8 space-y-3">
        {requests.map((r) => (
          <div
            key={r.id}
            className="bg-surface border-border flex items-center justify-between gap-4 rounded-2xl border p-4"
          >
            <div>
              <p className="font-medium">{r.title}</p>
              <p className="text-muted text-sm">
                {r.guestName} · {r.type} · {getHotel(r.hotelSlug)?.name}
              </p>
              <p className="text-muted mt-1 text-xs">{r.details}</p>
            </div>
            <select
              value={r.status}
              onChange={(e) => update(r.id, e.target.value)}
              className="border-border bg-surface h-9 rounded-lg border px-2 text-sm"
              aria-label={`Status for ${r.title}`}
            >
              <option>New</option>
              <option>InProgress</option>
              <option>Completed</option>
              <option>Cancelled</option>
            </select>
          </div>
        ))}
        {requests.length === 0 && <p className="text-muted">No requests.</p>}
      </div>
    </div>
  );
}
