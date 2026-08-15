// ---------------------------------------------------------------------------
// CONFIRMED BUSINESS INFORMATION
// Only these facts are confirmed. Everything else in this file (programs,
// gallery captions, stats) is clearly-labeled demo content until the gym
// confirms real details.
// ---------------------------------------------------------------------------
export const BUSINESS = {
  name: "Addis Fitness Gym",
  shortName: "ADDIS FITNESS",
  tag: "GYM • CMC",
  area: "CMC, Addis Ababa",
  // Sourced from the gym's own official Facebook and Instagram listings.
  fullAddress: "CMC area, behind Safeway Supermarket, on the new road to Figa, Addis Ababa, Ethiopia",
  latitude: 9.013036,
  longitude: 38.833578,
  phoneDisplay: "011 898 8424",
  phoneTel: "tel:0118988424",
  facebookUrl: "https://www.facebook.com/p/Addis-Fitness-100067558710569/",
};

export const DIRECTIONS_URL = `https://www.google.com/maps/search/?api=1&query=${BUSINESS.latitude},${BUSINESS.longitude}`;

export const MAP_EMBED_URL = `https://maps.google.com/maps?q=${BUSINESS.latitude},${BUSINESS.longitude}&z=16&output=embed`;

// Replace with the gym's confirmed WhatsApp number, digits only, country code
// first (e.g. "251911234567"). Leave blank until confirmed — the WhatsApp
// button stays disabled/inactive while this is empty so no message can be
// sent to a wrong or fake number.
export const WHATSAPP_NUMBER = "";

export const NAV_ITEMS = [
  { id: "home", key: "nav.home" },
  { id: "programs", key: "nav.programs" },
  { id: "membership", key: "nav.membership" },
  { id: "about", key: "nav.about" },
  { id: "contact", key: "nav.contact" },
];

// Demo program categories — not confirmed services. Swap these for the
// gym's real offerings once available.
export const PROGRAMS = [
  {
    id: "strength",
    icon: "dumbbell",
    titleKey: "programs.strength.title",
    descKey: "programs.strength.desc",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=700&q=80",
  },
  {
    id: "cardio",
    icon: "pulse",
    titleKey: "programs.cardio.title",
    descKey: "programs.cardio.desc",
    image: "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=700&q=80",
  },
  {
    id: "weight",
    icon: "scale",
    titleKey: "programs.weight.title",
    descKey: "programs.weight.desc",
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=700&q=80",
  },
  {
    id: "general",
    icon: "flame",
    titleKey: "programs.general.title",
    descKey: "programs.general.desc",
    image: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?w=700&q=80",
  },
];

// Demo photography — swap for real Addis Fitness photos when available.
// Sourced from Unsplash (royalty-free) purely as placeholder imagery.
export const GALLERY_IMAGES = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=900&q=80",
    captionKey: "gallery.img1",
    span: "tall",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=900&q=80",
    captionKey: "gallery.img2",
    span: "wide",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1584735175315-9d5df23860e6?w=900&q=80",
    captionKey: "gallery.img3",
    span: "normal",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=900&q=80",
    captionKey: "gallery.img4",
    span: "normal",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=900&q=80",
    captionKey: "gallery.img5",
    span: "wide",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1600881333168-2ef49b341f30?w=900&q=80",
    captionKey: "gallery.img6",
    span: "tall",
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=900&q=80",
    captionKey: "gallery.img7",
    span: "normal",
  },
  {
    id: 8,
    src: "https://images.unsplash.com/photo-1637666062330-e34b70e0d0e0?w=900&q=80",
    captionKey: "gallery.img8",
    span: "normal",
  },
  {
    id: 9,
    src: "https://images.unsplash.com/photo-1583454155184-870a1f63aebc?w=900&q=80",
    captionKey: "gallery.img9",
    span: "normal",
  },
  {
    id: 10,
    src: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=900&q=80",
    captionKey: "gallery.img10",
    span: "wide",
  },
];

export const ABOUT_IMAGE =
  "https://images.unsplash.com/photo-1571731956672-f2b94d7dd0cb?w=900&q=80";

export const HERO_IMAGE =
  "https://images.unsplash.com/photo-1533560904424-a0c61dc306fc?w=1400&q=80";

export const WHY_ITEMS = [
  { id: "purpose", icon: "target", titleKey: "why.purpose.title", descKey: "why.purpose.desc" },
  { id: "improve", icon: "trend", titleKey: "why.improve.title", descKey: "why.improve.desc" },
  { id: "local", icon: "pin", titleKey: "why.local.title", descKey: "why.local.desc" },
  { id: "support", icon: "chat", titleKey: "why.support.title", descKey: "why.support.desc" },
];
