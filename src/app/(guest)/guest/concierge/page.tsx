"use client";
import { useState } from "react";
import { SectionHeading } from "@/components/layout/section-heading";
import { Input, Textarea } from "@/components/ui/input";
import type { ConciergeRequest } from "@/types";

export default function ConciergePage() {
  const [type, setType] = useState("Dining");
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">(
    "idle"
  );
  const [requests, setRequests] = useState<ConciergeRequest[]>([]);
  const [loaded, setLoaded] = useState(false);

  async function load() {
    const res = await fetch("/api/concierge");
    const data = await res.json();
    setRequests(data.filter((r: ConciergeRequest) => r.guestId === "g-001"));
    setLoaded(true);
  }
  if (!loaded && typeof window !== "undefined") load();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    const res = await fetch("/api/concierge", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type,
        title,
        details,
        guestName: "Eleanor Whitfield",
        guestId: "g-001",
        hotelSlug: "villa-serena-amalfi",
      }),
    });
    if (res.ok) {
      setStatus("done");
      setTitle("");
      setDetails("");
      load();
    } else setStatus("error");
  }

  return (
    <div>
      <SectionHeading
        as="h1"
        title="Concierge requests"
        description="Dining, spa, experiences and transport."
      />
      <form
        onSubmit={submit}
        className="bg-surface border-border mt-8 max-w-lg space-y-4 rounded-2xl border p-6"
      >
        <div>
          <label htmlFor="concierge-type" className="text-muted text-sm">
            Type
          </label>
          <select
            id="concierge-type"
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="border-border bg-surface mt-1 h-11 w-full rounded-xl border px-4 text-sm"
            aria-label="Request type"
          >
            <option>Dining</option>
            <option>Spa</option>
            <option>Experience</option>
            <option>Transport</option>
            <option>Other</option>
          </select>
        </div>
        <div>
          <label htmlFor="concierge-title" className="text-muted text-sm">
            Request title
          </label>
          <Input
            id="concierge-title"
            placeholder="Request title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            aria-required="true"
          />
        </div>
        <div>
          <label htmlFor="concierge-details" className="text-muted text-sm">
            Details
          </label>
          <Textarea
            id="concierge-details"
            placeholder="Details"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            rows={4}
          />
        </div>
        <button
          type="submit"
          className="bg-forest text-ivory h-11 rounded-full px-6 text-sm"
        >
          {status === "sending" ? "Sending..." : "Submit request"}
        </button>
        {status === "done" && (
          <p className="text-forest text-sm">
            Request submitted. Staff will see it in the management dashboard.
          </p>
        )}
      </form>

      <h2 className="mt-10 mb-4 font-serif text-2xl">Your requests</h2>
      <div className="space-y-3">
        {requests.map((r) => (
          <div
            key={r.id}
            className="bg-surface border-border flex items-center justify-between rounded-2xl border p-4"
          >
            <div>
              <p className="font-medium">{r.title}</p>
              <p className="text-muted text-sm">
                {r.type} · {r.details}
              </p>
            </div>
            <span className="bg-surface-2 border-border rounded-full border px-3 py-1 text-xs">
              {r.status}
            </span>
          </div>
        ))}
        {requests.length === 0 && (
          <p className="text-muted text-sm">No requests yet.</p>
        )}
      </div>
    </div>
  );
}
