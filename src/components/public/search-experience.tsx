"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  Search as SearchIcon,
  SlidersHorizontal,
  X,
  ChevronDown,
  MapPin,
} from "lucide-react";
import { Container, Section } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  getAllHotels,
  buildSuggestions,
  searchHotels,
  sortHotels,
  propertyTypeOf,
  parseSearchParams,
  parseFilters,
  parseSort,
  type SearchParams,
  type SearchFilters,
  type SortKey,
  type Suggestion,
} from "@/lib/search";
import { destinations } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";
import { validateDates, validateGuests } from "@/lib/booking";

type Props = {
  initialParams: SearchParams;
  initialFilters: SearchFilters;
  initialSort: SortKey;
};

function buildUrl(
  params: SearchParams,
  filters: SearchFilters,
  sort: SortKey
): string {
  const sp = new URLSearchParams();
  if (params.destination) sp.set("destination", params.destination);
  if (params.checkIn) sp.set("checkIn", params.checkIn);
  if (params.checkOut) sp.set("checkOut", params.checkOut);
  sp.set("adults", String(params.adults));
  sp.set("rooms", String(params.rooms));
  if (params.children > 0) sp.set("children", String(params.children));
  if (filters.destinationSlug) sp.set("dest", filters.destinationSlug);
  if (filters.propertyType) sp.set("type", filters.propertyType);
  if (filters.amenity) sp.set("amenity", filters.amenity);
  if (filters.minPrice > 0) sp.set("minPrice", String(filters.minPrice));
  if (filters.maxPrice < 100000) sp.set("maxPrice", String(filters.maxPrice));
  if (sort !== "recommended") sp.set("sort", sort);
  return `/search?${sp.toString()}`;
}

export function SearchExperience({ initialParams }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();

  // URL is the source of truth for shareable state.
  const urlState = useMemo(() => {
    const sp: Record<string, string | undefined> = {};
    searchParams.forEach((v, k) => {
      sp[k] = v;
    });
    return {
      params: parseSearchParams(
        sp as Record<string, string | string[] | undefined>
      ),
      filters: parseFilters(
        sp as Record<string, string | string[] | undefined>
      ),
      sort: parseSort(sp as Record<string, string | string[] | undefined>),
    };
  }, [searchParams]);

  const params = urlState.params;
  const filters = urlState.filters;
  const sort = urlState.sort;

  // Local draft for the destination input so typing feels immediate.
  const [draftDestination, setDraftDestination] = useState(
    initialParams.destination
  );
  const [showFilters, setShowFilters] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeSuggestion, setActiveSuggestion] = useState(-1);

  // Keep draft in sync when URL changes (e.g. back/forward, suggestion click).
  const [lastUrlDestination, setLastUrlDestination] = useState(
    initialParams.destination
  );
  if (lastUrlDestination !== params.destination) {
    setLastUrlDestination(params.destination);
    setDraftDestination(params.destination);
  }

  const inputRef = useRef<HTMLInputElement>(null);
  const suggestionBoxRef = useRef<HTMLDivElement>(null);
  const allHotels = useMemo(() => getAllHotels(), []);
  const allAmenities = useMemo(() => {
    const set = new Set<string>();
    allHotels.forEach((h) => h.amenities.forEach((a) => set.add(a)));
    return [...set].sort();
  }, [allHotels]);
  const allPropertyTypes = useMemo(() => {
    const set = new Set<string>();
    allHotels.forEach((h) => set.add(propertyTypeOf(h)));
    return [...set].sort();
  }, [allHotels]);

  const dateValidation = useMemo(
    () => validateDates(params.checkIn, params.checkOut),
    [params.checkIn, params.checkOut]
  );
  const guestValidation = useMemo(
    () => validateGuests(params.adults, params.rooms),
    [params.adults, params.rooms]
  );
  const dateError =
    params.checkIn || params.checkOut
      ? dateValidation.valid
        ? undefined
        : dateValidation.error
      : undefined;
  const guestError = guestValidation.valid ? undefined : guestValidation.error;

  const suggestions = useMemo(
    () => buildSuggestions(draftDestination),
    [draftDestination]
  );

  // Close suggestions on outside click
  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (
        suggestionBoxRef.current &&
        !suggestionBoxRef.current.contains(e.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(e.target as Node)
      ) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  const results = useMemo(() => {
    const filtered = searchHotels(allHotels, draftDestination, filters);
    return sortHotels(filtered, sort);
  }, [allHotels, draftDestination, filters, sort]);

  const hasActiveFilters =
    !!filters.destinationSlug ||
    !!filters.propertyType ||
    !!filters.amenity ||
    filters.minPrice > 0 ||
    filters.maxPrice < 100000;

  const applyParams = useCallback(
    (
      nextParams: SearchParams,
      nextFilters: SearchFilters,
      nextSort: SortKey
    ) => {
      router.replace(buildUrl(nextParams, nextFilters, nextSort), {
        scroll: false,
      });
    },
    [router]
  );

  function updateParam<K extends keyof SearchParams>(
    key: K,
    value: SearchParams[K]
  ) {
    const next = { ...params, [key]: value, destination: draftDestination };
    applyParams(next, filters, sort);
  }

  function updateFilter<K extends keyof SearchFilters>(
    key: K,
    value: SearchFilters[K]
  ) {
    const next = { ...filters, [key]: value };
    applyParams({ ...params, destination: draftDestination }, next, sort);
  }

  function updateSort(next: SortKey) {
    applyParams({ ...params, destination: draftDestination }, filters, next);
  }

  function clearFilters() {
    const next: SearchFilters = {
      destinationSlug: "",
      propertyType: "",
      amenity: "",
      minPrice: 0,
      maxPrice: 100000,
    };
    applyParams({ ...params, destination: draftDestination }, next, sort);
  }

  function selectSuggestion(s: Suggestion) {
    setDraftDestination(s.value);
    setShowSuggestions(false);
    setActiveSuggestion(-1);
    const next = { ...params, destination: s.value };
    applyParams(next, filters, sort);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (!showSuggestions) {
      if (e.key === "ArrowDown") {
        setShowSuggestions(true);
      }
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveSuggestion((i) => Math.min(i + 1, suggestions.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveSuggestion((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (activeSuggestion >= 0 && suggestions[activeSuggestion]) {
        selectSuggestion(suggestions[activeSuggestion]);
      } else {
        setShowSuggestions(false);
      }
    } else if (e.key === "Escape") {
      setShowSuggestions(false);
      setActiveSuggestion(-1);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setShowSuggestions(false);
    const next = { ...params, destination: draftDestination };
    applyParams(next, filters, sort);
  }

  return (
    <>
      <section className="bg-surface-2 border-border border-b">
        <Container className="py-10">
          <SectionHeading
            as="h1"
            eyebrow="Search"
            title="Find your stay"
            description="Search by destination, city, region, landmark or property."
          />
          <form
            onSubmit={handleSubmit}
            className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-5"
            role="search"
            aria-label="Hotel search"
          >
            <div className="relative lg:col-span-2">
              <label
                htmlFor="search-destination"
                className="text-muted text-xs tracking-wider uppercase"
              >
                Destination / Place
              </label>
              <div className="border-border bg-surface mt-1 flex items-center rounded-xl border px-3">
                <SearchIcon className="text-muted h-4 w-4" aria-hidden="true" />
                <input
                  ref={inputRef}
                  id="search-destination"
                  type="text"
                  value={draftDestination}
                  onChange={(e) => {
                    setDraftDestination(e.target.value);
                    setShowSuggestions(true);
                    setActiveSuggestion(-1);
                  }}
                  onFocus={() => setShowSuggestions(true)}
                  onKeyDown={handleKeyDown}
                  placeholder="Maldives, Kyoto, Amalfi…"
                  autoComplete="off"
                  aria-autocomplete="list"
                  aria-controls={
                    showSuggestions && suggestions.length > 0
                      ? "search-suggestions"
                      : undefined
                  }
                  aria-activedescendant={
                    activeSuggestion >= 0
                      ? `suggestion-${activeSuggestion}`
                      : undefined
                  }
                  className="h-11 w-full bg-transparent px-2 text-sm focus:outline-none"
                />
                {draftDestination && (
                  <button
                    type="button"
                    onClick={() => {
                      setDraftDestination("");
                      setShowSuggestions(true);
                    }}
                    aria-label="Clear destination"
                    className="text-muted hover:text-foreground"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
              {showSuggestions && suggestions.length > 0 && (
                <div
                  ref={suggestionBoxRef}
                  id="search-suggestions"
                  role="listbox"
                  className="bg-surface border-border absolute z-20 mt-2 max-h-72 w-full overflow-auto rounded-xl border shadow-lg"
                >
                  {suggestions.map((s, i) => (
                    <button
                      key={`${s.type}-${s.value}-${i}`}
                      id={`suggestion-${i}`}
                      role="option"
                      aria-selected={i === activeSuggestion}
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => selectSuggestion(s)}
                      className={`flex w-full items-start gap-3 px-4 py-3 text-left text-sm ${
                        i === activeSuggestion
                          ? "bg-forest/10"
                          : "hover:bg-surface-2"
                      }`}
                    >
                      <MapPin
                        className="text-champagne mt-0.5 h-4 w-4"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-medium">{s.label}</p>
                        <p className="text-muted text-xs">{s.sublabel}</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div>
              <label
                htmlFor="search-checkin"
                className="text-muted text-xs tracking-wider uppercase"
              >
                Check-in
              </label>
              <input
                id="search-checkin"
                type="date"
                value={params.checkIn}
                onChange={(e) => updateParam("checkIn", e.target.value)}
                className="border-border bg-surface mt-1 h-11 w-full rounded-xl border px-3 text-sm focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="search-checkout"
                className="text-muted text-xs tracking-wider uppercase"
              >
                Check-out
              </label>
              <input
                id="search-checkout"
                type="date"
                value={params.checkOut}
                onChange={(e) => updateParam("checkOut", e.target.value)}
                className="border-border bg-surface mt-1 h-11 w-full rounded-xl border px-3 text-sm focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label
                  htmlFor="search-adults"
                  className="text-muted text-xs tracking-wider uppercase"
                >
                  Guests
                </label>
                <input
                  id="search-adults"
                  type="number"
                  min={1}
                  max={12}
                  value={params.adults}
                  onChange={(e) =>
                    updateParam("adults", Number(e.target.value) || 1)
                  }
                  className="border-border bg-surface mt-1 h-11 w-full rounded-xl border px-3 text-sm focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="search-rooms"
                  className="text-muted text-xs tracking-wider uppercase"
                >
                  Rooms
                </label>
                <input
                  id="search-rooms"
                  type="number"
                  min={1}
                  max={8}
                  value={params.rooms}
                  onChange={(e) =>
                    updateParam("rooms", Number(e.target.value) || 1)
                  }
                  className="border-border bg-surface mt-1 h-11 w-full rounded-xl border px-3 text-sm focus:outline-none"
                />
              </div>
            </div>
            <div className="flex items-end">
              <Button type="submit" className="h-11 w-full">
                Search stays
              </Button>
            </div>
          </form>

          {(dateError || guestError) && (
            <p className="mt-3 text-sm text-red-700" role="alert">
              {dateError || guestError}
            </p>
          )}
        </Container>
      </section>

      <Section>
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-muted text-sm">
              {results.length} {results.length === 1 ? "stay" : "stays"} found
              {params.destination ? (
                <>
                  {" "}
                  for{" "}
                  <span className="text-foreground font-medium">
                    {params.destination}
                  </span>
                </>
              ) : null}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowFilters((v) => !v)}
                className="border-border bg-surface inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm"
                aria-expanded={showFilters}
              >
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                Filters
                {hasActiveFilters && (
                  <span className="bg-forest text-ivory ml-1 rounded-full px-2 text-xs">
                    active
                  </span>
                )}
              </button>
              <div className="relative">
                <select
                  value={sort}
                  onChange={(e) => updateSort(e.target.value as SortKey)}
                  aria-label="Sort results"
                  className="border-border bg-surface h-10 rounded-full border px-4 pr-8 text-sm"
                >
                  <option value="recommended">Recommended</option>
                  <option value="price-asc">Price: low to high</option>
                  <option value="price-desc">Price: high to low</option>
                  <option value="name">Name A–Z</option>
                </select>
                <ChevronDown className="text-muted pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2" />
              </div>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-muted text-sm underline"
                >
                  Clear all
                </button>
              )}
            </div>
          </div>

          {showFilters && (
            <Card className="mt-4 p-5">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
                <div>
                  <label
                    htmlFor="filter-destination"
                    className="text-muted text-xs tracking-wider uppercase"
                  >
                    Destination
                  </label>
                  <select
                    id="filter-destination"
                    value={filters.destinationSlug}
                    onChange={(e) =>
                      updateFilter("destinationSlug", e.target.value)
                    }
                    className="border-border bg-surface mt-1 h-10 w-full rounded-xl border px-3 text-sm"
                  >
                    <option value="">All destinations</option>
                    {destinations.map((d) => (
                      <option key={d.slug} value={d.slug}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="filter-type"
                    className="text-muted text-xs tracking-wider uppercase"
                  >
                    Property type
                  </label>
                  <select
                    id="filter-type"
                    value={filters.propertyType}
                    onChange={(e) =>
                      updateFilter("propertyType", e.target.value)
                    }
                    className="border-border bg-surface mt-1 h-10 w-full rounded-xl border px-3 text-sm"
                  >
                    <option value="">All types</option>
                    {allPropertyTypes.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="filter-amenity"
                    className="text-muted text-xs tracking-wider uppercase"
                  >
                    Amenity
                  </label>
                  <select
                    id="filter-amenity"
                    value={filters.amenity}
                    onChange={(e) => updateFilter("amenity", e.target.value)}
                    className="border-border bg-surface mt-1 h-10 w-full rounded-xl border px-3 text-sm"
                  >
                    <option value="">All amenities</option>
                    {allAmenities.map((a) => (
                      <option key={a} value={a}>
                        {a}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-muted text-xs tracking-wider uppercase">
                    Price range (USD)
                  </label>
                  <div className="mt-1 flex items-center gap-2">
                    <input
                      type="number"
                      min={0}
                      value={filters.minPrice || ""}
                      onChange={(e) =>
                        updateFilter("minPrice", Number(e.target.value) || 0)
                      }
                      placeholder="Min"
                      className="border-border bg-surface h-10 w-full rounded-xl border px-3 text-sm"
                    />
                    <input
                      type="number"
                      min={0}
                      value={filters.maxPrice >= 100000 ? "" : filters.maxPrice}
                      onChange={(e) =>
                        updateFilter(
                          "maxPrice",
                          e.target.value ? Number(e.target.value) : 100000
                        )
                      }
                      placeholder="Max"
                      className="border-border bg-surface h-10 w-full rounded-xl border px-3 text-sm"
                    />
                  </div>
                </div>
              </div>
            </Card>
          )}

          {results.length === 0 ? (
            <div className="mt-12 rounded-2xl border border-dashed p-10 text-center">
              <p className="font-serif text-2xl">No stays found</p>
              <p className="text-muted mt-2 text-sm">
                Try a different destination, remove filters, or broaden your
                search.
              </p>
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="bg-forest text-ivory mt-6 inline-flex h-11 items-center justify-center rounded-full px-6 text-sm"
                >
                  Clear all filters
                </button>
              )}
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {results.map((h) => {
                const dest = destinations.find(
                  (d) => d.slug === h.destinationSlug
                );
                return (
                  <Link
                    key={h.slug}
                    href={`/hotels/${h.slug}`}
                    className="group bg-surface border-border block overflow-hidden rounded-2xl border transition-shadow hover:shadow-lg"
                  >
                    <div className="relative h-56">
                      <Image
                        src={h.images[0]}
                        alt={h.name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      {h.featured && (
                        <span className="bg-champagne/90 text-midnight absolute top-4 left-4 rounded-full px-3 py-1 text-xs font-medium">
                          Featured
                        </span>
                      )}
                    </div>
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-2">
                        <h2 className="font-serif text-xl">{h.name}</h2>
                        <span className="text-muted text-xs">★ {h.rating}</span>
                      </div>
                      <p className="text-muted mt-1 flex items-center gap-1 text-sm">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {h.location}
                      </p>
                      <p className="text-muted mt-2 line-clamp-2 text-sm">
                        {h.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {h.amenities.slice(0, 3).map((a) => (
                          <span
                            key={a}
                            className="bg-surface-2 rounded-full px-2.5 py-1 text-xs"
                          >
                            {a}
                          </span>
                        ))}
                      </div>
                      <div className="border-border mt-4 flex items-center justify-between border-t pt-4">
                        <span className="text-muted text-xs">
                          {dest?.name ?? h.region}
                        </span>
                        <span className="font-medium">
                          From {formatCurrency(h.priceFrom)}
                          <span className="text-muted text-xs font-normal">
                            {" "}
                            /night
                          </span>
                        </span>
                      </div>
                      <div className="mt-3">
                        <span className="text-forest text-sm font-medium group-hover:underline">
                          View property →
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}
