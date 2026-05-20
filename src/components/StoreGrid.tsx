import { StoreWithDistance } from "@/types";
import StoreCard from "./StoreCard";

export default function StoreGrid({ stores }: { stores: StoreWithDistance[] }) {
  if (stores.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="w-20 h-20 rounded-full bg-orange-50 flex items-center justify-center mb-4">
          <span className="text-4xl">🍽️</span>
        </div>
        <h3 className="text-lg font-semibold text-gray-700">No restaurants found</h3>
        <p className="text-gray-400 text-sm mt-1 max-w-xs">
          Try a different postcode or use your current location.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {stores.map((store) => (
        <StoreCard key={store.id} store={store} />
      ))}
    </div>
  );
}
