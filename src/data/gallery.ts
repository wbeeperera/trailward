// Trailward's own photography (from the "Image gallery" folder), resized for the web.
// Width/height are the saved file sizes so the gallery can lay them out without cropping.

export type Photo = { src: string; alt: string; caption: string; w: number; h: number };

const p = (name: string, w: number, h: number, alt: string, caption: string): Photo => ({
  src: `/images/gallery/${name}.jpg`,
  w,
  h,
  alt,
  caption,
});

export const staysAndExperiences: Photo[] = [
  p("colonial-room", 2200, 1465, "A bright colonial-style hotel room with a balcony", "Colonial-era stays"),
  p("mangrove-boat", 1467, 2200, "A traveller on a boat passing under mangrove branches", "River safaris"),
  p("veranda-tea", 2200, 1466, "Tea served on a shaded veranda overlooking a garden", "Tea on the veranda"),
  p("chef-flambe", 2200, 1467, "A chef cooking over a burst of flame", "Dinner, made to order"),
  p("ayurveda-herbs", 1650, 2200, "Herbal compresses, spices and frangipani used in Ayurveda treatments", "Ayurveda & spa"),
  p("beach-breakfast", 1760, 2200, "Two travellers having breakfast on a beach", "Breakfast on the sand"),
  p("hotel-room", 2200, 1464, "A hotel room with a hand-carved headboard and terracotta floor", "Character rooms"),
  p("wood-carver", 1467, 2200, "A craftsman carving wood in his workshop", "Local craft"),
  p("pottery-wheel", 1333, 2000, "A traveller shaping clay on a potter's wheel in a village workshop", "Pottery workshops"),
  p("open-air-bar", 2200, 1467, "An open-air bar lit by woven lanterns", "Evenings out"),
  p("garden-dinner-lights", 1467, 2200, "A dinner table set in a garden under string lights", "Garden dinners"),
  p("resort-path", 2200, 1464, "A garden path between tiled-roof cottages", "Garden resorts"),
  p("bullock-cart-driver", 1467, 2200, "A bullock-cart driver on a village track", "Village life"),
];

export const leisureHighlights: Photo[] = [
  p("lagoon-boat-couple", 1467, 2200, "Two travellers on the bow of a boat looking out over a lagoon", "Lagoon boat trips"),
  p("beach-balcony", 1760, 2200, "A traveller on a balcony looking out to the beach", "Rooms by the sea"),
  p("garden-chalets", 2200, 1464, "Chalets beside a lily pond under tall trees", "Hideaways in the trees"),
  p("safari-tent", 2000, 1333, "Inside a safari tent with twin beds, looking out onto the grounds", "Tented safari camps"),
  p("beach-resort-pool", 1500, 1000, "A beachfront resort pool lit up at dusk beside the ocean", "Beachfront resorts"),
  p("dinner-table", 2200, 1467, "A table set for dinner with seafood and wine", "Long dinners"),
  p("villas-garden", 2200, 1467, "Villas set in a shaded tropical garden", "Garden villas"),
  p("ayurveda-herbs", 1650, 2200, "Herbal compresses, spices and frangipani used in Ayurveda treatments", "Ayurveda & spa"),
];
