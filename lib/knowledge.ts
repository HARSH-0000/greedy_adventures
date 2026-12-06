type KnowledgeDocument = {
  id: string;
  title: string;
  keywords: string[];
  content: string;
  source: string;
};

const knowledgeBase: KnowledgeDocument[] = [
  {
    id: "pattaya-experience",
    title: "Pattaya tandem experience",
    keywords: ["pattaya", "thailand", "sea", "gulf", "altitude", "height", "freefall", "duration", "time", "first", "beginner", "experience", "dropzone"],
    content: "Pattaya, Thailand: Sea View Tandem Skydive at the Dropzone Thailand area. The published experience is approximately 13,000 feet, around 60 seconds of freefall, and 4–5 hours at the dropzone. No prior skydiving experience is needed. The jump includes a safety briefing, tandem instructor support, aircraft ascent and a certificate. The experience page lists year-round operation. The activity is weather-dependent and the crew/operator makes the final call.",
    source: "https://greedyadventures.com/destinations/pattaya/sea-view-tandem-skydive-pattaya"
  },
  {
    id: "pattaya-packages",
    title: "Pattaya packages and prices",
    keywords: ["pattaya", "package", "packages", "price", "cost", "eco", "deluxe", "vip", "cameraman", "camera", "video", "photo", "photos", "film", "filming", "included", "compare"],
    content: "Pattaya packages are priced per person: ECO ฿9,500 (tandem jump from 13,000 feet, certificate and insurance); Deluxe ฿12,500 (adds handycam video); VIP ฿14,000 (handycam, personal cameraman, photos and edited video); Double Cameraman ฿20,000 (two personal cameramen, handycam, photos and edited video). The package difference is primarily media coverage; the tandem jump is from the same advertised altitude. Do not convert currencies.",
    source: "https://greedyadventures.com/destinations/pattaya/sea-view-tandem-skydive-pattaya"
  },
  {
    id: "mount-abu-experience",
    title: "Mount Abu tandem experience",
    keywords: ["mount", "abu", "india", "rajasthan", "aravalli", "altitude", "height", "freefall", "duration", "time", "first", "beginner", "experience", "dropzone"],
    content: "Mount Abu, Rajasthan, India: the tandem experience is at Mount Abu / Abu Road, approximately 10,000 feet, and takes 3–4 hours. The page describes roughly 30 seconds of freefall. No experience is needed; an instructor guides the tandem jump after a briefing. The page says guests should bring government ID or a passport and wear sports clothing with closed shoes. Personal recording devices cannot accompany the jumper.",
    source: "https://greedyadventures.com/destinations/mount-abu/mount-abu-tandem-skydiving"
  },
  {
    id: "mount-abu-packages",
    title: "Mount Abu packages and prices",
    keywords: ["mount", "abu", "india", "package", "packages", "price", "cost", "handycam", "outside", "cameraman", "camera", "video", "photos", "filming", "included", "compare"],
    content: "Mount Abu packages are priced per person: Handycam Video ₹35,400 (safety briefing and equipment, tandem instructor, freefall/parachute descent/landing, first-jump certificate and handcam video); Outside Cameraman ₹47,200 (same experience and certificate with outside cameraman coverage). The page says participant insurance is not included. Do not convert currencies.",
    source: "https://greedyadventures.com/destinations/mount-abu/mount-abu-tandem-skydiving"
  },
  {
    id: "eligibility",
    title: "Eligibility and participant requirements",
    keywords: ["age", "adult", "child", "minor", "weight", "limit", "height", "eligible", "eligibility", "requirement", "requirements", "medical", "health", "id", "passport"],
    content: "The general Greedy Adventures terms state that tandem participants must be 18 or older with valid photo ID and give a general tandem weight limit of 100 kg. The Mount Abu experience page separately lists a minimum age of 12 with parental/guardian consent for ages 12–17, and a maximum weight of 113 kg with surcharges in two higher weight bands. These published requirements differ by page/operator, so do not present one limit as universal. Ask the crew to confirm the exact location-specific requirements before anyone books. Participants must disclose relevant medical conditions to the operator and the operator has final say on participation.",
    source: "https://greedyadventures.com/terms"
  },
  {
    id: "weather",
    title: "Weather, rescheduling and safety",
    keywords: ["weather", "rain", "wind", "cloud", "cancel", "cancellation", "reschedule", "refund", "safe", "safety", "delay"],
    content: "Skydiving depends on weather and operating conditions. The instructor or pilot may delay, shorten or stop an activity on safety grounds. The Mount Abu experience page says weather rescheduling is available without an additional jump charge. The homepage advertises free weather rescheduling or money back. Never promise a specific weather outcome or a jump slot; ask the crew to confirm the current policy for the selected experience.",
    source: "https://greedyadventures.com/terms"
  },
  {
    id: "booking",
    title: "Booking requests and payment",
    keywords: ["book", "booking", "reserve", "reservation", "date", "slot", "availability", "payment", "pay", "deposit", "confirm", "confirmation", "request"],
    content: "A booking submitted through Greedy Adventures is a request, not an automatic confirmed reservation. It is confirmed only after Greedy Adventures confirms it with the operator. The terms say nothing is charged on the website and no card details are entered there; payment is usually made to the operator directly on the day. Fixed-date courses or trips may require a deposit only when disclosed and agreed in writing. The assistant must never claim a date is available or a booking is confirmed.",
    source: "https://greedyadventures.com/terms"
  },
  {
    id: "contact",
    title: "Contact the Greedy Adventures crew",
    keywords: ["contact", "human", "person", "crew", "whatsapp", "phone", "call", "speak", "help", "support", "agent"],
    content: "For a human answer, contact Greedy Adventures on WhatsApp or phone at +91 95357 68554. The official contact page says WhatsApp is the fastest channel and that the crew usually replies within the hour. Do not promise a response time; present it as the website's published guidance.",
    source: "https://greedyadventures.com/contact"
  },
  {
    id: "pattaya-pickup",
    title: "Pattaya pickup and location",
    keywords: ["bangkok", "pickup", "transfer", "transport", "location", "where", "address", "pattaya", "rayong", "dropzone"],
    content: "The Pattaya experience operates with Dropzone Thailand in the Pattaya / Rayong area. Bangkok pickup can be requested; the operator contacts the guest to confirm arrangements and quote the additional cost. Do not invent a pickup price.",
    source: "https://greedyadventures.com/destinations/pattaya/sea-view-tandem-skydive-pattaya"
  }
];

const stopWords = new Set([
  "a", "an", "and", "are", "as", "at", "be", "can", "do", "for", "from",
  "how", "i", "if", "in", "is", "it", "me", "my", "of", "on", "or", "the",
  "to", "what", "when", "where", "which", "who", "why", "with", "you", "your"
]);

function tokenize(value: string) {
  return value.toLowerCase()
    .replace(/[^a-z0-9₹฿]+/g, " ")
    .split(/\s+/)
    .filter((token) => token.length > 1 && !stopWords.has(token));
}

export function retrieveKnowledge(query: string, limit = 5) {
  const queryTokens = new Set(tokenize(query));
  if (queryTokens.size === 0) return [];

  return knowledgeBase
    .map((document) => {
      const searchable = new Set([
        ...tokenize(document.title),
        ...tokenize(document.content),
        ...document.keywords.flatMap(tokenize)
      ]);
      const score = [...queryTokens].reduce(
        (total, token) => total + (searchable.has(token) ? 1 : 0),
        0
      );
      return { document, score };
    })
    .filter((match) => match.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ document }) => document);
}

export function buildKnowledgeContext(documents: KnowledgeDocument[]) {
  if (documents.length === 0) {
    return "NO RELEVANT VERIFIED INFORMATION WAS RETRIEVED. Do not answer factual questions from general knowledge. Say that the crew needs to confirm the detail and offer the official contact number.";
  }

  return documents.map((document) =>
    "TOPIC: " + document.title +
    "\nVERIFIED INFORMATION: " + document.content +
    "\nOFFICIAL SOURCE: " + document.source
  ).join("\n\n");
}
