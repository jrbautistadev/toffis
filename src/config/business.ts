type Service = {
  image: string;
  title: string;
  description: string;
  enabled: boolean;
  verified: boolean;
};
type Photograph = { src: string; alt: string };

export const business = {
  name: "Toffi's Catering & Services",
  logo: "/images/toffis-logo-green.svg",
  tagline: "Making Every Event Extra Delicious and Memorable",
  location: "Dumaguete City, Negros Oriental",
  locality: "Dumaguete City",
  region: "Negros Oriental",
  countryCode: "PH",
  address: "179 Tubod, Hibbard Avenue, Dumaguete City, Philippines, 6200",
  facebook: "https://www.facebook.com/toffiscatering",
  messenger: "https://m.me/toffiscatering",
  messengerVerified: false,
  openingHours: { text: "Monday–Sunday, 8:00 AM–9:00 PM", verified: false },
  phone: null as string | null,
  email: null as string | null,
  whatsapp: null as string | null,
  nav: [
    { label: "Home", url: "#home" },
    { label: "Services", url: "#services" },
    { label: "Packages", url: "#packages" },
    { label: "About", url: "#about" },
    { label: "Gallery", url: "#gallery" },
    { label: "Contact", url: "#contact" },
  ],
  labels: {
    inquire: "Inquire Now",
    menu: "Navigation menu",
    backToTop: "Back to top",
    skip: "Skip to content",
    details: "Ask about availability",
    directions: "Get directions",
    facebook: "Facebook page",
  },
  hero: {
    eyebrow: "Catering services in Dumaguete",
    title: "Good Food.",
    accent: "Beautiful Moments.",
    copy: "From family celebrations to special events, Toffi’s Catering & Services brings delicious food to the moments that matter.",
    primary: "Plan Your Event",
    secondary: "Explore Our Services",
  },
  intro: {
    eyebrow: "Welcome to Toffi’s",
    title: "Every Celebration Deserves Good Food.",
    copy: "Whether it’s a birthday, wedding, family gathering, or corporate event, we’re here to help make your occasion special with food everyone can enjoy.",
  },
  offerings: {
    eyebrow: "Our services",
    title: "Catering for Every Occasion",
    copy: "Planning an event? Ask us about catering options, dates, and availability for your gathering.",
  },
  services: [
    {
      image: "weddings",
      title: "Weddings",
      description: "Talk to us about a meal to share on your wedding day.",
      enabled: true,
      verified: false,
    },
    {
      image: "celebrations",
      title: "Birthdays",
      description: "Tell us about the birthday celebration you have in mind.",
      enabled: true,
      verified: false,
    },
    {
      image: "table",
      title: "Corporate & government events",
      description: "Discuss your meeting schedule and guest count.",
      enabled: true,
      verified: false,
    },
    {
      image: "gatherings",
      title: "Family & private gatherings",
      description: "Plan a gathering around the people you love.",
      enabled: true,
      verified: false,
    },
    {
      image: "buffet",
      title: "Buffet catering",
      description: "Ask about buffet options for your venue.",
      enabled: true,
      verified: false,
    },
    {
      image: "details",
      title: "Packed meals",
      description: "Check availability for individually packed meals.",
      enabled: true,
      verified: false,
    },
  ] satisfies Service[],
  packages: {
    title: "Event Packages & Menus",
    copy: "For groups of 50 or more, explore event deals at ₱300, ₱350, ₱400, and ₱450 per guest. Select a sheet to read it at full size.",
    inquiry: "Ask About a Package",
    sheets: [
      {
        title: "Event deals",
        description: "Compare the four packages and their inclusions.",
        src: "/packages/603e386a-2bdc-4ee9-bc2d-4af81bf759db.jpeg",
      },
      {
        title: "Main dishes",
        description: "Pork, chicken, beef, fish, and seafood choices.",
        src: "/packages/8d8cff44-d07c-4afa-87f7-ebcb341a26ad.jpeg",
      },
      {
        title: "Side dishes",
        description:
          "Vegetables, salads, soups, pasta, noodles, and special orders.",
        src: "/packages/66c570ff-cea3-4aa2-a6ea-966013ad47d8.jpeg",
      },
      {
        title: "Desserts & grazing",
        description: "Desserts, pica-pica, and sweet corner selections.",
        src: "/packages/3efdcc57-bdba-48de-82c9-b5c709d6d0b4.jpeg",
      },
    ],
  },
  about: {
    eyebrow: "About Toffi’s",
    title: "Food That Brings People Together.",
    copy: "Based in Dumaguete City, Toffi’s Catering & Services helps bring food to gatherings, celebrations, and special occasions.",
    extra:
      "We believe sharing a meal is one of the best parts of any celebration.",
    cta: "Let’s Talk About Your Event",
  },
  gallery: {
    images: ["details", "buffet", "gatherings"],
    eyebrow: "Gallery",
    title: "Catering inspiration",
    copy: "Stock photography throughout the site illustrates gathering and table ideas.",
  },
  contact: {
    eyebrow: "Get in touch",
    title: "Let’s Plan Something Delicious.",
    copy: "Planning a celebration or gathering? Send us your event date, venue, and estimated guest count to start the conversation.",
    facebookCta: "Message Us on Facebook",
    messengerCta: "Message Us on Messenger",
  },
  seo: {
    preview: "/images/social-preview.png",
    title: "Toffi's Catering & Services | Catering in Dumaguete City",
    description:
      "Explore catering options for celebrations and events in Dumaguete City. Contact Toffi's Catering & Services to inquire.",
  },
};
export const inquiryUrl = business.messengerVerified
  ? business.messenger
  : business.facebook;
export const directionsUrl =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(business.address);
export const photos: Record<string, Photograph> = {
  hero: { src: "/images/hero.jpg", alt: "" },
  weddings: {
    src: "/images/weddings.jpg",
    alt: "An outdoor buffet among greenery and hanging lights",
  },
  celebrations: {
    src: "/images/celebrations.jpg",
    alt: "Small sweets displayed on raised stands beside a cake",
  },
  table: {
    src: "/images/table.jpg",
    alt: "Plated starters and glassware along a banquet table",
  },
  buffet: {
    src: "/images/buffet.jpg",
    alt: "Silver serving dishes of appetizers on a wooden table",
  },
  details: {
    src: "/images/details.jpg",
    alt: "Tiered appetizer platters in warm amber light",
  },
  gatherings: {
    src: "/images/gatherings.jpg",
    alt: "Guests choosing dishes at a buffet",
  },
};
