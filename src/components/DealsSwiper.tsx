"use client";

import { useRef, useState, useCallback } from "react";
import { StoreWithDistance } from "@/types";

const CATEGORY_ICONS: Record<string, string> = {
  Pizza: "🍕",
  Indian: "🍛",
  Japanese: "🍱",
  Burgers: "🍔",
  Healthy: "🥗",
  Mexican: "🌮",
};

export default function DealsSwiper({ stores }: { stores: StoreWithDistance[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const dragStart = useRef({ x: 0, scrollLeft: 0 });

  const updateArrows = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  }, []);

  function onPointerDown(e: React.PointerEvent) {
    const el = trackRef.current;
    if (!el) return;
    setIsDragging(true);
    dragStart.current = { x: e.clientX, scrollLeft: el.scrollLeft };
    el.setPointerCapture(e.pointerId);
  }

  function onPointerMove(e: React.PointerEvent) {
    if (!isDragging || !trackRef.current) return;
    const dx = e.clientX - dragStart.current.x;
    trackRef.current.scrollLeft = dragStart.current.scrollLeft - dx;
    updateArrows();
  }

  function onPointerUp() {
    setIsDragging(false);
  }

  function scroll(dir: "left" | "right") {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === "left" ? -280 : 280, behavior: "smooth" });
    setTimeout(updateArrows, 350);
  }

  return (
    <div className="relative">
      {/* Left arrow */}
      {canScrollLeft && (
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 z-10 w-9 h-9 rounded-full bg-white shadow-lg border border-gray-100 flex items-center justify-center hover:bg-orange-50 hover:border-orange-200 transition-colors"
          aria-label="Scroll left"
        >
          <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      )}

      {/* Right arrow */}
      {canScrollRight && (
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 z-10 w-9 h-9 rounded-full bg-white shadow-lg border border-gray-100 flex items-center justify-center hover:bg-orange-50 hover:border-orange-200 transition-colors"
          aria-label="Scroll right"
        >
          <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      )}

      {/* Scrollable track */}
      <div
        ref={trackRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onScroll={updateArrows}
        className={`flex gap-3 overflow-x-auto pb-2 scrollbar-hide scroll-smooth select-none ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        style={{ scrollSnapType: "x mandatory" }}
      >
        {stores.map((store) => (
          <a
            key={store.id}
            href={store.storeUrl}
            target="_blank"
            rel="noopener noreferrer"
            draggable={false}
            onClick={(e) => {
              // Prevent navigation when user was dragging
              if (Math.abs(dragStart.current.scrollLeft - (trackRef.current?.scrollLeft ?? 0)) > 4) {
                e.preventDefault();
              }
            }}
            className="group shrink-0 flex items-center gap-3 bg-white rounded-2xl px-4 py-3.5 shadow-sm ring-1 ring-black/5 hover:ring-orange-300 hover:shadow-md transition-all"
            style={{ width: 260, scrollSnapAlign: "start" }}
          >
            <div className="w-11 h-11 rounded-xl bg-orange-50 flex items-center justify-center shrink-0 text-xl">
              {CATEGORY_ICONS[store.category] ?? "🍽️"}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-gray-900 truncate group-hover:text-orange-500 transition-colors">
                {store.name}
              </p>
              <p className="text-xs text-orange-500 font-semibold mt-0.5 truncate">
                {store.offers[0].label}
              </p>
              <p className="text-xs text-gray-400 mt-0.5">{store.deliveryTime}</p>
            </div>
            <svg
              className="w-4 h-4 text-gray-300 group-hover:text-orange-400 shrink-0 transition-colors"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        ))}
      </div>
    </div>
  );
}
