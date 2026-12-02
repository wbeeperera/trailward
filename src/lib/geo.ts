// sri-lanka-island.png is the island cut out of the client's relief map
// (sri-lanka-relief.jpg, cropped at x=193, y=190) with the sea removed.
// These bounds were fitted by hand so lat/lon land on the right spot.
export const ISLAND = { src: "/images/sri-lanka-island.png", w: 375, h: 663 };
const GEO = { lonMin: 79.65, lonMax: 81.88, latMin: 5.92, latMax: 9.83 };
const PX = { left: 2, right: 367, top: 5, bottom: 655 };

/** Pixel position on the island image. */
export function toPx(lat: number, lon: number) {
  return {
    x: PX.left + ((lon - GEO.lonMin) / (GEO.lonMax - GEO.lonMin)) * (PX.right - PX.left),
    y: PX.bottom - ((lat - GEO.latMin) / (GEO.latMax - GEO.latMin)) * (PX.bottom - PX.top),
  };
}

/** CSS left/top percentages on the island image. */
export function toPercent(lat: number, lon: number) {
  const { x, y } = toPx(lat, lon);
  return { left: `${(x / ISLAND.w) * 100}%`, top: `${(y / ISLAND.h) * 100}%` };
}
