"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";

export default function HeroSearch() {
  const router = useRouter();
  const [postcode, setPostcode] = useState("");
  const [locating, setLocating] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!postcode.trim()) return;
    setError("");
    router.push(`/?postcode=${encodeURIComponent(postcode.trim())}`);
  }

  function handleGeolocation() {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      return;
    }
    setLocating(true);
    setError("");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocating(false);
        router.push(`/?lat=${pos.coords.latitude}&lng=${pos.coords.longitude}`);
      },
      () => {
        setLocating(false);
        setError("Could not get your location. Please enter a postcode instead.");
      }
    );
  }

  return (
    <div className="w-full max-w-xl mx-auto">
      {/* Search bar */}
      <form onSubmit={handleSubmit} className="relative flex items-center bg-white rounded-2xl shadow-xl shadow-orange-200/40 ring-1 ring-black/5 overflow-hidden">
        <svg
          className="absolute left-4 w-5 h-5 text-orange-400 shrink-0 pointer-events-none"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        <input
          type="text"
          value={postcode}
          onChange={(e) => setPostcode(e.target.value)}
          placeholder="Postcode or address..."
          className="flex-1 pl-12 pr-4 py-4 text-base text-gray-800 placeholder-gray-400 bg-transparent outline-none"
        />
        <button
          type="submit"
          className="shrink-0 m-1.5 px-5 py-3 bg-orange-500 hover:bg-orange-600 active:scale-95 text-white font-semibold text-sm rounded-xl shadow transition-all"
        >
          Find food
        </button>
      </form>

      {/* Geolocation button */}
      <button
        onClick={handleGeolocation}
        disabled={locating}
        className="mt-4 flex items-center justify-center gap-2 mx-auto text-sm font-medium text-white/80 hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed group"
      >
        {locating ? (
          <>
            <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
            Detecting location...
          </>
        ) : (
          <>
            <svg className="w-4 h-4 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm8.94 3A8.994 8.994 0 0013 3.06V1h-2v2.06A8.994 8.994 0 003.06 11H1v2h2.06A8.994 8.994 0 0011 20.94V23h2v-2.06A8.994 8.994 0 0020.94 13H23v-2h-2.06z" />
            </svg>
            Use my current location
          </>
        )}
      </button>

      {error && (
        <p className="mt-3 text-center text-sm text-red-200 bg-red-500/20 backdrop-blur-sm rounded-xl py-2 px-4">
          {error}
        </p>
      )}
    </div>
  );
}
