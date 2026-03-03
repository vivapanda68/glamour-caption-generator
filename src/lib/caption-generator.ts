import type {
  CaptionFormData,
  CaptionResult,
  GeneratedCaption,
  Mood,
  ServiceType,
} from "./types";
import { generateHashtags } from "./hashtags";

const HOOKS: Record<Lowercase<Mood>, readonly string[]> = {
  elegant: [
    "Elegance at your fingertips ✨",
    "Pure perfection 🤍",
    "Luxury in every detail ✨",
    "Where art meets elegance ✨",
    "Sophistication, redefined 🤍",
    "Grace in every stroke ✨",
  ],
  fun: [
    "Ready to turn heads? 💅",
    "New nails, who dis? ✨",
    "Weekend-ready 💅",
    "Obsessed is an understatement 😍",
    "Main character energy 💅",
    "Fresh set, fresh start ✨",
  ],
  seasonal: [
    "Spring vibes on your tips 🌸",
    "Summer glow ☀️",
    "Holiday sparkle ✨",
    "Seasonal perfection 🍂",
    "Winter wonderland nails ❄️",
    "Cozy season calls for pretty nails 🍁",
  ],
  minimal: [
    "✨",
    "Perfection.",
    "Details matter.",
    "Less is more.",
    "Simply stunning.",
    "Clean. Classic. Beautiful.",
  ],
};

const BODIES: Record<ServiceType, readonly string[]> = {
  Shellac: [
    "Flawless shellac set that lasts and lasts.",
    "Long-lasting shellac perfection — chip-free and gorgeous.",
    "Classic shellac beauty that speaks for itself.",
    "Shellac done right — glossy, smooth, and stunning.",
  ],
  Acrylic: [
    "Stunning acrylic set custom-crafted to perfection.",
    "Custom acrylic design that's pure artistry.",
    "Acrylic artistry — strong, beautiful, and uniquely yours.",
    "Bold acrylic set that makes a statement.",
  ],
  "UV Gel": [
    "UV gel perfection — lightweight and flawless.",
    "Gorgeous gel nails with a mirror-like shine.",
    "UV gel artistry that's smooth and stunning.",
    "Gel nails done to perfection — every single time.",
  ],
  "Bio Gel": [
    "Bio gel set for a natural, healthy look.",
    "Gentle on nails, stunning in style — bio gel at its finest.",
    "Natural beauty enhanced with bio gel perfection.",
    "Bio gel — because healthy nails are beautiful nails.",
  ],
  "Solar Gel": [
    "Solar gel perfection — vibrant colour that lasts.",
    "Long-lasting solar gel with an incredible shine.",
    "Solar gel set — bold colour, flawless finish.",
  ],
  "Nail Art": [
    "Hand-painted nail art that tells a story.",
    "Wearable art — custom nail design at its finest.",
    "Nail art so good, you won't stop staring.",
    "Every nail is a tiny masterpiece.",
  ],
  Pedicure: [
    "Luxury pedicure — because your feet deserve the best.",
    "Pampered from toe to tip with our luxury pedicure.",
    "Treat your feet to the luxury they deserve.",
    "Relaxation starts from the ground up — luxury pedicure perfection.",
  ],
  "Lash Extensions": [
    "Lash extensions that open up your world.",
    "Wake up flawless with stunning lash extensions.",
    "Custom lash extensions — your perfect flutter awaits.",
    "Volume, length, drama — lash extensions done right.",
  ],
  "Lash Lift": [
    "Natural lashes, elevated — our lash lift magic.",
    "Lash lift perfection — your eyes have never looked better.",
    "Effortless beauty with a professional lash lift.",
    "Natural lashes taken to the next level.",
  ],
  "Head Spa": [
    "Pure relaxation with our signature head spa treatment.",
    "Reset and refresh with a luxury head spa experience.",
    "Self-care starts at the top — head spa bliss.",
    "Unwind with the ultimate head spa experience.",
  ],
  Combo: [
    "The ultimate combo — nails and beauty in perfect harmony.",
    "Why choose one when you can have it all?",
    "Full glam combo — because you deserve the works.",
  ],
};

const ENGAGING_CTAS = [
  "Which style is your fave? Drop a 💅 below!",
  "Tag someone who needs this look!",
  "Would you try this style? Comment below! 👇",
  "Double-tap if you love this look! 💕",
  "Save this for your next appointment inspo! 📌",
];

function pickRandom<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function buildCaptionText(
  hook: string,
  body: string,
  styleNotes: string,
  artistName: string,
  location: string,
  cta: string
): string {
  const parts: string[] = [hook, ""];

  const bodyWithNotes = styleNotes
    ? `${body} ${styleNotes} — designed just for you.`
    : body;
  parts.push(bodyWithNotes);
  parts.push("");

  if (artistName) {
    parts.push(`Nails by ${artistName}`);
  }
  parts.push(`📍 ${location}`);
  parts.push("");
  parts.push(cta);

  return parts.join("\n");
}

function generateClassic(data: CaptionFormData): GeneratedCaption {
  const moodKey = data.mood.toLowerCase() as Lowercase<Mood>;
  const hook = pickRandom(HOOKS[moodKey]);
  const body = pickRandom(BODIES[data.serviceType]);
  const cta = "Book your appointment — link in bio 💅";

  return {
    style: "Classic",
    text: buildCaptionText(
      hook,
      body,
      data.styleNotes,
      data.artistName,
      data.location,
      cta
    ),
  };
}

function generateEngaging(data: CaptionFormData): GeneratedCaption {
  const funHooks = [...HOOKS.fun, ...HOOKS[data.mood.toLowerCase() as Lowercase<Mood>]];
  const hook = pickRandom(funHooks);
  const body = pickRandom(BODIES[data.serviceType]);
  const engagingCta = pickRandom(ENGAGING_CTAS);
  const cta = `${engagingCta}\n\nBook your appointment — link in bio 💅`;

  return {
    style: "Engaging",
    text: buildCaptionText(
      hook,
      body,
      data.styleNotes,
      data.artistName,
      data.location,
      cta
    ),
  };
}

function generateMinimal(data: CaptionFormData): GeneratedCaption {
  const hook = pickRandom(HOOKS.minimal);
  const shortBody = data.styleNotes
    ? `${data.serviceType} | ${data.styleNotes}`
    : data.serviceType;

  const parts: string[] = [hook, ""];
  parts.push(shortBody);

  if (data.artistName) {
    parts.push(`Nails by ${data.artistName}`);
  }
  parts.push(`📍 ${data.location}`);
  parts.push("");
  parts.push("Link in bio 💅");

  return {
    style: "Minimal",
    text: parts.join("\n"),
  };
}

export function generateCaptions(data: CaptionFormData): CaptionResult {
  const captions: GeneratedCaption[] = [
    generateClassic(data),
    generateEngaging(data),
    generateMinimal(data),
  ];

  const hashtags = generateHashtags(data.location, data.serviceType);

  return {
    id: crypto.randomUUID(),
    formData: data,
    captions,
    hashtags,
    createdAt: new Date().toISOString(),
  };
}
