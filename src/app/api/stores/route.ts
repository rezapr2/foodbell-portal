import { NextRequest, NextResponse } from "next/server";
import { getStoresSortedByDistance, STORES, postcodeToCoords } from "@/lib/stores";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const lat = searchParams.get("lat");
  const lng = searchParams.get("lng");
  const postcode = searchParams.get("postcode");

  if (lat && lng) {
    const coords = { lat: parseFloat(lat), lng: parseFloat(lng) };
    if (isNaN(coords.lat) || isNaN(coords.lng)) {
      return NextResponse.json({ error: "Invalid coordinates" }, { status: 400 });
    }
    return NextResponse.json(getStoresSortedByDistance(coords));
  }

  if (postcode) {
    const coords = postcodeToCoords(postcode);
    if (!coords) {
      return NextResponse.json(
        { error: "Could not resolve postcode. Try a London postcode like EC1A 1BB." },
        { status: 422 }
      );
    }
    return NextResponse.json(getStoresSortedByDistance(coords));
  }

  return NextResponse.json(STORES);
}
