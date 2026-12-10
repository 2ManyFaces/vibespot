import { API_URL } from '@/lib/api';
import CompactFilters from "@/components/filters/CompactFilters";
import CategorySlider from "@/components/sliders/CategorySlider";
import { Suspense } from "react";
import PageHeader from "@/components/shared/PageHeader";
import EmptyState from "@/components/shared/EmptyState";

async function getPlaces(searchParams: any) {
  try {
    const query = new URLSearchParams(searchParams).toString();
    const res = await fetch(`${API_URL}/places?${query}`, { 
      cache: 'no-store' 
    });
    
    if (!res.ok) {
      throw new Error('Failed to fetch data');
    }
    
    return res.json();
  } catch (error) {
    console.error(error);
    return { data: [] };
  }
}

export default async function PlacesPage({ searchParams }: { searchParams: Promise<any> }) {
  const resolvedParams = await searchParams;
  const { data: places } = await getPlaces(resolvedParams);

  return (
    <div className="mx-auto min-h-screen max-w-7xl space-y-6 sm:space-y-8 px-4 pb-16 sm:pb-20 pt-6 sm:px-6 sm:pt-10 lg:px-8 lg:pt-14">
      <PageHeader title="Explore places" sub="Spots across Dhaka that locals actually go to." />

      <div>
        <Suspense fallback={<div className="h-12 rounded-full bg-[var(--bg-elevated)]" />}>
          <CompactFilters type="places" />
        </Suspense>
      </div>
        
      <div className="w-full min-w-0">
        {places && places.length > 0 ? (
          <div className="flex flex-col gap-10 sm:gap-14">
            {Object.entries(
              places.reduce((acc: any, place: any) => {
                if (!acc[place.category]) acc[place.category] = [];
                acc[place.category].push(place);
                return acc;
              }, {})
            ).map(([category, catPlaces]: [string, any]) => (
              <CategorySlider key={category} category={category} places={catPlaces} />
            ))}
          </div>
        ) : (
          <EmptyState title="No places found" body="Try a different search or clear a filter." href="/places" cta="Clear filters" />
        )}
      </div>
    </div>
  );
}

