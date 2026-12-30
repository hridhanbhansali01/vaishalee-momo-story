// Everything the site says about the cafe lives here, so details change in one place.
export const cafe = {
  name: "Vaishalee Momo Story",
  tagline: "Momos & Chinese, made fresh",
  // Placeholder contact details: replace with the cafe's real ones.
  phoneDisplay: "+91 00000 00000",
  phoneHref: "tel:+910000000000",
  addressLines: ["Shop number, street name", "Area, city, PIN code"],
  hours: [
    { days: "Monday to Friday", time: "12:00 pm – 10:30 pm" },
    { days: "Saturday and Sunday", time: "11:00 am – 11:00 pm" },
  ],
} as const;

export const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(cafe.name)}`;

export type MenuItem = {
  name: string;
  description: string;
  price: number;
  veg: boolean;
  popular?: boolean;
};

export type MenuSection = {
  id: string;
  title: string;
  note: string;
  items: MenuItem[];
};

export const menu: MenuSection[] = [
  {
    id: "steamed-momos",
    title: "Steamed Momos",
    note: "8 pieces, with our red chilli chutney",
    items: [
      { name: "Veg Steamed Momos", description: "Cabbage, carrot and spring onion in a thin, soft wrap.", price: 90, veg: true, popular: true },
      { name: "Paneer Steamed Momos", description: "Crumbled paneer with ginger and green chilli.", price: 120, veg: true },
      { name: "Corn & Cheese Momos", description: "Sweet corn and melting cheese.", price: 130, veg: true },
      { name: "Chicken Steamed Momos", description: "Juicy minced chicken with garlic and pepper.", price: 130, veg: false, popular: true },
    ],
  },
  {
    id: "fried-momos",
    title: "Fried & Kurkure Momos",
    note: "8 pieces, crisp outside and juicy inside",
    items: [
      { name: "Veg Fried Momos", description: "Deep fried until golden.", price: 110, veg: true },
      { name: "Veg Kurkure Momos", description: "Coated in a crunchy crumb, served with mayo dip.", price: 140, veg: true, popular: true },
      { name: "Paneer Kurkure Momos", description: "Paneer filling in a crackling crust.", price: 160, veg: true },
      { name: "Chicken Fried Momos", description: "Golden fried chicken momos.", price: 150, veg: false },
      { name: "Chicken Kurkure Momos", description: "Extra crunchy, extra juicy.", price: 170, veg: false },
    ],
  },
  {
    id: "special-momos",
    title: "Tandoori & Saucy Momos",
    note: "8 pieces, our house specials",
    items: [
      { name: "Veg Tandoori Momos", description: "Marinated in tandoori masala and charred.", price: 160, veg: true },
      { name: "Schezwan Chilli Momos", description: "Pan-fried and tossed in fiery schezwan sauce.", price: 150, veg: true, popular: true },
      { name: "Afghani Momos", description: "Creamy, mildly spiced white sauce.", price: 170, veg: true },
      { name: "Chicken Tandoori Momos", description: "Smoky chicken momos with mint chutney.", price: 190, veg: false },
      { name: "Chicken Chilli Momos", description: "Tossed with capsicum, onion and soy.", price: 180, veg: false },
    ],
  },
  {
    id: "noodles",
    title: "Noodles",
    note: "Wok-tossed to order",
    items: [
      { name: "Veg Hakka Noodles", description: "Classic street-style noodles with crunchy vegetables.", price: 120, veg: true, popular: true },
      { name: "Schezwan Noodles", description: "Hot and garlicky.", price: 140, veg: true },
      { name: "Chilli Garlic Noodles", description: "Burnt garlic and red chilli flakes.", price: 140, veg: true },
      { name: "Chicken Hakka Noodles", description: "With shredded chicken and egg.", price: 160, veg: false },
    ],
  },
  {
    id: "rice",
    title: "Fried Rice",
    note: "Served hot from the wok",
    items: [
      { name: "Veg Fried Rice", description: "Light, fluffy and full of vegetables.", price: 120, veg: true },
      { name: "Schezwan Fried Rice", description: "Spicy rice with schezwan sauce.", price: 140, veg: true },
      { name: "Manchurian Fried Rice", description: "Fried rice topped with veg manchurian gravy.", price: 170, veg: true },
      { name: "Chicken Fried Rice", description: "With chicken and egg.", price: 160, veg: false },
    ],
  },
  {
    id: "starters",
    title: "Chinese Starters",
    note: "Dry or with gravy",
    items: [
      { name: "Veg Manchurian", description: "Vegetable balls in a dark soy-garlic sauce.", price: 140, veg: true, popular: true },
      { name: "Chilli Paneer", description: "Paneer cubes with capsicum and onion.", price: 180, veg: true },
      { name: "Honey Chilli Potato", description: "Crispy potato fingers, sweet and spicy.", price: 130, veg: true },
      { name: "Veg Spring Rolls", description: "4 crisp rolls with sweet chilli dip.", price: 110, veg: true },
      { name: "Chilli Chicken", description: "Boneless chicken in a hot soy sauce.", price: 200, veg: false },
    ],
  },
  {
    id: "soups",
    title: "Soups",
    note: "Warm up before the momos",
    items: [
      { name: "Veg Manchow Soup", description: "Peppery soup topped with crispy noodles.", price: 80, veg: true },
      { name: "Hot & Sour Soup", description: "Tangy and spicy.", price: 80, veg: true },
      { name: "Sweet Corn Soup", description: "Mild and comforting.", price: 80, veg: true },
      { name: "Chicken Manchow Soup", description: "With shredded chicken.", price: 100, veg: false },
    ],
  },
];
