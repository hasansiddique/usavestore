export const store = {
  name: "Usave",
  legalName: "Usave Convenience Store",
  tagline: "Your friendly neighbourhood convenience store",
  description:
    "Usave Convenience Store on Cullen Road is a local East Kilbride shop for groceries, milk and dairy, snacks, food to go, and everyday essentials. Call in on the way home and pick up what you need.",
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
    { label: "Local shop", detail: "A familiar stop on Cullen Road" },
  ],
  categories: [
    {
      name: "Grocery",
      description: "Bread, tins, pasta, and the everyday staples you need midweek.",
    },
    {
      name: "Milk & dairy",
      description: "Milk, cheese, yoghurts, and chilled essentials for the fridge.",
    },
    {
      name: "Snacks",
      description: "Crisps, chocolate, sweets, and treats for lunchboxes or later.",
    },
    {
      name: "Food to go",
      description: "Sandwiches, wraps, and grab-and-go options when you are in a hurry.",
    },
    {
      name: "Drinks",
      description: "Soft drinks, juices, water, and chilled bottles for the journey home.",
    },
    {
      name: "Household",
      description: "Cleaning products, toiletries, and other useful home essentials.",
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
      name: "Chilled and frozen",
      description: "Cold drinks, dairy, and frozen favourites ready to take home.",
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
