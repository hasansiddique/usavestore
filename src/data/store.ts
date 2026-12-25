export const store = {
  name: "Usave",
  legalName: "Usave Convenience Store",
  tagline: "Your friendly neighbourhood convenience store",
  description:
    "Usave Convenience Store on Cullen Road is a local East Kilbride shop for groceries, milk and dairy, snacks, food to go, chilled drinks, alcohol, and everyday essentials. Call in on the way home and pick up what you need.",
  address: {
    line1: "4a Cullen Road",
    line2: "East Kilbride, Glasgow",
    postcode: "G75 0ET",
  },
  phone: "+44 7887 244846",
  phoneHref: "tel:+447887244846",
  mapsQuery: "Usave Convenience Store, 4a Cullen Road, East Kilbride, Glasgow G75 0ET",
  hoursNote:
    "Holiday hours may differ on Christmas Eve, Christmas Day, Boxing Day, and Boxing Day Observed.",
  alcoholNotice:
    "Alcohol is sold to customers aged 18 and over. Challenge 25 applies, so ID may be requested.",
  hours: [
    { day: "Monday", weekday: 1, open: "07:00", close: "22:00", label: "7:00am – 10:00pm" },
    { day: "Tuesday", weekday: 2, open: "07:00", close: "22:00", label: "7:00am – 10:00pm" },
    { day: "Wednesday", weekday: 3, open: "07:00", close: "22:00", label: "7:00am – 10:00pm" },
    { day: "Thursday", weekday: 4, open: "07:00", close: "22:00", label: "7:00am – 10:00pm" },
    { day: "Friday", weekday: 5, open: "07:00", close: "22:00", label: "7:00am – 10:00pm" },
    { day: "Saturday", weekday: 6, open: "07:00", close: "22:00", label: "7:00am – 10:00pm" },
    { day: "Sunday", weekday: 0, open: "08:00", close: "22:00", label: "8:00am – 10:00pm" },
  ],
  highlights: [
    { label: "Open 7 days", detail: "Early starts and late finishes" },
    { label: "Food to go", detail: "Quick breakfasts, snacks, and chilled drinks" },
    { label: "Beer, wine & spirits", detail: "Evening alcohol with Challenge 25" },
  ],
  categories: [
    {
      name: "Grocery",
      description: "Bread, tins, pasta, and the everyday staples you need midweek.",
      image: "/images/cat-grocery.jpg",
      alt: "Fresh bread, pasta, and grocery staples on wooden shelves",
    },
    {
      name: "Milk & dairy",
      description: "Milk, cheese, yoghurts, and chilled essentials for the fridge.",
      image: "/images/cat-dairy.jpg",
      alt: "Milk bottles, cheese, and yoghurts in a chilled fridge",
    },
    {
      name: "Snacks",
      description: "Crisps, chocolate, sweets, and treats for lunchboxes or later.",
      image: "/images/cat-snacks.jpg",
      alt: "Crisps, chocolate, and sweets on convenience store shelves",
    },
    {
      name: "Food to go",
      description: "Sandwiches, wraps, and grab-and-go options when you are in a hurry.",
      image: "/images/cat-food.jpg",
      alt: "Sandwiches, wraps, and a takeaway coffee ready to go",
    },
    {
      name: "Drinks",
      description: "Soft drinks, juices, water, and chilled bottles for the journey home.",
      image: "/images/cat-drinks.jpg",
      alt: "Chilled soft drinks, juices, and water in a fridge",
    },
    {
      name: "Alcohol",
      description:
        "Beer, cider, wine, and spirits for the evening shop. Challenge 25 applies.",
      image: "/images/cat-alcohol.jpg",
      alt: "Beer bottles, cider cans, and wine in a chilled alcohol fridge",
    },
    {
      name: "Household",
      description: "Cleaning products, toiletries, and other useful home essentials.",
      image: "/images/cat-household.jpg",
      alt: "Cleaning products, toiletries, tissues, and batteries on a shop shelf",
    },
  ],
  reviews: [
    {
      product: "Chilled beer and cider",
      category: "Alcohol",
      rating: 5,
      quote:
        "The alcohol fridge is properly cold, with beer, cider, and wine ready for the evening shop.",
    },
    {
      product: "Milk and dairy",
      category: "Milk & dairy",
      rating: 5,
      quote:
        "Easy to grab milk, cheese, and yoghurts on the way home without a supermarket trip.",
    },
    {
      product: "Food to go",
      category: "Food to go",
      rating: 5,
      quote:
        "Sandwiches, wraps, and a hot drink make this a useful stop before work or school.",
    },
    {
      product: "Snacks and sweets",
      category: "Snacks",
      rating: 4,
      quote:
        "Crisps, chocolate, and lunchbox treats are well stocked for a quick neighbourhood shop.",
    },
    {
      product: "Soft drinks",
      category: "Drinks",
      rating: 5,
      quote:
        "Juices, water, and fizzy drinks stay cold, which is handy on the walk home.",
    },
    {
      product: "Everyday grocery",
      category: "Grocery",
      rating: 5,
      quote:
        "Bread, pasta, and tins cover the midweek gaps when you only need a few essentials.",
    },
  ],
  services: [
    {
      name: "Everyday shopping",
      description: "A neighbourhood shop for groceries and the bits you run out of.",
    },
    {
      name: "Breakfast and lunch",
      description: "Food to go when you need something quick before work or school.",
    },
    {
      name: "Chilled drinks and alcohol",
      description:
        "Cold soft drinks, beer, cider, wine, and spirits, with Challenge 25 for alcohol sales.",
    },
    {
      name: "Friendly counter service",
      description: "Pop in, ask for help, and get served by people who know the local area.",
    },
  ],
} as const;

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#shop", label: "Shop" },
  { href: "#reviews", label: "Reviews" },
  { href: "#services", label: "Services" },
  { href: "#visit", label: "Visit" },
] as const;

export function getTodayHours(date = new Date()) {
  return store.hours.find((entry) => entry.weekday === date.getDay()) ?? store.hours[0];
}

export function isStoreOpen(date = new Date()) {
  const today = getTodayHours(date);
  const minutes = date.getHours() * 60 + date.getMinutes();
  const [openHour, openMinute] = today.open.split(":").map(Number);
  const [closeHour, closeMinute] = today.close.split(":").map(Number);
  return minutes >= openHour * 60 + openMinute && minutes < closeHour * 60 + closeMinute;
}
