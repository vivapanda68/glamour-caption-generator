export type Location = "Richmond Hill" | "Aurora" | "Newmarket";

export type ServiceType =
  | "Shellac"
  | "Acrylic"
  | "UV Gel"
  | "Bio Gel"
  | "Solar Gel"
  | "Nail Art"
  | "Pedicure"
  | "Lash Extensions"
  | "Lash Lift"
  | "Head Spa"
  | "Combo";

export type Mood = "Elegant" | "Fun" | "Seasonal" | "Minimal";

export interface CaptionFormData {
  readonly artistName: string;
  readonly location: Location;
  readonly serviceType: ServiceType;
  readonly styleNotes: string;
  readonly mood: Mood;
}

export interface GeneratedCaption {
  readonly style: "Classic" | "Engaging" | "Minimal";
  readonly text: string;
}

export interface GeneratedHashtags {
  readonly primary: readonly string[];
  readonly location: readonly string[];
  readonly service: readonly string[];
  readonly trending: readonly string[];
}

export interface CaptionResult {
  readonly id: string;
  readonly formData: CaptionFormData;
  readonly captions: readonly GeneratedCaption[];
  readonly hashtags: GeneratedHashtags;
  readonly createdAt: string;
}
