export const CONTACT = {
  address: "Jl. Danau Beratan, Gg. XI No. 14, Sanur Kauh, Denpasar, Bali 80227",
  maps: "https://goo.gl/maps/N8LajxfUDkPw8Akr9",
  email: "info@yogaumahshakti.com",
  phone: "+62 819 9955 8868",
  whatsapp: "https://wa.me/6281999558868",
  instagram: "https://instagram.com/umahshakti.yoga",
  facebook: "https://facebook.com/yogaumahshaktibali",
  youtubeId: "yf9iROdqKOY",
};

export const waLink = (text: string) =>
  `${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;

export const NAV = [
  { id: "classes", label: "Classes" },
  { id: "schedule", label: "Schedule" },
  { id: "programs", label: "Programs" },
  { id: "training", label: "Teacher Training" },
  { id: "private", label: "Private" },
  { id: "contact", label: "Contact" },
];

export type Day = "Sun" | "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat";

export type Slot = { time: string; name: string; teacher: string };

export const SCHEDULE: { day: Day; full: string; slots: Slot[] }[] = [
  { day: "Sun", full: "Sunday", slots: [{ time: "08.30 – 10.00", name: "Ashtanga LED Class", teacher: "Sandy Nug" }] },
  {
    day: "Mon",
    full: "Monday",
    slots: [
      { time: "08.30 – 10.00", name: "Beginner Yoga", teacher: "Lilik Manuaba" },
      { time: "18.00 – 19.30", name: "Gentle Flow", teacher: "Umah Shakti Team" },
    ],
  },
  {
    day: "Tue",
    full: "Tuesday",
    slots: [
      { time: "08.30 – 10.00", name: "Ashtanga Inspire", teacher: "Dewi Kokoszko" },
      { time: "18.00 – 19.30", name: "Beginner Yoga", teacher: "Devi Pande" },
    ],
  },
  {
    day: "Wed",
    full: "Wednesday",
    slots: [
      { time: "08.30 – 10.00", name: "Power Yoga", teacher: "Devi Pande" },
      { time: "18.00 – 19.00", name: "Yin Yoga", teacher: "Tjok Mirah" },
    ],
  },
  {
    day: "Thu",
    full: "Thursday",
    slots: [
      { time: "08.30 – 10.00", name: "Vinyasa All Level", teacher: "Lilik Manuaba" },
      { time: "18.00 – 19.30", name: "Mindful Vinyasa", teacher: "Tjok Mirah" },
    ],
  },
  {
    day: "Fri",
    full: "Friday",
    slots: [
      { time: "08.30 – 10.00", name: "Hatha Flow", teacher: "Umah Shakti Team" },
      { time: "18.00 – 19.30", name: "Creative Vinyasa", teacher: "Dindha Lee" },
    ],
  },
  {
    day: "Sat",
    full: "Saturday",
    slots: [
      { time: "07.00 – 08.30", name: "Morning Yin Yang", teacher: "Tjok Mirah" },
      { time: "08.30 – 10.00", name: "Anti Gravity", teacher: "Manohara" },
    ],
  },
];

export const CLASSES = [
  { name: "Anti Gravity", price: "125.000", img: "main-antigravity-umahshakti-7-ed.jpg" },
  { name: "Beginner Yoga", price: "90.000", img: "umah-shakti-beginner-yoga-2.jpeg" },
  { name: "Hatha Flow", price: "90.000", img: "hatha-flow-umahshakti1-ed.jpg" },
  { name: "Power Yoga", price: "90.000", img: "ed-power-yoga-umahshakti4.jpg" },
  { name: "Morning Yin Yang", price: "90.000", img: "ed-main-morning-yin-yang-umahshakti3.jpg" },
  { name: "Mindful Vinyasa", price: "90.000", img: "ed-mindful-vinyasa-umahshakti1.jpg" },
  { name: "Ashtanga LED Class", price: "90.000", img: "ed-ashtanga-all-level-umahshakti1.jpg" },
  { name: "Ashtanga Inspire", price: "90.000", img: "umah-shakti-yoga-teacher-training-2.jpg" },
  { name: "Creative Vinyasa", price: "90.000", img: "vinyasa-flow-umahshakti1.jpg" },
  { name: "Gentle Flow", price: "90.000", img: "hb-ser-small.jpg" },
  { name: "Yin Yoga", price: "90.000", img: "yin-yoga.jpg" },
  { name: "Vinyasa All Level", price: "90.000", img: "umah-shakti-beginner-yoga-4.jpg" },
];

/** Drop-in price for a class name. */
export const priceFor = (name: string) => CLASSES.find((c) => c.name === name)?.price;

/** First weekly slot for a class name, used for the card meta line. */
export function slotFor(name: string) {
  for (const d of SCHEDULE) {
    const s = d.slots.find((x) => x.name === name);
    if (s) return { day: d.full, ...s };
  }
  return null;
}

export const TEACHERS = [
  { name: "Lilik Manuaba", role: "Founder", img: "umahshakti-lilik.jpg" },
  { name: "Manohara", role: "Anti Gravity", img: "manohara-yoga-umah-shakti.jpg" },
  { name: "Tjok Mirah", role: "Soul Healer", img: "tjok-mirah-yoga-umah-shakti.jpg" },
  { name: "Devi Pande", role: "Power Hatha", img: "umahshakti-devi.jpg" },
  { name: "Via Wijaya", role: "Philosophy", img: "umahshakti-via.jpg" },
  { name: "Dindha Lee", role: "Vinyasa", img: "dindha-lee-yoga-umah-shakti.jpg" },
  { name: "Sandy Nug", role: "Ashtanga", img: "foto-sandy.jpg" },
];

export const PROGRAMS = [
  { name: "200 Hr Yoga Multi Style Immersion", length: "25 days", place: "At our shala", price: "16.000.000", img: "200hr-multistyle-yoga-workshop-sanur-8.jpeg" },
  { name: "50 Hr Aerial / Anti Gravity Immersion", length: "6 days", place: "At our shala", price: "6.000.000", img: "aerial3.jpg" },
  { name: "50 Hr Hatha Vinyasa Immersion", length: "9 days", place: "At our shala", price: "6.000.000", img: "hathavinyasa-yoga-workshop-sanur.jpg" },
  { name: "50 Hr Yin Yoga Immersion", length: "5 days", place: "At our shala", price: "6.000.000", img: "50hr-yin-yoga-immersions-sanur.jpg" },
  { name: "Balinese Weekend Yoga Retreat", length: "3 days", place: "At our shala", price: "2.750.000", img: "umah-shakti-retreat-mind-body-spirit.jpg" },
  { name: "Weekend Glamping Wellness", length: "2 days", place: "Petang, Badung", price: "1.050.000", img: "banner-umah-shakti-glamping-wellness.jpg" },
  { name: "Wellness & Vegetarianism Workshop", length: "1 day", place: "At our shala", price: "825.000", img: "wellness-and-vegetarianism-workshop-banner.jpeg" },
  { name: "Melukat — Balinese Water Purification", length: "1 day", place: "Family temple", price: "450.000", img: "melukat3.jpg" },
  { name: "Trataka & Nadi Shodhana", length: "1 day", place: "At our shala", price: "300.000", img: "trataka-and-nadi-shodhana-yoga-sanur.jpg" },
];

export const TRAINERS = [
  { name: "Manohara", cred: "E-RYT 500 · Lead trainer", img: "manohara-yoga-umah-shakti.jpg" },
  { name: "Dindha Lee", cred: "RYT 200 · Class trainer", img: "dindha-lee-yoga-umah-shakti.jpg" },
  { name: "Tjok Mirah", cred: "Bali culture trainer", img: "tjok-mirah-yoga-umah-shakti.jpg" },
];
