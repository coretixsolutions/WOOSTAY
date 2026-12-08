import { Suspense } from "react";
import { SearchExperience } from "@/components/public/search-experience";
import { parseSearchParams, parseFilters, parseSort } from "@/lib/search";

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function SearchPage({ searchParams }: PageProps) {
  const sp = await searchParams;
  const params = parseSearchParams(sp);
  const filters = parseFilters(sp);
  const sort = parseSort(sp);
  return (
    <Suspense
      fallback={<div className="p-10 text-center">Loading search…</div>}
    >
      <SearchExperience
        initialParams={params}
        initialFilters={filters}
        initialSort={sort}
      />
    </Suspense>
  );
}
