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
  { label: "Digital Transformation", bg: colors.white, fg: colors.navy, rot: 3 },
  { label: "UNICEF Projects", bg: colors.orange, fg: colors.navy, rot: -2 },
  { label: "Built In-House", bg: colors.yellow, fg: colors.navy, rot: 5 },
  { label: "Government Services", bg: colors.blue, fg: colors.navy, rot: -3 },
];

export const siteUrl = "https://dsti.gov.sl/";

export const projects = 26;

type Launch = { month?: string; name: string; note?: string; bg: string; fg: string; rot: number };

export const launches: Launch[] = [
  { name: "SLNMC Nursing Digital Regulatory Platform", bg: colors.white, fg: colors.navy, rot: -1.5 },
  { name: "EDSA Fault Reporting Chatbot", bg: colors.green, fg: colors.navy, rot: 1 },
  { name: "ECOWAS Registration Portal", note: "For the ECOWAS Mid-Year Summit 2026", bg: colors.yellow, fg: colors.navy, rot: -1 },
  { month: "Sep", name: "National AI and Deepfake Awareness Campaign", bg: colors.orange, fg: colors.navy, rot: 1.5 },
  { name: "WAN Hub soft launch", bg: colors.white, fg: colors.navy, rot: -1 },
  { name: "PReSTrack national rollout", bg: colors.navy, fg: colors.white, rot: 2 },
  { name: "AHPC Digital Regulatory Platform", bg: colors.yellow, fg: colors.navy, rot: -2 },
  { name: "Leh Wi Tok sign-language app", bg: colors.green, fg: colors.navy, rot: 1 },
];

export const prestrack = {
  rollout: "Rolled out nationally in September 2026.",
  stats: [
    { value: "337", label: "health facilities", note: "25 hospitals and 312 community health centres" },
    { value: "16/16", label: "districts" },
    { value: "1,090", label: "pregnant women registered since rollout" },
    { value: "286", label: "high-risk pregnancies identified" },
  ],
  pilot: "Pilot: 11,000 women registered, 1,000 medical staff trained.",
  stakeholders: ["MoH", "UNFPA", "UNICEF", "DSTI"],
};

type Regulator = { code: string; status?: string; details: string[] };

export const regulators: Regulator[] = [
  {
    code: "SLNMC",
    status: "Launched",
    details: ["18,000+ nurses and midwives served", "12,100 user accounts", "8,453 registrations processed", "Hakil FAQ assistant built in"],
  },
  { code: "AHPC", status: "Launched 7 December 2026", details: ["25+ sub-cadres", "9+ processes digitised"] },
  { code: "Pharmacy Board", status: "Requirements gathering complete", details: [] },
  { code: "SLMDA", details: ["30 doctors trained in AI", "16 to 18 November 2026"] },
];

export const hubs2026 = [
  { name: "IPAM", certified: 4161, girls: 2480, boys: 1681 },
  { name: "FBC", certified: 2162, girls: 1283, boys: 879 },
  { name: "EBK, Makeni", certified: 1635, girls: 847, boys: 778 },
  { name: "ETU, Kenema", certified: 616, girls: 346, boys: 270 },
];

const hubTotal = (key: "certified" | "girls" | "boys") => hubs2026.reduce((sum, h) => sum + h[key], 0);

export const certified = {
  total: hubTotal("certified"),
  girls: hubTotal("girls"),
  boys: hubTotal("boys"),
  perDot: 100,
  allTime: "84,000+",
  why: "More girls than boys gained digital skills this year.",
};

export const aiTrainees = [
  { group: "doctors", count: 30 },
  { group: "Internal Affairs staff", count: 30 },
  { group: "Africell staff", count: 30 },
];

export const aiTrained = aiTrainees.reduce((sum, t) => sum + t.count, 0);

export const trainedTotal = certified.total + aiTrained;

export const girlsShare = Math.round((certified.girls / certified.total) * 100);

export const fmt = (n: number) => n.toLocaleString("en-US");

export const deepfake = {
  launched: "Officially launched in Freetown, September 2026",
  reached: "1,300+",
  districtsConsulted: 15,
  districtsTotal: 16,
  regions: 4,
  workshops: "4",
};

export const lehWiTok = {
  photo: "/leh-wi-tok-launch.jpg",
  photoAlt: "Leh Wi Tok launch in Makeni, with partners holding a tablet showing the app",
  caption: "Makeni, December",
  downloads: "100+",
  videos: "900+",
  platforms: "Android live on Google Play. iOS on the way.",
};

export const sheInnovate = {
  name: "She Innovate Challenge 2026",
  about: "An all-girls innovation pitch challenge with UNICEF and the Christex Foundation.",
  stages: [
    { value: "150", label: "applied" },
    { value: "50", label: "finalists" },
  ],
  finale: { label: "Grand finale", headline: "Top 3 selected", note: "The strongest pitches of the challenge." },
};

export const govServices = [
  { name: "ACC Asset Declaration", value: "15,554", label: "declarations submitted", note: "From 224 MDAs", bg: colors.orange, fg: colors.navy },
  { name: "EDSA Chatbot", value: "243", label: "cases recorded so far", note: "Built for 500,000+ citizens", bg: colors.green, fg: colors.navy },
  { name: "ECOWAS Registration Portal", value: "1,180", label: "delegates registered", note: "2,168 access passes", bg: colors.yellow, fg: colors.navy },
  { name: "iGIS", value: "960", label: "schools mapped", note: "Plus 1,400 health facilities, across 16 districts", bg: colors.blue, fg: colors.navy },
];

export const inHouse = [
  { name: "Kuma", what: "Krio voice and text AI", status: "Live at kuma.dsti.gov.sl, 2+ hours of speech data so far", bg: colors.white, rot: -2 },
  { name: "Hakil", what: "An AI assistant for every MDA", status: "Live at SLNMC, added with one line of code", bg: colors.green, rot: 1.5 },
  { name: "Info.gov.sl", what: "The central government information portal", status: "Built and tested, MDA onboarding next", bg: colors.orange, rot: -1 },
  { name: "AFELS", what: "For 11,000+ RSLAF members", status: "80% complete", bg: colors.blue, rot: 2 },
  { name: "Climate Stakeholder Dashboard", status: "Phase I complete", bg: colors.white, rot: -1.5 },
];

type Event = { name: string; place: string; month?: string; ink: string; rot: number };

export const events: { why: string; list: Event[] } = {
  why: "Showing up where Sierra Leone's digital future is decided.",
  list: [
    { name: "AI and Deepfake campaign launch", place: "Freetown", month: "Sep", ink: colors.yellow, rot: -6 },
    { name: "ECOWAS Mid-Year Summit accreditation", place: "Freetown", ink: colors.green, rot: 4 },
    { name: "Timbuktoo UniPod Innovation Hub launch", place: "FBC", month: "Jul", ink: colors.orange, rot: 3 },
    { name: "Salone Business Connect, Bo edition, with ITC", place: "Bo", month: "Nov", ink: colors.blue, rot: -4 },
    { name: "DPGA Annual Members Meeting", place: "Paris", month: "Nov", ink: colors.white, rot: -3 },
    { name: "She Innovate grand finale", place: "FBC", month: "Dec", ink: colors.yellow, rot: 5 },
  ],
};

export const activities = {
  why: "Every partnership brings a service closer to citizens.",
  list: [
    { partner: "Ministry of Lands, JICA, Aero Toyota", what: "National base map", bg: colors.white, rot: -1.5 },
    { partner: "Sierra Leone Police", what: "ICT training programme", bg: colors.navy, rot: 1 },
    { partner: "UNICEF", what: "Project Giga school connectivity", bg: colors.yellow, rot: -1 },
    { partner: "MoPED", what: "Data for national planning", bg: colors.blue, rot: 1.5 },
    { partner: "Ministry of Health (DPHC)", what: "Primary health care systems", bg: colors.orange, rot: -1 },
    { partner: "CRS", what: "Spatial data workshop for government staff", bg: colors.white, rot: 1 },
  ],
};

export const mous = [
  { name: "SLRA", what: "Roads Authority: road asset management", bg: colors.white },
  { name: "ISOC", what: "Internet Society: digital inclusion and online safety", bg: colors.yellow },
  { name: "CRS", what: "Catholic Relief Services: geospatial data", bg: colors.green },
  { name: "Limkokwing", what: "University partnership: skills and youth", bg: colors.blue },
  { name: "OARG", what: "Intellectual property and innovation", bg: colors.white },
  { name: "Pharmacy Board", what: "Digital pharmaceutical regulation", bg: colors.orange },
  { name: "Fire Force", what: "Digital emergency response", bg: colors.yellow },
  { name: "SLMDC", what: "Medical and Dental Council: digital regulation", bg: colors.blue },
  { name: "SLMDA", what: "Medical and Dental Association: AI and digital health", bg: colors.green },
];

export const months = [
  { month: "Jan", text: "SLNMC platform launched; climate dashboard; SLRA MoU" },
  { month: "Feb", text: "Mapping and disaster-risk talks with JICA" },
  { month: "Mar", text: "Executive AI and cyber training; 20 Digital Champions; AFELS board demo" },
  { month: "Apr", text: "EDSA WhatsApp chatbot launched; 125 Tech 101 graduates" },
  { month: "May", text: "373 hub graduates in Kenema and Makeni" },
  { month: "Jun", text: "MoUs with ISOC, CRS and Limkokwing; Leh Wi Tok validated" },
  { month: "Jul", text: "120+ Tech for Kids grads; deepfake campaign begins" },
  { month: "Aug", text: "WAN Hub soft launch; largest Tech 101 class; Pharmacy Board MoU" },
  { month: "Sep", text: "National AI and Deepfake Awareness Campaign launched; PReSTrack goes national" },
  { month: "Oct", text: "DSTI solutions shown to security and civil agencies" },
  { month: "Nov", text: "Salone Business Connect in Bo; AI training for doctors and Internal Affairs" },
  { month: "Dec", text: "AHPC platform and Leh Wi Tok launched; She Innovate finale" },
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

export const proposals2027 = [
  { name: "Integrated Health Workforce Platform", bg: colors.white, fg: colors.navy },
  { name: "PReSTrack app for pregnant women", bg: colors.navy, fg: colors.white },
  { name: "Open-source LMS platform", bg: colors.yellow, fg: colors.navy },
  { name: "Single sign-on for GoSL services", bg: colors.green, fg: colors.navy },
  { name: "Disability registry and app, with UNFPA", bg: colors.blue, fg: colors.navy },
  { name: "Leh Wi Tok V2", bg: colors.white, fg: colors.navy },
];

export const topLaunches = ["PReSTrack national rollout", "AHPC platform", "EDSA Chatbot", "Deepfake campaign", "Leh Wi Tok"];

export const topPartners = ["UNICEF", "MoH", "UNFPA", "EDSA", "ACC"];

export const summaryTiles = [
  { value: String(launches.length), label: "launches", bg: colors.navy, fg: colors.white },
  { value: prestrack.stats[0].value, label: "facilities on PReSTrack", bg: colors.white, fg: colors.navy },
  { value: govServices[0].value, label: "asset declarations", bg: colors.yellow, fg: colors.navy },
  { value: String(mous.length), label: "new MoUs", bg: colors.blue, fg: colors.navy },
];

export const scenes = [
  { id: "intro", bg: colors.navy, light: false, duration: 4500 },
  { id: "big-year", bg: colors.orange, light: true, duration: 4500 },
  { id: "projects", bg: colors.green, light: true, duration: 5000 },
  { id: "launched", bg: colors.blue, light: true, duration: 6500 },
  { id: "events", bg: colors.navy, light: false, duration: 7000 },
  { id: "activities", bg: colors.green, light: true, duration: 7000 },
  { id: "prestrack", bg: colors.navy, light: false, duration: 7000 },
  { id: "health", bg: colors.orange, light: true, duration: 7500 },
  { id: "trained", bg: colors.navy, light: false, duration: 7500 },
  { id: "verify", bg: colors.yellow, light: true, duration: 6000 },
  { id: "leh-wi-tok", bg: colors.orange, light: true, duration: 5500 },
  { id: "she-innovate", bg: colors.green, light: true, duration: 6000 },
  { id: "gov-services", bg: colors.navy, light: false, duration: 7000 },
  { id: "in-house", bg: colors.yellow, light: true, duration: 7000 },
  { id: "mous", bg: colors.navy, light: false, duration: 7000 },
  { id: "months", bg: colors.navy, light: false, duration: 7500 },
  { id: "busiest-month", bg: colors.blue, light: true, duration: 6500 },
  { id: "looking-2027", bg: colors.orange, light: true, duration: 6000 },
  { id: "summary", bg: colors.navy, light: false, duration: 0 },
] as const;

export type SceneId = (typeof scenes)[number]["id"];
