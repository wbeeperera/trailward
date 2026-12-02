// Content for the Explore Guide page. General travel information; worth a
// periodic check against official sources (especially entry requirements).

import { unsplash as u } from "@/lib/unsplash";

export const essentials = [
  { title: "Entry requirements", text: "Most visitors need to apply online for travel authorisation before arriving. Check the current rules for your nationality on Sri Lanka's official immigration website well ahead of travel." },
  { title: "Currency", text: "The Sri Lankan rupee (LKR). Cards are accepted at most hotels and larger shops; carry cash for markets, tuk-tuks and small purchases." },
  { title: "Time zone", text: "Sri Lanka runs on UTC +5:30 all year, with no daylight saving." },
  { title: "Power", text: "230V. Type D and Type G sockets are the most common, so pack a universal adaptor." },
  { title: "Language", text: "Sinhala and Tamil are the official languages. English is widely spoken in hotels, at attractions and by guides." },
  { title: "Water & health", text: "Drink bottled or filtered water, use sun protection and carry insect repellent, especially in the evenings." },
];

export const seasons = [
  { region: "West & south coasts, hill country", best: "December – April", note: "The south-west monsoon brings more rain from roughly May to September." },
  { region: "East coast (Passikudah)", best: "May – September", note: "The north-east monsoon affects the east and north from roughly December to February." },
  { region: "Cultural Triangle", best: "Most of the year", note: "Sigiriya, Dambulla and Polonnaruwa sit in the drier zone and are visited year-round." },
];

export const etiquette = [
  "Cover shoulders and knees when visiting temples and sacred sites.",
  "Remove shoes and hats before entering temple grounds.",
  "Never pose for photos with your back to a Buddha statue, or touch statues.",
  "Use your right hand to give and receive things.",
  "Ask before photographing people, especially monks and children.",
  "Public displays of affection are best kept low-key.",
];

export const landmarks = [
  {
    name: "Sigiriya Rock Fortress",
    region: "Cultural Triangle",
    text: "A 5th-century palace on top of a 200-metre rock, reached by stairways past frescoes and the famous lion's paws. A UNESCO World Heritage Site.",
    image: u("1612862862126-865765df2ded"),
    alt: "Aerial view of Sigiriya rock fortress",
  },
  {
    name: "Dambulla Cave Temple",
    region: "Cultural Triangle",
    text: "Five caves filled with Buddha statues and painted ceilings, used as a place of worship for over two thousand years.",
    image: "/images/gallery/dambulla-buddha.jpg",
    alt: "A seated Buddha beneath a painted dragon arch inside Dambulla Cave Temple",
  },
  {
    name: "Temple of the Tooth Relic",
    region: "Kandy",
    text: "Sri Lanka's most sacred Buddhist temple, beside Kandy Lake. Evening ceremonies are accompanied by traditional drumming.",
    image: u("1665849050430-5e8c16bacf7e"),
    alt: "The Temple of the Tooth Relic across Kandy Lake",
  },
  {
    name: "Hill-country railway",
    region: "Nanu Oya – Ella",
    text: "One of the world's great train rides, winding through tea estates, waterfalls and cloud forest to the Nine Arches Bridge.",
    image: u("1566296314736-6eaac1ca0cb9"),
    alt: "A blue train crossing the Nine Arches Bridge",
  },
  {
    name: "Minneriya & Udawalawe",
    region: "National parks",
    text: "Jeep safaris to see wild elephants up close, along with buffalo, crocodiles, deer and a huge variety of birdlife.",
    image: u("1533484482814-3fe2d922be89"),
    alt: "Elephants standing in water",
  },
  {
    name: "Galle Dutch Fort",
    region: "South coast",
    text: "A walled colonial town of ramparts, a lighthouse, cafés and boutiques, a UNESCO World Heritage Site beside the cricket stadium.",
    image: "/images/gallery/galle-clock-tower.jpg",
    alt: "Travellers on the ramparts of Galle Fort beside the clock tower",
  },
];

export const food = {
  image: "/images/gallery/egg-hoppers.jpg",
  alt: "Egg hoppers served with small bowls of curry and sambol",
  items: [
    { name: "Rice & curry", text: "The everyday meal: rice with several small curries, dhal and sambols." },
    { name: "Hoppers", text: "Bowl-shaped crispy pancakes, often with an egg cooked inside." },
    { name: "Kottu", text: "Chopped flatbread stir-fried with vegetables, egg or meat on a hot griddle." },
    { name: "King coconut", text: "The bright orange coconut sold at roadside stalls; the best cold drink on a hot day." },
    { name: "Ceylon tea", text: "Grown in the hill country and tasted fresh on our tea-factory visits." },
  ],
};
