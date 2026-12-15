export const colors = {
  navy: "#1F2041",
  navySoft: "#262852",
  orange: "#E87232",
  green: "#00FF7F",
  blue: "#2190FF",
  yellow: "#E8E81E",
  white: "#FFFFFF",
} as const;

export type Sticker = { label: string; bg: string; fg: string; rot: number };

export const sectors: Sticker[] = [
  { label: "Health", bg: colors.navy, fg: colors.white, rot: -4 },
  { label: "Digital transformation", bg: colors.white, fg: colors.navy, rot: 3 },
  { label: "UNICEF programmes", bg: colors.orange, fg: colors.navy, rot: -2 },
  { label: "Built in-house", bg: colors.yellow, fg: colors.navy, rot: 5 },
  { label: "Government services", bg: colors.blue, fg: colors.navy, rot: -3 },
];

export const siteUrl = "https://dsti.gov.sl/";

export const projects = 21;

export const launches = [
  { month: "Jan", name: "SLNMC regulatory platform", bg: colors.white, fg: colors.navy, rot: -1.5 },
  { month: "Jan", name: "Climate and Environment Dashboard", bg: colors.yellow, fg: colors.navy, rot: 1 },
  { month: "Apr", name: "EDSA WhatsApp Chatbot", bg: colors.green, fg: colors.navy, rot: -1 },
  { month: "Jul", name: "ICT training programme for the Police", bg: colors.white, fg: colors.navy, rot: 1.5 },
  { month: "Jul", name: "National AI and Deepfake Awareness Campaign", bg: colors.orange, fg: colors.navy, rot: -1 },
  { month: "Aug", name: "WAN Hub soft launch", bg: colors.yellow, fg: colors.navy, rot: 2 },
  { month: "Dec", name: "Leh Wi Tok app", bg: colors.green, fg: colors.navy, rot: -2 },
  { month: "Dec", name: "AHPC regulatory platform", bg: colors.navy, fg: colors.white, rot: 1 },
];

export const health = {
  regulators: [
    { code: "SLNMC", name: "Nursing and Midwifery Council", detail: "18,000+ health workers" },
    { code: "AHPC", name: "Allied Health Professions Council", detail: "Launched in December" },
    { code: "SLMDC", name: "Medical and Dental Council", detail: "In progress" },
    { code: "Pharmacy Board", detail: "MoU signed in August" },
  ],
  prestrackFacilities: "200",
};

export const months = [
  { month: "Jan", text: "SLNMC platform launched; climate dashboard; SLRA MoU" },
  { month: "Feb", text: "Mapping and disaster-risk talks with JICA" },
  { month: "Mar", text: "Executive AI and cyber training; 20 Digital Champions" },
  { month: "Apr", text: "EDSA WhatsApp chatbot launched; 125 Tech 101 graduates" },
  { month: "May", text: "373 hub graduates in Kenema and Makeni" },
  { month: "Jun", text: "MoUs with ISOC, CRS and Limkokwing; Leh Wi Tok validated" },
  { month: "Jul", text: "120+ Tech for Kids grads; deepfake campaign begins" },
  { month: "Aug", text: "WAN Hub soft launch; largest Tech 101 class; Pharmacy Board MoU" },
  { month: "Sep", text: "Campaign reaches all 16 districts; Fire Force MoU" },
  { month: "Oct", text: "DSTI solutions shown to security and civil agencies" },
  { month: "Nov", text: "Salone Business Connect in Bo; AI training for doctors" },
  { month: "Dec", text: "Leh Wi Tok and the AHPC platform launched" },
];

export const training = {
  thisYear: "1,100+",
  dots: 110,
  allTime: "84,000+",
};

export const deepfake = {
  reached: "1,300+",
  districts: 16,
};

export const lehWiTok = {
  photo: "/leh-wi-tok-launch.jpg",
  photoAlt: "Leh Wi Tok launch in Makeni, with partners holding a tablet showing the app",
  caption: "Makeni, December",
  downloads: "100+",
};

export const mous = [
  { name: "SLRA", month: "Jan", what: "Roads Authority: road asset management", bg: colors.white },
  { name: "ISOC", month: "Jun", what: "Internet Society: digital inclusion and online safety", bg: colors.yellow },
  { name: "CRS", month: "Jun", what: "Catholic Relief Services: geospatial data", bg: colors.green },
  { name: "Limkokwing", month: "Jun", what: "University partnership: skills and youth", bg: colors.blue },
  { name: "OARG", month: "Jul", what: "Intellectual property and innovation", bg: colors.white },
  { name: "Pharmacy Board", month: "Aug", what: "Digital pharmaceutical regulation", bg: colors.orange },
  { name: "Fire Force", month: "Sep", what: "Digital emergency response", bg: colors.yellow },
];

export const busiestMonth = {
  name: "July",
  stories: 9,
  totalStories: 53,
  storiesPerMonth: [5, 2, 6, 6, 2, 6, 9, 5, 3, 0, 5, 4],
  monthInitials: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
  highlightIndex: 6,
  firstWeekday: 2,
  days: 31,
  storyDays: { 1: colors.green, 3: colors.yellow, 8: colors.orange, 11: colors.orange, 14: colors.green, 24: colors.yellow, 31: colors.blue } as Record<number, string>,
  doubleDays: [14, 31],
};

export const topLaunches = ["Deepfake campaign", "EDSA Chatbot", "Leh Wi Tok", "AHPC platform", "WAN Hub"];

export const topPartners = ["UNICEF", "AHPC", "CRS", "EDSA", "MoCTI"];

export const summaryTiles = [
  { value: "21", label: "projects", bg: colors.navy, fg: colors.white },
  { value: "8", label: "launches", bg: colors.white, fg: colors.navy },
  { value: "7", label: "new MoUs", bg: colors.yellow, fg: colors.navy },
  { value: "16/16", label: "districts", bg: colors.blue, fg: colors.navy },
];

export const scenes = [
  { id: "intro", bg: colors.navy, light: false, duration: 4500 },
  { id: "big-year", bg: colors.orange, light: true, duration: 4000 },
  { id: "projects", bg: colors.green, light: true, duration: 5000 },
  { id: "launched", bg: colors.blue, light: true, duration: 6500 },
  { id: "health", bg: colors.orange, light: true, duration: 7000 },
  { id: "trained", bg: colors.navy, light: false, duration: 7000 },
  { id: "verify", bg: colors.yellow, light: true, duration: 6000 },
  { id: "leh-wi-tok", bg: colors.orange, light: true, duration: 5500 },
  { id: "mous", bg: colors.navy, light: false, duration: 7000 },
  { id: "months", bg: colors.navy, light: false, duration: 9000 },
  { id: "busiest-month", bg: colors.blue, light: true, duration: 6500 },
  { id: "summary", bg: colors.navy, light: false, duration: 0 },
] as const;

export type SceneId = (typeof scenes)[number]["id"];
