import Image from "next/image";
import { StoreWithDistance } from "@/types";

export default function StoreCard({ store }: { store: StoreWithDistance }) {
  return (
    <a
      href={store.storeUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group block"
    >
      <article className="bg-white rounded-2xl overflow-hidden ring-1 ring-black/5 shadow-sm card-lift h-full flex flex-col">

        {/* ── Image ── */}
        <div className="relative h-44 overflow-hidden bg-gray-100">
          <Image
            src={store.image}
            alt={store.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            unoptimized
          />

          {/* Bottom gradient for legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

          {/* Closed overlay */}
          {!store.isOpen && (
            <div className="absolute inset-0 bg-gray-900/60 flex items-center justify-center">
              <span className="text-white font-semibold text-sm bg-gray-900/80 px-3 py-1.5 rounded-full tracking-wide">
                Closed now
              </span>
            </div>
          )}

          {/* Offer badges – top left */}
          {store.offers.length > 0 && store.isOpen && (
            <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
              {store.offers.slice(0, 2).map((offer) => (
                <span
                  key={offer.id}
                  className="bg-orange-500 text-white text-xs font-bold px-2.5 py-1 rounded-lg shadow-md"
                >
                  {offer.label}
                </span>
              ))}
            </div>
          )}

          {/* Distance – bottom left (on gradient) */}
          {store.distanceMiles !== undefined && (
            <div className="absolute bottom-3 left-3 text-white text-xs font-semibold flex items-center gap-1">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
              {store.distanceMiles < 0.1 ? "Nearby" : `${store.distanceMiles.toFixed(1)} mi`}
            </div>
          )}

          {/* Open dot – bottom right */}
          {store.isOpen && (
            <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-black/40 backdrop-blur-sm rounded-full px-2 py-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              <span className="text-white text-xs font-medium">Open</span>
            </div>
          )}
        </div>

        {/* ── Body ── */}
        <div className="p-4 flex flex-col gap-3 flex-1">

          {/* Name + rating */}
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="font-bold text-gray-900 text-base leading-snug truncate group-hover:text-orange-500 transition-colors">
                {store.name}
              </h3>
              <p className="text-xs text-gray-400 mt-0.5 font-medium">{store.category} · {store.address}</p>
            </div>
            <div className="flex items-center gap-1 shrink-0 bg-amber-50 px-2 py-1 rounded-lg">
              <svg className="w-3.5 h-3.5 text-amber-400 fill-current" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="text-xs font-bold text-amber-700">{store.rating}</span>
              <span className="text-xs text-gray-400">({store.reviewCount})</span>
            </div>
          </div>

          <div className="h-px bg-gray-100" />

          {/* Delivery meta */}
          <div className="flex items-center gap-3 text-xs text-gray-500 flex-wrap mt-auto">
            <span className="flex items-center gap-1">
              <svg className="w-3.5 h-3.5 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {store.deliveryTime}
            </span>

            {store.deliveryFee === 0 ? (
              <span className="flex items-center gap-1 text-green-600 font-semibold">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Free delivery
              </span>
            ) : (
              <span>£{store.deliveryFee.toFixed(2)} delivery</span>
            )}

            <span className="ml-auto text-gray-400 font-medium">Min £{store.minOrder}</span>
          </div>
        </div>
      </article>
    </a>
  );
}
