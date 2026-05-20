"use client";

import { useState, useMemo } from "react";
import { StoreWithDistance } from "@/types";
import StoreCard from "./StoreCard";
import DealsSwiper from "./DealsSwiper";

const CATEGORIES = [
  { label: "All", icon: "🍽️" },
  { label: "Pizza", icon: "🍕" },
  { label: "Indian", icon: "🍛" },
  { label: "Japanese", icon: "🍱" },
  { label: "Burgers", icon: "🍔" },
  { label: "Healthy", icon: "🥗" },
  { label: "Mexican", icon: "🌮" },
];

interface Props {
  stores: StoreWithDistance[];
  label: string;
  hasSearch: boolean;
  error?: string;
}

export default function StoresSection({ stores, label, hasSearch, error }: Props) {
  const [activeCategory, setActiveCategory] = useState("All");

  const dealsStores = useMemo(
    () => stores.filter((s) => s.offers.length > 0 && s.isOpen),
    [stores]
  );

  const filtered = useMemo(
    () =>
      activeCategory === "All"
        ? stores
        : stores.filter((s) => s.category === activeCategory),
    [stores, activeCategory]
  );

  return (
    <>
      {/* ── Hot Deals ── */}
      {dealsStores.length > 0 && (
        <section className="bg-gradient-to-r from-orange-50 to-amber-50 border-b border-orange-100 py-5">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-base font-bold text-gray-900">🔥 Hot Deals</span>
              <span className="text-xs font-semibold text-orange-500 bg-orange-100 px-2.5 py-0.5 rounded-full">
                Limited time
              </span>
            </div>
            <DealsSwiper stores={dealsStores} />
          </div>
        </section>
      )}

      {/* ── Category pills ── */}
      <div className="bg-white border-b border-gray-100 shadow-sm sticky top-16 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex gap-2 py-3 overflow-x-auto scrollbar-hide">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.label;
              const count =
                cat.label === "All"
                  ? stores.length
                  : stores.filter((s) => s.category === cat.label).length;
              const disabled = count === 0 && cat.label !== "All";
              return (
                <button
                  key={cat.label}
                  onClick={() => !disabled && setActiveCategory(cat.label)}
                  disabled={disabled}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 disabled:opacity-40 disabled:cursor-not-allowed ${
                    isActive
                      ? "bg-orange-500 text-white shadow-md shadow-orange-200"
                      : "bg-gray-100 text-gray-600 hover:bg-orange-100 hover:text-orange-600"
                  }`}
                >
                  <span>{cat.icon}</span>
                  {cat.label}
                  {!disabled && (
                    <span className={`text-xs font-bold ${isActive ? "text-orange-200" : "text-gray-400"}`}>
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Results ── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {error && (
          <div className="mb-6 flex items-start gap-3 bg-amber-50 border border-amber-200 text-amber-800 rounded-2xl px-4 py-3 text-sm">
            <svg className="w-4 h-4 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            {error}
          </div>
        )}

        {/* Result header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              {activeCategory === "All" ? label : `${activeCategory} near you`}
            </h2>
            <p className="text-sm text-gray-400 mt-0.5">
              {filtered.length} restaurant{filtered.length !== 1 ? "s" : ""}
              {hasSearch ? " · sorted by distance" : ""}
            </p>
          </div>
          {hasSearch && (
            <a
              href="/"
              className="text-sm text-orange-500 hover:text-orange-600 font-medium flex items-center gap-1"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
              Clear
            </a>
          )}
        </div>

        {/* Grid or empty state */}
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-20 h-20 rounded-full bg-orange-50 flex items-center justify-center mb-4 text-4xl">
              {CATEGORIES.find((c) => c.label === activeCategory)?.icon ?? "🍽️"}
            </div>
            <h3 className="text-lg font-semibold text-gray-700">
              No {activeCategory} restaurants found
            </h3>
            <p className="text-gray-400 text-sm mt-1 max-w-xs">
              Try a different category or location.
            </p>
            <button
              onClick={() => setActiveCategory("All")}
              className="mt-4 text-sm text-orange-500 hover:text-orange-600 font-semibold underline underline-offset-2"
            >
              Show all restaurants
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((store) => (
              <StoreCard key={store.id} store={store} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
