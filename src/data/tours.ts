// Tour content taken from the Trailward itinerary documents
// (Educational Tour, Leisure Tour, Sports Tours).

import { unsplash as u } from "@/lib/unsplash";

export type CategoryKey = "educational" | "sports" | "leisure";

export type Day = {
  day: string; // "1" or "6–7"
  title: string;
  text?: string;
  bullets?: string[];
  match?: { label: string; venue: string; detail?: string }[];
  note?: string;
};

export type Tour = {
  slug: string;
  category: CategoryKey;
  title: string;
  shortTitle: string;
  tagline: string;
  days: number;
  nights: number;
  places: string[];
  idealFor: string[];
  keyFact: string;
  image: string;
  alt: string;
  highlights: string[];
  itinerary: Day[];
  /** Ordered stops for the route map; names must exist in places.ts */
  route: string[];
};

export const categories: {
  key: CategoryKey;
  title: string;
  label: string;
  href: string;
  headline: string;
  intro: string;
  image: string;
  alt: string;
  points: { title: string; text: string }[];
}[] = [
  {
    key: "educational",
    title: "Educational Tours",
    label: "Educational",
    href: "/tours/educational",
    headline: "Learning that happens beyond the classroom",
    intro:
      "Culture, wildlife, heritage and community engagement in one journey. Students explore UNESCO sites, see how Ceylon tea is made and spend time volunteering on real community projects.",
    image: u("1537558085311-55fc25d5167b"),
    alt: "Sri Lankan schoolgirls in white uniforms walking along a path",
    points: [
      { title: "UNESCO heritage", text: "Sigiriya, Dambulla Cave Temple and Galle Dutch Fort bring history to life." },
      { title: "Community service", text: "Two days volunteering at the Foundation of Goodness Centre of Excellence." },
      { title: "Culture & nature", text: "Temple visits, a Kandyan dance show, a tea factory and a wildlife safari." },
    ],
  },
  {
    key: "sports",
    title: "Sports Tours",
    label: "Sports",
    href: "/tours/sports",
    headline: "Compete, train and explore across the island",
    intro:
      "Competitive fixtures against local schools and clubs, professional venues and coaching, combined with cultural landmarks, wildlife and adventure. Five sports, each with its own tour.",
    image: "/images/gallery/cricket-fist-bump.jpg",
    alt: "Two young batsmen bumping gloves mid-innings on a cricket ground",
    points: [
      { title: "Real fixtures", text: "Matches against local opposition at school, university and club grounds." },
      { title: "Beyond the game", text: "Sigiriya, Kandy, safaris, rafting and the southern coast between matches." },
      { title: "Community links", text: "Visits to the Foundation of Goodness and MJF Charity Foundation." },
    ],
  },
  {
    key: "leisure",
    title: "Leisure Tours",
    label: "Leisure",
    href: "/tours/leisure",
    headline: "The island at your own pace",
    intro:
      "Sunset climbs, mountain hikes, the famous hill-country train, safaris and slow days on the south coast. Adventure and rest in the right balance.",
    image: "/images/gallery/beach-pool-sunset.jpg",
    alt: "A pool beneath palm trees beside the beach at sunset",
    points: [
      { title: "Adventure", text: "Pidurangala at sunset, the Knuckles range, a mega zipline and surf lessons." },
      { title: "Iconic journeys", text: "The scenic train from Nanu Oya to Ella and a jeep safari in Udawalawe." },
      { title: "Time to unwind", text: "Beach days in Mirissa, Galle Fort and a rooftop finish in Colombo." },
    ],
  },
];

export const tours: Tour[] = [
  // ───────────────────────── Educational ─────────────────────────
  {
    slug: "educational-volunteer-tour",
    category: "educational",
    title: "9-Day Sri Lanka Educational & Volunteer Tour",
    shortTitle: "Educational & Volunteer Tour",
    tagline:
      "Experience the perfect blend of culture, wildlife, heritage and community engagement on this immersive journey through Sri Lanka.",
    days: 9,
    nights: 8,
    places: ["Colombo", "Sigiriya", "Kandy", "Seenigama", "Galle"],
    idealFor: ["School groups", "Educational tours", "Community service programmes", "Cultural experiences"],
    keyFact: "2 days volunteering at Foundation of Goodness",
    image: u("1665849050332-8d5d7e59afb6"),
    alt: "The Temple of the Tooth Relic in Kandy",
    highlights: [
      "Colombo city tour",
      "Dambulla Cave Temple",
      "Sigiriya Rock Fortress",
      "Wildlife safari experience",
      "Kandy cultural show",
      "Temple of the Tooth Relic",
      "Tea factory visit",
      "Foundation of Goodness volunteering",
      "Turtle hatchery visit",
      "Galle Dutch Fort exploration",
    ],
    route: ["Colombo", "Dambulla", "Sigiriya", "Kandy", "Seenigama", "Galle", "Airport (Katunayake)"],
    itinerary: [
      { day: "1", title: "Welcome to Sri Lanka", text: "Arrive in Colombo and transfer to your hotel. Relax and enjoy a welcome dinner before beginning your adventure." },
      { day: "2", title: "Discover Colombo", text: "Explore Sri Lanka's vibrant capital, visiting key landmarks including Independence Square, Gangaramaya Temple, Galle Face Green, the Red Mosque and the historic Fort area." },
      { day: "3", title: "Sigiriya & Wildlife Safari", text: "Travel to Sigiriya with a visit to the UNESCO-listed Dambulla Cave Temple. In the afternoon, embark on an exciting safari in one of Sri Lanka's renowned national parks." },
      { day: "4", title: "Sigiriya Rock & Kandy", text: "Climb the iconic Sigiriya Rock Fortress before travelling to Kandy. En route, visit a traditional spice garden and enjoy an evening cultural dance performance." },
      { day: "5", title: "Heritage & Tea Country", text: "Visit the sacred Temple of the Tooth Relic and explore local markets in Kandy. Continue to the south coast with a stop at a tea factory for a fascinating “Leaf-to-Cup” tea experience." },
      { day: "6–7", title: "Meaningful Volunteering", text: "Engage in rewarding volunteer projects at the Foundation of Goodness OYOB Centre of Excellence, contributing to local community initiatives and educational programmes." },
      { day: "8", title: "Southern Coast Highlights", text: "Visit a turtle hatchery and explore the historic Galle Dutch Fort, a UNESCO World Heritage Site overlooking the Indian Ocean." },
      { day: "9", title: "Departure", text: "Transfer to the airport for your flight home, taking with you unforgettable memories of Sri Lanka." },
    ],
  },

  // ───────────────────────── Leisure ─────────────────────────
  {
    slug: "sri-lanka-adventure",
    category: "leisure",
    title: "Sri Lanka Adventure Itinerary",
    shortTitle: "Sri Lanka Adventure",
    tagline:
      "Eleven days from lagoon to hill country to the south coast: sunset climbs, mountain hikes, a scenic train, safari and beach time.",
    days: 11,
    nights: 10,
    places: ["Negombo", "Sigiriya", "Kandy", "Ella", "Udawalawe", "Mirissa", "Galle", "Colombo"],
    idealFor: ["Groups & families", "Adventure travellers", "Post-tour extensions"],
    keyFact: "Scenic train to Ella + Udawalawe jeep safari",
    image: "/images/gallery/sigiriya-view-hotel.jpg",
    alt: "A hotel pool in the forest with Sigiriya Lion Rock on the horizon",
    highlights: [
      "Airport transfers",
      "Negombo Lagoon boat tour",
      "Tuk-tuk experiences",
      "Pidurangala sunset climb",
      "Knuckles mountain hike & lunch",
      "Scenic train journey to Ella",
      "Udawalawe jeep safari",
      "Elephant Transit Home visit",
      "Coconut Tree Hill visit",
      "Arrack tasting experience",
    ],
    route: ["Airport (Katunayake)", "Negombo", "Sigiriya", "Kandy", "Knuckles Range", "Kandy", "Nanu Oya", "Ella", "Udawalawe", "Mirissa", "Galle", "Colombo"],
    itinerary: [
      {
        day: "1",
        title: "Arrival in Negombo",
        bullets: [
          "Airport pickup and transfer to Negombo (approximately 30 minutes)",
          "Meet & greet",
          "Negombo Lagoon boat tour with tuk-tuk transfers to and from the boat",
          "Overnight at the hotel",
        ],
        note: "Snacks and a fruit juice or soft drink are provided for everyone during the boat excursion.",
      },
      {
        day: "2",
        title: "Negombo to Sigiriya",
        bullets: [
          "Visit the famous Negombo Fish Market",
          "Breakfast at the hotel",
          "Drive to Sigiriya (approximately 4 hours), with a fruit tasting and a king coconut break en route",
          "Climb Pidurangala Rock for sunset views",
          "Overnight at the hotel",
        ],
      },
      {
        day: "3",
        title: "Sigiriya to Kandy",
        bullets: [
          "Early morning visit to Sigiriya Lion Rock",
          "Drive to Kandy",
          "2 hours of free time to explore Kandy Market, shopping areas and Kandy Lake",
          "Visit the Temple of the Sacred Tooth Relic",
          "Overnight at the hotel",
        ],
      },
      {
        day: "4",
        title: "Knuckles Mountain Adventure",
        bullets: [
          "Depart for Digana",
          "3-hour hike through the Knuckles Mountain Range",
          "Waterfall bathing opportunity",
          "Picnic lunch or traditional lunch hosted by a local village family",
          "Return to Kandy",
          "Choose either a 2-hour cricket session with a professional Sri Lankan coach and a friendly match, or free leisure time",
          "Overnight at the hotel",
        ],
      },
      {
        day: "5",
        title: "Scenic Train Journey to Ella",
        bullets: [
          "Drive through the hill country to Nanu Oya",
          "Stop at Ramboda Waterfall",
          "Scenic train ride from Nanu Oya to Ella (approximately 3 hours)",
          "Overnight at the hotel",
        ],
        note: "Ella is a lively mountain town full of cafés, restaurants, bars and boutique shops. The hotel sits on a steep hillside; tuk-tuks are readily available at a cost (around 7 minutes).",
      },
      {
        day: "6",
        title: "Explore Ella",
        bullets: [
          "Hike to Little Adam's Peak",
          "Flying Ravana Mega Zipline",
          "Free time for Nine Arches Bridge, Ella Rock and local cafés and viewpoints",
          "Overnight at the hotel",
        ],
      },
      {
        day: "7",
        title: "Ella to Udawalawe",
        bullets: [
          "Drive to Udawalawe National Park (approximately 2.5 hours)",
          "En route visit to Rawana Waterfall",
          "Milk feeding experience at the Elephant Transit Home",
          "Jeep safari in Udawalawe National Park",
          "Overnight at a tented camp",
        ],
      },
      {
        day: "8",
        title: "Udawalawe to Mirissa",
        bullets: [
          "Drive to Mirissa",
          "Visit Coconut Tree Hill, one of Sri Lanka's most photographed viewpoints",
          "Arrack tasting at the hotel: a selection of Sri Lanka's famous coconut-based spirits",
          "Overnight at the hotel",
        ],
      },
      {
        day: "9",
        title: "Beach & Leisure Day",
        bullets: [
          "Relax and enjoy Mirissa at your own pace",
          "Suggested: Secret Beach, Parrot Rock, Mirissa Beach",
          "Surfing lesson in Weligama",
          "Overnight at the hotel",
        ],
      },
      {
        day: "10",
        title: "Galle & Colombo",
        bullets: [
          "Drive to Galle (approximately 1 hour)",
          "Explore the historic Galle Fort with about 3 hours of free time for sightseeing, souvenirs and cafés",
          "Drive to Colombo (approximately 2 hours)",
          "Overnight at Cinnamon Red Colombo (breakfast included)",
        ],
        note: "A stylish city hotel with a rooftop pool and bar and panoramic views of Colombo.",
      },
      { day: "11", title: "Departure", bullets: ["Transfer to the airport for your outbound flight."] },
    ],
  },

  // ───────────────────────── Sports: Cricket ─────────────────────────
  {
    slug: "cricket",
    category: "sports",
    title: "Sri Lanka Cricket Tour",
    shortTitle: "Cricket Tour",
    tagline:
      "Competitive fixtures, professional training, cultural landmarks and adventure activities on an unforgettable cricket tour through Sri Lanka.",
    days: 10,
    nights: 9,
    places: ["Colombo", "Sigiriya", "Kurunegala", "Kandy", "Kitulgala", "Hikkaduwa", "Galle"],
    idealFor: ["School teams", "Club teams", "Youth cricket tours", "Elite development squads"],
    keyFact: "5 matches + professional training session",
    image: "/images/gallery/cricket-fist-bump.jpg",
    alt: "Two young batsmen bumping gloves mid-innings on a cricket ground",
    highlights: [
      "5 competitive cricket matches",
      "Professional training session in Colombo",
      "Sigiriya Rock Fortress visit",
      "White-water rafting in Kitulgala",
      "Stay on the southern coast",
      "Galle International Cricket Stadium visit",
      "Historic Galle Dutch Fort",
      "Premium accommodation throughout",
    ],
    route: ["Colombo", "Dambulla", "Sigiriya", "Kurunegala", "Kandy", "Kitulgala", "Hikkaduwa", "Ambalangoda", "Galle", "Hikkaduwa", "Airport (Katunayake)"],
    itinerary: [
      { day: "1", title: "Arrival in Colombo", text: "Arrive in Colombo and transfer to the hotel. After check-in, enjoy a training session at the SLLDC Ground, featuring two turf wickets (subject to arrival timing)." },
      { day: "2", title: "Match Day 1", match: [{ label: "50-over match vs local opposition (TBC)", venue: "SLLDC Ground, Colombo" }] },
      { day: "3", title: "Sigiriya Adventure", text: "Travel to Sigiriya via Dambulla. Visit the iconic Sigiriya Rock Fortress at sunset before checking in at the hotel." },
      { day: "4", title: "Match Day 2", text: "Afterwards, travel to Kandy and check in at the hotel.", match: [{ label: "50-over match vs local opposition (TBC)", venue: "Maliyadeva College Ground, Kurunegala" }] },
      { day: "5", title: "Match Day 3", match: [{ label: "50-over match vs local opposition (TBC)", venue: "Peradeniya University Ground, Kandy" }] },
      { day: "6", title: "Adventure & Beach Stay", text: "Travel to Kitulgala for an exciting white-water rafting experience followed by lunch. Continue to the southern coast and check in at the hotel." },
      { day: "7", title: "Match Day 4", match: [{ label: "50-over match vs local opposition (TBC)", venue: "Karandeniya Army Camp Ground, Ambalangoda" }] },
      { day: "8", title: "Galle Heritage & T20 Match", text: "Visit the world-famous Galle International Cricket Stadium and explore the historic Galle Dutch Fort, a UNESCO World Heritage Site. Lunch at the Galle Cricket Club Restaurant.", match: [{ label: "T20 match", venue: "Mahinda College Ground, Galle" }] },
      { day: "9", title: "Match Day 5", match: [{ label: "50-over match vs local opposition (TBC)", venue: "MCC Lords Ground, Hikkaduwa" }] },
      { day: "10", title: "Departure", text: "Check out and transfer to the airport for your return flight." },
    ],
  },

  // ───────────────────────── Sports: Netball ─────────────────────────
  {
    slug: "netball",
    category: "sports",
    title: "Sri Lanka Netball & Cultural Tour",
    shortTitle: "Netball Tour",
    tagline:
      "Competitive netball fixtures combined with cultural discovery, community engagement and unforgettable experiences across Sri Lanka.",
    days: 8,
    nights: 7,
    places: ["Kandy", "Colombo", "Hikkaduwa", "Galle"],
    idealFor: ["School netball teams", "Sports development tours", "Educational travel groups", "Youth sports programmes"],
    keyFact: "4 competitive match days",
    image: u("1748191461876-ad952a9b9146"),
    alt: "A netball dropping through the hoop",
    highlights: [
      "4 competitive netball match days",
      "Temple of the Tooth Relic, Kandy",
      "Sri Lankan tea factory experience",
      "Colombo city tour",
      "Foundation of Goodness community visit",
      "Turtle hatchery visit",
      "Galle Dutch Fort exploration",
      "Stay on the southern coast",
    ],
    route: ["Airport (Katunayake)", "Kandy", "Colombo", "Seeduwa", "Bandaragama", "Hikkaduwa", "Seenigama", "Galle", "Airport (Katunayake)"],
    itinerary: [
      { day: "1", title: "Arrival in Sri Lanka", text: "Arrive in Colombo and travel to the scenic city of Kandy. Enjoy lunch en route before checking in at the hotel." },
      { day: "2", title: "Kandy Sightseeing & Match Day 1", text: "Visit the sacred Temple of the Tooth Relic, explore Kandy's vibrant city centre and browse the local markets. In the afternoon the team takes to the court.", match: [{ label: "Girls Team 1 vs TBC", venue: "Municipal Council Indoor Netball Court, Kandy" }] },
      { day: "3", title: "Tea Country to Colombo", text: "Travel to Colombo with a visit to a traditional tea factory to learn about Sri Lanka's world-famous tea production. Check in at the hotel." },
      { day: "4", title: "Colombo City Tour & Match Day 2", text: "Discover the highlights of Sri Lanka's commercial capital before heading to the next fixture.", match: [{ label: "Girls Team 1 vs TBC", venue: "Gateway College Sports Complex, Seeduwa" }] },
      { day: "5", title: "Match Day 3 & Southern Coast", text: "Compete in the third round of matches before travelling south to the beach resort town of Hikkaduwa. Overnight at the hotel in Hikkaduwa.", match: [{ label: "Girls Team 1 vs TBC", venue: "Bandaragama Indoor Netball Court" }] },
      { day: "6", title: "Foundation of Goodness & Match Day 4", text: "Visit the renowned Foundation of Goodness Centre of Excellence (FOG), a leading community development initiative in Sri Lanka.", match: [{ label: "Girls Team 1 vs TBC", venue: "FOG Outdoor Netball Court, Seenigama" }] },
      { day: "7", title: "Southern Heritage Experience", text: "Visit a local turtle hatchery before exploring the historic Galle Dutch Fort. Enjoy lunch overlooking the famous Galle Cricket Ground." },
      { day: "8", title: "Departure", text: "After breakfast, transfer to the airport for your flight home." },
    ],
  },

  // ───────────────────────── Sports: Hockey ─────────────────────────
  {
    slug: "hockey",
    category: "sports",
    title: "Sri Lanka Hockey Tour",
    shortTitle: "Hockey Tour",
    tagline:
      "Competitive hockey, cultural discovery, wildlife adventures and coastal relaxation on an exciting tour of Sri Lanka.",
    days: 10,
    nights: 9,
    places: ["Colombo", "Sigiriya", "Kandy", "Hikkaduwa", "Negombo"],
    idealFor: ["School hockey teams", "Club hockey tours", "Youth development squads", "International sports tours"],
    keyFact: "5 matches on professional astro turf",
    image: u("1734159319354-b9ead78dd441"),
    alt: "Players competing in a field hockey match",
    highlights: [
      "5 competitive hockey matches",
      "Professional astro turf venues",
      "Colombo city tour",
      "Wildlife safari experience",
      "Sigiriya Rock Fortress visit",
      "Temple of the Tooth Relic, Kandy",
      "Tea factory & Ceylon tea experience",
      "Foundation of Goodness community visit",
    ],
    route: ["Colombo", "Sigiriya", "Minneriya", "Sigiriya", "Matale", "Kandy", "Hikkaduwa", "Seenigama", "Colombo", "Negombo", "Airport (Katunayake)"],
    itinerary: [
      { day: "1", title: "Arrival & Training Session", text: "Arrive in Colombo and transfer to your accommodation. After lunch, begin the tour with a training session to prepare for the upcoming fixtures." },
      { day: "2", title: "Colombo City Tour & Match 1", text: "Explore Colombo's key cultural and historical landmarks before heading to the match venue.", match: [{ label: "Hockey Match #1 vs TBC", venue: "Astro Turf, Colombo" }] },
      { day: "3", title: "Colombo Experience & Match 2", text: "Visit The Cricket Shop and enjoy lunch at the famous Cricket Club Café before taking on local opposition.", match: [{ label: "Hockey Match #2 vs TBC", venue: "Astro Turf, Colombo" }] },
      { day: "4", title: "Sigiriya & Wildlife Safari", text: "Travel to the Cultural Triangle and check in at the hotel. Later, enjoy a wildlife safari through Minneriya National Park, Kaudulla National Park or Hurulu Eco Park, renowned for elephants." },
      { day: "5", title: "Sigiriya Rock & Match 3", text: "Climb the iconic Sigiriya Rock Fortress, then travel towards Kandy and compete in your next fixture before checking in.", match: [{ label: "Hockey Match #3 vs TBC", venue: "Astro Turf, Matale" }] },
      { day: "6", title: "Kandy Heritage & Match 4", text: "Visit the sacred Temple of the Tooth Relic, explore Kandy's bustling markets and experience the city's unique culture.", match: [{ label: "Hockey Match #4 vs TBC", venue: "Astro Turf, Matale" }] },
      { day: "7", title: "Tea Country to the Southern Coast", text: "Journey south with a visit to a traditional tea factory and a fresh cup of Ceylon tea. Continue to Hikkaduwa and check in at the hotel." },
      { day: "8", title: "Foundation of Goodness Visit", text: "Spend the day at the Foundation of Goodness Centre of Excellence (FOG), a community development initiative that has transformed thousands of lives through sport, education and social empowerment." },
      { day: "9", title: "Match 5 & Negombo", text: "Return to Colombo for the final fixture before travelling to the coastal town of Negombo.", match: [{ label: "Hockey Match #5 vs TBC", venue: "Astro Turf, Colombo" }] },
      { day: "10", title: "Departure", text: "After breakfast, transfer to the airport for your flight home." },
    ],
  },

  // ───────────────────────── Sports: Rugby ─────────────────────────
  {
    slug: "rugby",
    category: "sports",
    title: "Sri Lanka Rugby Tour",
    shortTitle: "Rugby Tour",
    tagline:
      "Competitive fixtures, cultural discovery, community engagement, wildlife adventures and Sri Lanka's stunning coastline.",
    days: 10,
    nights: 9,
    places: ["Colombo", "Kandy", "Passikudah", "Sigiriya", "Negombo"],
    idealFor: ["School rugby teams", "Club rugby tours", "Youth rugby development", "International sports tours"],
    keyFact: "3 match days, 6 fixtures",
    image: u("1480099225005-2513c8947aec"),
    alt: "Rugby players packing down in a scrum",
    highlights: [
      "3 rugby match days (6 fixtures)",
      "R. Premadasa International Cricket Stadium",
      "Temple of the Tooth Relic, Kandy",
      "MJF Charity Foundation community visit",
      "East coast beach experience in Passikudah",
      "Rugby training session on the beach",
      "Minneriya National Park safari",
      "Sigiriya Rock Fortress experience",
    ],
    route: ["Colombo", "Kandy", "Passikudah", "Kalkudah", "Polonnaruwa", "Minneriya", "Sigiriya", "Negombo", "Colombo", "Airport (Katunayake)"],
    itinerary: [
      { day: "1", title: "Arrival in Colombo", text: "Arrive in Sri Lanka and transfer to the hotel. Settle in before lunch and enjoy the rest of the day at leisure." },
      { day: "2", title: "Colombo Highlights & Match 1", text: "Visit the iconic R. Premadasa International Cricket Stadium, then discover the highlights of the city on a guided tour. Lunch at the famous Cricket Club Café before heading to the match venue.", match: [{ label: "Rugby Match #1 vs TBC", venue: "Racecourse Rugby Ground, Colombo" }] },
      { day: "3", title: "Kandy Heritage Experience", text: "Travel to the hill capital of Kandy and visit the sacred Temple of the Tooth Relic. Explore the city, local markets and souvenir shops before checking in." },
      { day: "4", title: "Match Day 2", text: "Enjoy a relaxed morning at the hotel before transferring to the match venue.", match: [{ label: "Two fixtures vs TBC", venue: "Trinity College Rugby Ground, Kandy" }] },
      { day: "5", title: "Journey to Passikudah", text: "Travel across the island to the beautiful east-coast resort town of Passikudah. Spend the evening enjoying the beach and tropical surroundings." },
      { day: "6", title: "Community Engagement & Training", text: "Visit the MJF Charity Foundation Centre in Kalkudah and interact with local children through educational activities and sport. In the evening, a rugby training session on the beach or at a local ground." },
      { day: "7", title: "Village Experience & Wildlife Safari", text: "Travel towards Sigiriya with a stop in Polonnaruwa for an authentic Sri Lankan lunch hosted by a local farming family. Later, a safari in Minneriya National Park, famous for its elephants." },
      { day: "8", title: "Sigiriya Rock & Negombo", text: "Climb the spectacular Sigiriya Rock Fortress, a UNESCO World Heritage Site. After some time to relax, travel to Negombo and check in." },
      { day: "9", title: "Match Day 3", text: "A leisurely morning before returning to Colombo for the final match day.", match: [{ label: "Two fixtures vs TBC", venue: "Royal College Sports Complex, Colombo" }] },
      { day: "10", title: "Departure", text: "After breakfast, transfer to the airport for your departure flight." },
    ],
  },

  // ───────────────────────── Sports: Football ─────────────────────────
  {
    slug: "football",
    category: "sports",
    title: "Sri Lanka Football Tour",
    shortTitle: "Football Tour",
    tagline:
      "Competitive youth football fixtures combined with Sri Lanka's rich culture, wildlife experiences and coastal attractions.",
    days: 10,
    nights: 9,
    places: ["Colombo", "Sigiriya", "Kandy", "Beruwala"],
    idealFor: ["School football teams", "Youth development squads", "Club tours", "International sports tours"],
    keyFact: "4 matches at stadiums across the island",
    image: u("1598880513655-d1c6d4b2dfbf"),
    alt: "Players competing in a football match on a grass pitch",
    highlights: [
      "4 competitive football matches",
      "Professional venues across Sri Lanka",
      "Sigiriya Rock Fortress & Dambulla Cave Temple",
      "Minneriya National Park safari",
      "Temple of the Tooth Relic, Kandy",
      "Pinnawala Elephant Orphanage",
      "Turtle hatchery & Madu River cruise",
      "Foundation of Goodness community visit",
    ],
    route: ["Colombo", "Dambulla", "Sigiriya", "Minneriya", "Kurunegala", "Kandy", "Nawalapitiya", "Kandy", "Pinnawala", "Beruwala", "Madu River", "Seenigama", "Galle", "Airport (Katunayake)"],
    itinerary: [
      { day: "1", title: "Arrival & Training Session", text: "Arrive in Colombo and transfer to the hotel. After check-in, take part in an introductory training session to prepare for the tour ahead." },
      { day: "2", title: "Colombo City Tour & Match 1", text: "Explore the highlights of Sri Lanka's commercial capital, its culture, historic landmarks and bustling atmosphere.", match: [{ label: "Boys Team vs TBC", venue: "Maris Stella College Ground, Thimbirigaskatuwa" }] },
      { day: "3", title: "Dambulla & Sigiriya", text: "Travel to the Cultural Triangle with a visit to the spectacular Dambulla Cave Temple, a UNESCO World Heritage Site. Continue to Sigiriya and check in." },
      { day: "4", title: "Sigiriya Rock & Wildlife Safari", text: "Climb the iconic Sigiriya Rock Fortress. In the afternoon, a safari at Minneriya National Park, famous for its large elephant population." },
      { day: "5", title: "Match 2 & Kandy", text: "Travel to Kurunegala for the next fixture before continuing to Sri Lanka's hill capital.", match: [{ label: "Boys Team vs TBC", venue: "Maligapitiya Football Stadium, Kurunegala" }] },
      { day: "6", title: "Kandy Heritage & Match 3", text: "Visit the sacred Temple of the Tooth Relic and explore Kandy's city centre, markets and souvenir shops before heading to the match venue.", match: [{ label: "Boys Team vs TBC", venue: "Bogambara Stadium, Kandy" }] },
      { day: "7", title: "Match Day 4", text: "Enjoy a relaxed morning before competing in another exciting fixture.", match: [{ label: "Boys Team vs TBC", venue: "Jayathilake Stadium, Nawalapitiya" }] },
      { day: "8", title: "Tea Country, Elephants & Southern Coast", text: "Travel to the south coast with visits to a traditional tea factory and the famous Pinnawala Elephant Orphanage. Arrive and check in at the hotel." },
      { day: "9", title: "Southern Sri Lanka Discovery", bullets: ["Turtle hatchery visit", "Madu River boat safari", "Foundation of Goodness Centre of Excellence", "Galle Dutch Fort & ramparts"] },
      { day: "10", title: "Departure", text: "After breakfast, transfer to the airport for your flight home." },
    ],
  },
];

export const toursIn = (key: CategoryKey) => tours.filter((t) => t.category === key);
export const tourHref = (t: Tour) => `/tours/${t.category}/${t.slug}`;
export const getCategory = (key: string) => categories.find((c) => c.key === key);
export const getTour = (category: string, slug: string) =>
  tours.find((t) => t.category === category && t.slug === slug);
