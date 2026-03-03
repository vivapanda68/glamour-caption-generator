import type { Location, ServiceType, GeneratedHashtags } from "./types";

const PRIMARY_HASHTAGS = [
  "glamournaillounge",
  "wherenailsmeetglamour",
  "luxurynails",
  "gtanails",
  "nailsalon",
  "nailart",
  "nailsofinstagram",
] as const;

const LOCATION_HASHTAGS: Record<Location, readonly string[]> = {
  "Richmond Hill": [
    "richmondhill",
    "richmondhillnails",
    "richmondhhillbeauty",
    "yorkregion",
  ],
  Aurora: ["auroraontario", "auroranails", "aurorabeauty"],
  Newmarket: ["newmarketontario", "newmarketnails", "newmarketbeauty"],
};

const SERVICE_HASHTAGS: Record<ServiceType, readonly string[]> = {
  Shellac: ["shellacnails", "shellacmanicure", "longlastingnails"],
  Acrylic: ["acrylicnails", "acrylicset", "nailextensions"],
  "UV Gel": ["gelnails", "gelnailart", "uvgel"],
  "Bio Gel": ["biogelnails", "biogel", "naturalnails"],
  "Solar Gel": ["solargel", "solargelnails"],
  "Nail Art": ["naildesign", "nailartist", "handpaintednails", "nailinspo"],
  Pedicure: ["pedicure", "luxurypedicure", "feettreat", "toenails"],
  "Lash Extensions": ["lashextensions", "classiclashes", "volumelashes"],
  "Lash Lift": ["lashlift", "lashlifttint", "naturallashes"],
  "Head Spa": ["headspa", "scalpmassage", "selfcare", "relaxation"],
  Combo: ["naildesign", "fullset", "nailcombo"],
};

const TRENDING_HASHTAGS = [
  "nailsoftheday",
  "nailtech",
  "nailsonfleek",
  "manimonday",
  "nailtrends",
  "nailaddict",
  "nailstagram",
  "nailpro",
  "prettynails",
  "nailgoals",
] as const;

function pickRandom<T>(arr: readonly T[], count: number): T[] {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

export function generateHashtags(
  location: Location,
  serviceType: ServiceType
): GeneratedHashtags {
  const primary = pickRandom(PRIMARY_HASHTAGS, 5 + Math.floor(Math.random() * 3));
  const locationTags = pickRandom(
    LOCATION_HASHTAGS[location],
    2 + Math.floor(Math.random() * 2)
  );
  const serviceTags = pickRandom(
    SERVICE_HASHTAGS[serviceType],
    Math.min(
      SERVICE_HASHTAGS[serviceType].length,
      3 + Math.floor(Math.random() * 3)
    )
  );
  const trending = pickRandom(TRENDING_HASHTAGS, 2 + Math.floor(Math.random() * 2));

  return { primary, location: locationTags, service: serviceTags, trending };
}

export function formatHashtags(hashtags: GeneratedHashtags): string {
  const all = [
    ...hashtags.primary,
    ...hashtags.location,
    ...hashtags.service,
    ...hashtags.trending,
  ];
  return all.map((tag) => `#${tag}`).join(" ");
}
