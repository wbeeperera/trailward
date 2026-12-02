// All home-page content lives here so copy and images can be edited in one place.
// Images are free-to-use Unsplash photos — swap the IDs for Trailward's own photography when available.

const u = (id: string) => `https://images.unsplash.com/photo-${id}`;

export const contact = {
  addressLines: ["454/7, Galle Road, Horethuduwa,", "Keselwatta, Panadura, Sri Lanka"],
  phone: "+94 11 264 8755",
  phoneHref: "tel:+94112648755",
  email: "info@trailward.lk",
};

export const nav = {
  tours: [
    { label: "Educational Tours", href: "/tours/educational" },
    { label: "Sports Tours", href: "/tours/sports" },
    { label: "Leisure Tours", href: "/tours/leisure" },
  ],
  links: [
    { label: "Locations", href: "/locations" },
    { label: "Explore Guide", href: "/explore-guide" },
    { label: "About Us", href: "/about" },
  ],
};

export const heroSlides = [
  {
    category: "Sports",
    caption: "Fixtures against local teams",
    image: u("1593341646782-e0b495cff86d"),
    alt: "A cricket batsman playing a shot on a grass pitch",
  },
  {
    category: "Educational",
    caption: "Learning beyond the classroom",
    image: u("1537558085311-55fc25d5167b"),
    alt: "Sri Lankan schoolgirls in white uniforms walking along a path",
  },
  {
    category: "Leisure",
    caption: "Rail journeys through tea country",
    image: u("1566296314736-6eaac1ca0cb9"),
    alt: "A blue train crossing the Nine Arches Bridge in Ella",
  },
];

export const tourCategories = [
  {
    title: "Educational Tours",
    meta: "9 Days",
    href: "/tours/educational",
    image: u("1537558085311-55fc25d5167b"),
    alt: "Schoolgirls in white uniforms walking together in Sri Lanka",
    position: "50% 85%",
    blurb: "Culture, heritage and two days of volunteering with the Foundation of Goodness.",
  },
  {
    title: "Sports Tours",
    meta: "5 Sports",
    href: "/tours/sports",
    image: u("1593341646782-e0b495cff86d"),
    alt: "A cricket batsman hitting the ball",
    blurb: "Cricket, rugby, hockey, football and netball fixtures against local sides.",
  },
  {
    title: "Leisure Tours",
    meta: "11 Days",
    href: "/tours/leisure",
    image: u("1566296314736-6eaac1ca0cb9"),
    alt: "A blue train crossing the Nine Arches Bridge in Ella",
    blurb: "Sunset climbs, hill-country trains, safaris and slow days on the south coast.",
  },
];

export const about = {
  image: u("1760020052045-d1ab1631b3a1"),
  alt: "Sigiriya Lion Rock at sunrise under pink clouds",
  body: "Trailward designs group journeys across Sri Lanka for schools, clubs and curious travellers. Every itinerary pairs something purposeful — a fixture, a lesson, a community project — with the island's heritage, wildlife and coastline, planned and run by a team on the ground in Panadura.",
  stats: [
    { value: "3", label: "Tour styles: sports, educational and leisure" },
    { value: "5", label: "Sports programmes, from cricket to netball" },
    { value: "18+", label: "Destinations across the island" },
  ],
};

export const featuredTours = [
  {
    title: "Sri Lanka Cricket Tour",
    category: "Sports",
    duration: "10 Days / 9 Nights",
    route: "Colombo • Sigiriya • Kandy • Galle",
    groupFit: "School & club teams",
    highlight: "5 matches + pro training session",
    image: u("1531415074968-036ba1b575da"),
    alt: "A red cricket ball resting on the grass",
    href: "/tours/sports/cricket",
  },
  {
    title: "Educational & Volunteer Tour",
    category: "Educational",
    duration: "9 Days / 8 Nights",
    route: "Colombo • Sigiriya • Kandy • Galle",
    groupFit: "School groups",
    highlight: "2 days at Foundation of Goodness",
    image: u("1665849050332-8d5d7e59afb6"),
    alt: "The Temple of the Tooth Relic in Kandy",
    href: "/tours/educational/educational-volunteer-tour",
  },
  {
    title: "Sri Lanka Adventure Itinerary",
    category: "Leisure",
    duration: "11 Days / 10 Nights",
    route: "Negombo • Ella • Udawalawe • Mirissa",
    groupFit: "Groups & families",
    highlight: "Scenic train to Ella + jeep safari",
    image: u("1704797389166-c7dac99fc633"),
    alt: "A traveller looking out from the door of a hill-country train",
    href: "/tours/leisure/sri-lanka-adventure",
  },
  {
    title: "Sri Lanka Rugby Tour",
    category: "Sports",
    duration: "10 Days / 9 Nights",
    route: "Colombo • Kandy • Passikudah • Sigiriya",
    groupFit: "School & club rugby teams",
    highlight: "3 match days, 6 fixtures",
    image: u("1480099225005-2513c8947aec"),
    alt: "Rugby players packing down in a scrum",
    href: "/tours/sports/rugby",
  },
];

export const included = {
  image: u("1544015759-237f87d55ef3"),
  alt: "Aerial view of rolling tea plantations in the hill country",
  items: ["Stays", "Transfers", "Fixtures", "Experiences"],
  body: "One team handles the whole trip — hotels, coaches, match fixtures, guides and excursions — so group leaders can focus on the group.",
  steps: [
    { n: "01", title: "Get in touch", text: "Tell us your group, dates and goals." },
    { n: "02", title: "Tailor", text: "We shape the itinerary and fixtures around you." },
    { n: "03", title: "Confirm", text: "Clear pricing, documents and a pre-tour briefing." },
    { n: "04", title: "Travel", text: "Our in-country team is with you from arrival." },
  ],
};

export type Region = "Heritage" | "Highland" | "Scenic" | "Coastal";

export const regions: { name: Region; blurb: string; image: string; alt: string }[] = [
  {
    name: "Heritage",
    blurb: "Ancient rock fortresses, sacred temples and colonial forts.",
    image: u("1580794749460-76f97b7180d8"),
    alt: "A path leading to Sigiriya rock fortress",
  },
  {
    name: "Highland",
    blurb: "Tea estates, misty peaks and the famous Ella rail line.",
    image: u("1578517929034-db013fd86597"),
    alt: "Green tea hills beneath a mountain",
  },
  {
    name: "Scenic",
    blurb: "National parks, waterfalls, rivers and elephant country.",
    image: u("1609681980718-340e7f4b11d7"),
    alt: "A waterfall falling down a lush green cliff",
  },
  {
    name: "Coastal",
    blurb: "Surf towns, lagoons, turtle hatcheries and palm-lined beaches.",
    image: u("1519566335946-e6f65f0f4fdf"),
    alt: "Stilt fishermen in the shallow sea off the south coast",
  },
];

export const locations: { name: string; region: Region; lat: number; lon: number; note: string }[] = [
  { name: "Colombo", region: "Heritage", lat: 6.927, lon: 79.861, note: "Fort, Gangaramaya Temple & Galle Face" },
  { name: "Sigiriya", region: "Heritage", lat: 7.957, lon: 80.76, note: "Lion Rock fortress — UNESCO site" },
  { name: "Dambulla", region: "Heritage", lat: 7.86, lon: 80.651, note: "Cave temple — UNESCO site" },
  { name: "Polonnaruwa", region: "Heritage", lat: 7.94, lon: 81.0, note: "Ancient capital & village lunch" },
  { name: "Kandy", region: "Heritage", lat: 7.291, lon: 80.636, note: "Temple of the Tooth Relic" },
  { name: "Galle", region: "Heritage", lat: 6.026, lon: 80.217, note: "Dutch Fort & international cricket ground" },
  { name: "Knuckles Range", region: "Highland", lat: 7.45, lon: 80.8, note: "Ridge hikes & waterfall swims" },
  { name: "Nuwara Eliya", region: "Highland", lat: 6.95, lon: 80.78, note: "Tea factories & Nanu Oya station" },
  { name: "Ella", region: "Highland", lat: 6.867, lon: 81.046, note: "Nine Arches Bridge & Little Adam's Peak" },
  { name: "Minneriya", region: "Scenic", lat: 8.03, lon: 80.85, note: "Elephant gathering safaris" },
  { name: "Pinnawala", region: "Scenic", lat: 7.3, lon: 80.39, note: "Elephant orphanage" },
  { name: "Kitulgala", region: "Scenic", lat: 6.99, lon: 80.42, note: "White-water rafting" },
  { name: "Udawalawe", region: "Scenic", lat: 6.47, lon: 80.89, note: "Jeep safari & Elephant Transit Home" },
  { name: "Negombo", region: "Coastal", lat: 7.209, lon: 79.835, note: "Lagoon boat tours & fish market" },
  { name: "Beruwala", region: "Coastal", lat: 6.479, lon: 79.983, note: "Madu River safari nearby" },
  { name: "Hikkaduwa", region: "Coastal", lat: 6.139, lon: 80.103, note: "Turtle hatchery & Foundation of Goodness" },
  { name: "Mirissa", region: "Coastal", lat: 5.948, lon: 80.457, note: "Coconut Tree Hill & Weligama surf" },
  { name: "Passikudah", region: "Coastal", lat: 7.93, lon: 81.56, note: "Calm east-coast bay" },
];

export const safety = {
  intro: "Group travel for young people needs more than a good itinerary. Safety and compliance are built into every Trailward tour.",
  items: [
    {
      icon: "shield",
      title: "Vetted partners",
      text: "Hotels, transport, venues and activity providers chosen and checked by our team.",
    },
    {
      icon: "clipboard",
      title: "Risk assessed",
      text: "Activity risk assessments and documentation ready for school approval processes.",
    },
    {
      icon: "users",
      title: "Safeguarding first",
      text: "Itineraries planned around supervision ratios, rest and the needs of under-18s.",
    },
    {
      icon: "phone",
      title: "24/7 on the ground",
      text: "A Sri Lanka-based team on call from arrival to departure.",
    },
  ],
};

export const guide = {
  title: "The places behind every Trailward tour",
  intro: "Our Explore Guide covers the landmarks, food and customs your group will meet along the way.",
  places: [
    { name: "Galle Fort", tag: "Heritage • South coast", image: u("1783125385922-71933038f814"), alt: "People sitting on the ramparts of Galle Fort near the clock tower" },
    { name: "Temple of the Tooth", tag: "Heritage • Kandy", image: u("1665849050430-5e8c16bacf7e"), alt: "The Temple of the Tooth Relic across Kandy Lake" },
    { name: "Minneriya", tag: "Wildlife • Cultural Triangle", image: u("1533484482814-3fe2d922be89"), alt: "Elephants standing in water" },
    { name: "Hill Country Rail", tag: "Scenic • Ella", image: u("1708174934550-5e95c7bf02d0"), alt: "A blue train winding through green forest" },
  ],
};

export const footerImage = {
  image: u("1580910527739-556eb89f9d65"),
  alt: "Palm trees leaning over a quiet Sri Lankan beach",
};
