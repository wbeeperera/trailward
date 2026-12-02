import type { CSSProperties } from "react";

/**
 * Focal points for photos that are cropped (object-cover) into frames of a
 * different shape. Without one, the browser crops around the exact centre,
 * which cuts the subject out of tall photos shown in wide frames.
 *
 * Keys are a local path or an Unsplash photo ID; values are CSS object-position.
 * Photos not listed here are already well framed when centred.
 */
const focalPoints: Record<string, string> = {
  // Trailward's own photos (mostly portrait, shown in landscape frames)
  "/images/gallery/river-boat.jpg": "50% 85%", // traveller in the boat
  "/images/gallery/bullock-cart-road.jpg": "50% 70%", // the cart on the road
  "/images/gallery/bullock-cart-driver.jpg": "50% 75%", // the driver
  "/images/gallery/lagoon-boat-couple.jpg": "50% 65%", // the couple on the bow
  "/images/gallery/egg-hoppers.jpg": "50% 85%", // the hoppers, not the pool behind
  "/images/gallery/sigiriya-view-hotel.jpg": "50% 20%", // keep Lion Rock on the horizon
  "/images/gallery/cricket-fist-bump.jpg": "55% 50%", // the two batsmen
  "/images/gallery/galle-clock-tower.jpg": "80% 60%", // clock tower and the people beside it
  "/images/gallery/tea-pluckers.jpg": "50% 65%", // the pluckers and their baskets
  "/images/gallery/lake-sunset.jpg": "35% 50%", // trees standing in the water
  "/images/gallery/cycling-forest.jpg": "55% 55%", // the riders on the track
  "/images/gallery/dambulla-buddha.jpg": "50% 55%", // the seated Buddha

  // Unsplash placeholders
  "1537558085311-55fc25d5167b": "50% 85%", // schoolgirls at the end of the avenue
  "1748191461876-ad952a9b9146": "40% 50%", // netball hoop sits left of centre
  "1665849050430-5e8c16bacf7e": "50% 40%", // Temple of the Tooth above the lake
};

const keyFor = (src: string) => src.match(/photo-([\w-]+?)\?/)?.[1] ?? src;

/** Style prop that crops an image around its subject. */
export const focus = (src: string): CSSProperties | undefined => {
  const position = focalPoints[keyFor(src)];
  return position ? { objectPosition: position } : undefined;
};
