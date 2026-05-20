import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import HeroSearch from "@/components/HeroSearch";
import StoresSection from "@/components/StoresSection";
import { STORES, getStoresSortedByDistance, postcodeToCoords } from "@/lib/stores";
import { StoreWithDistance } from "@/types";

interface PageProps {
  searchParams: Promise<{ postcode?: string; lat?: string; lng?: string }>;
}

const TRUST_ITEMS = [
  {
    icon: (
      <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Lightning fast",
    desc: "Average 28-min delivery",
  },
  {
    icon: (
      <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "Trusted quality",
    desc: "Verified 4.8★ average",
  },
  {
    icon: (
      <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
      </svg>
    ),
    title: "Exclusive deals",
    desc: "Offers you won't find elsewhere",
  },
  {
    icon: (
      <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Hyperlocal",
    desc: "Sorted by distance to you",
  },
];

async function resolveStores(params: Awaited<PageProps["searchParams"]>): Promise<{
  stores: StoreWithDistance[];
  label: string;
  error?: string;
}> {
  const { postcode, lat, lng } = params;

  if (lat && lng) {
    const coords = { lat: parseFloat(lat), lng: parseFloat(lng) };
    return { stores: getStoresSortedByDistance(coords), label: "Nearest to you" };
  }

  if (postcode) {
    const coords = postcodeToCoords(postcode);
    if (!coords) {
      return {
        stores: STORES,
        label: "All restaurants",
        error: `We couldn't find "${postcode}". Showing all restaurants.`,
      };
    }
    return {
      stores: getStoresSortedByDistance(coords),
      label: `Nearest to ${postcode.toUpperCase()}`,
    };
  }

  return { stores: STORES, label: "All restaurants" };
}

export default async function HomePage({ searchParams }: PageProps) {
  const params = await searchParams;
  const { stores, label, error } = await resolveStores(params);
  const hasSearch = !!(params.postcode || params.lat);

  return (
    <>
      <Navbar />

      <main className="flex-1">
        {/* ── Hero ── */}
        <section className="relative overflow-hidden bg-gradient-to-br from-orange-500 via-orange-400 to-amber-300">
          {/* Background decorations */}
          <div className="absolute -top-40 -right-40 w-[560px] h-[560px] rounded-full bg-white/10 pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-orange-700/20 pointer-events-none" />
          <div className="absolute top-0 left-0 right-0 h-full bg-[radial-gradient(ellipse_at_70%_50%,rgba(255,255,255,0.08),transparent_60%)] pointer-events-none" />

          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-24">
            <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">

              {/* Left – text + search */}
              <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left gap-5">
                <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full px-4 py-1.5 text-white text-sm font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-300 animate-pulse" />
                  500+ restaurants near you
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] tracking-tight">
                  Great food,{" "}
                  <span className="text-amber-100 italic">delivered</span>{" "}
                  to your door
                </h1>

                <p className="text-white/80 text-base sm:text-lg max-w-md leading-relaxed">
                  Enter your postcode or share your location to discover the best local restaurants with exclusive offers.
                </p>

                <Suspense fallback={null}>
                  <HeroSearch />
                </Suspense>

                {/* Social proof – wraps gracefully on mobile */}
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-1 text-white/70 text-sm">
                  <span className="flex items-center gap-1.5">
                    <svg className="w-4 h-4 fill-amber-200" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    4.8 avg rating
                  </span>
                  <span className="hidden sm:inline w-1 h-1 rounded-full bg-white/30" />
                  <span>28 min avg delivery</span>
                  <span className="hidden sm:inline w-1 h-1 rounded-full bg-white/30" />
                  <span>Free to use</span>
                </div>
              </div>

              {/* Right – floating food cards (decorative, desktop only) */}
              <div className="hidden lg:block relative w-80 h-72 shrink-0">
                {/* Card 1 */}
                <div className="absolute top-0 right-0 w-52 bg-white rounded-2xl shadow-2xl p-3 rotate-3 ring-1 ring-black/5">
                  <div className="h-28 rounded-xl overflow-hidden bg-gray-200 mb-2">
                    <img
                      src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300&q=80"
                      alt="Pizza"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-xs font-bold text-gray-900">Bella Pizza</p>
                  <p className="text-xs text-orange-500 font-medium mt-0.5">🔥 20% off first order</p>
                </div>
                {/* Card 2 */}
                <div className="absolute bottom-0 left-0 w-48 bg-white rounded-2xl shadow-2xl p-3 -rotate-2 ring-1 ring-black/5">
                  <div className="h-24 rounded-xl overflow-hidden bg-gray-200 mb-2">
                    <img
                      src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&q=80"
                      alt="Burger"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-xs font-bold text-gray-900">The Burger Lab</p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <span className="text-xs text-amber-500">★ 4.6</span>
                    <span className="text-xs text-gray-400">· 15-25 min</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Wave divider */}
          <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none">
            <svg viewBox="0 0 1440 40" className="w-full fill-gray-50" preserveAspectRatio="none">
              <path d="M0,20 C360,60 1080,-20 1440,20 L1440,40 L0,40 Z" />
            </svg>
          </div>
        </section>

        {/* ── Trust strip ── */}
        <section className="bg-gray-50 pt-8 pb-4">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            {/* Mobile: horizontal scroll · SM+: 2-col grid · LG+: 4-col grid */}
            <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-1 sm:grid sm:grid-cols-2 lg:grid-cols-4">
              {TRUST_ITEMS.map((item) => (
                <div
                  key={item.title}
                  className="flex items-center gap-3 bg-white rounded-2xl p-4 ring-1 ring-black/5 shadow-sm shrink-0 w-52 sm:w-auto"
                >
                  <div className="w-9 h-9 rounded-xl bg-orange-50 flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-gray-900 whitespace-nowrap">{item.title}</p>
                    <p className="text-xs text-gray-400 mt-0.5 leading-snug">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Store listing (client component handles categories + deals) ── */}
        <StoresSection
          stores={stores}
          label={label}
          hasSearch={hasSearch}
          error={error}
        />
      </main>

      {/* ── Footer ── */}
      <footer className="bg-white border-t border-gray-100 py-10 px-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-400">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-xl bg-orange-500 flex items-center justify-center shadow-sm">
              <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 2a8 8 0 100 16A8 8 0 0010 2zm0 14a6 6 0 110-12 6 6 0 010 12zm-1-9a1 1 0 112 0v4a1 1 0 01-2 0V7z" />
              </svg>
            </div>
            <span className="font-bold text-gray-800 text-base">
              Food<span className="text-orange-500">bell</span>
            </span>
          </div>
          <p>© {new Date().getFullYear()} Foodbell. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-orange-500 transition-colors">Privacy</a>
            <a href="#" className="hover:text-orange-500 transition-colors">Terms</a>
            <a href="#" className="hover:text-orange-500 transition-colors">Help</a>
          </div>
        </div>
      </footer>
    </>
  );
}
