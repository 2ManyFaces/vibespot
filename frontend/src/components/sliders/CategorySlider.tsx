"use client";

import { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import PlaceCard from "@/components/cards/PlaceCard";

export default function CategorySlider({ category, places }: { category: string, places: any[] }) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(false);

  const checkScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setShowLeft(scrollLeft > 0);
      setShowRight(scrollLeft < scrollWidth - clientWidth - 1);
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener("resize", checkScroll);
    return () => window.removeEventListener("resize", checkScroll);
  }, [places]);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const scrollAmount = container.clientWidth * 0.9;
      container.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="w-full space-y-4">
      <div className="flex items-baseline gap-3">
        <h2 className="text-2xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
          {category}
        </h2>
        <span className="text-sm tabular-nums" style={{ color: 'var(--text-muted)' }}>
          {places.length} {places.length === 1 ? 'place' : 'places'}
        </span>
      </div>

      <div className="relative group/slider">
        {showLeft && (
          <button
            onClick={() => scroll("left")}
            className="hidden sm:flex absolute left-2 top-1/2 -translate-y-1/2 z-10 h-10 w-10 items-center justify-center rounded-full border shadow-md opacity-0 group-hover/slider:opacity-100 focus-visible:opacity-100 hover:border-[var(--accent-brand)] lg:-translate-x-3 lg:left-0" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)', color: 'var(--text-primary)', transition: 'opacity 160ms var(--ease-out), border-color 160ms var(--ease-out)' }}
            aria-label="Scroll left"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}
        
        {showRight && (
          <button
            onClick={() => scroll("right")}
            className="hidden sm:flex absolute right-2 top-1/2 -translate-y-1/2 z-10 h-10 w-10 items-center justify-center rounded-full border shadow-md opacity-0 group-hover/slider:opacity-100 focus-visible:opacity-100 hover:border-[var(--accent-brand)] lg:translate-x-3 lg:right-0" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)', color: 'var(--text-primary)', transition: 'opacity 160ms var(--ease-out), border-color 160ms var(--ease-out)' }}
            aria-label="Scroll right"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}

        <div
          ref={scrollContainerRef}
          onScroll={checkScroll}
          className="flex gap-4 sm:gap-6 overflow-x-auto pb-4 hide-scrollbar snap-x snap-mandatory"
        >
          {places.map((place: any) => (
            <div 
              key={place.id} 
              className="flex-none snap-start w-[84%] sm:w-[calc(50%-12px)] lg:w-[calc(33.3333%-16px)]"
            >
              <PlaceCard place={place} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

