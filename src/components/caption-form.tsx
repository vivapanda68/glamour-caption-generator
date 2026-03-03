"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { CaptionFormData, Location, Mood, ServiceType } from "@/lib/types";
import { getSavedArtists, addArtist, removeArtist } from "@/lib/storage";

const LOCATIONS: Location[] = ["Richmond Hill", "Aurora", "Newmarket"];

const SERVICE_TYPES: ServiceType[] = [
  "Shellac",
  "Acrylic",
  "UV Gel",
  "Bio Gel",
  "Solar Gel",
  "Nail Art",
  "Pedicure",
  "Lash Extensions",
  "Lash Lift",
  "Head Spa",
  "Combo",
];

const MOODS: Mood[] = ["Elegant", "Fun", "Seasonal", "Minimal"];

interface CaptionFormProps {
  readonly onGenerate: (data: CaptionFormData) => void;
}

export function CaptionForm({ onGenerate }: CaptionFormProps) {
  const [artistName, setArtistName] = useState("");
  const [location, setLocation] = useState<Location>("Richmond Hill");
  const [serviceType, setServiceType] = useState<ServiceType>("Shellac");
  const [styleNotes, setStyleNotes] = useState("");
  const [mood, setMood] = useState<Mood>("Elegant");
  const [savedArtists, setSavedArtists] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showArtistManager, setShowArtistManager] = useState(false);
  const suggestionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSavedArtists(getSavedArtists());
  }, []);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        suggestionsRef.current &&
        !suggestionsRef.current.contains(e.target as Node)
      ) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredArtists = savedArtists.filter((a) =>
    a.toLowerCase().includes(artistName.toLowerCase())
  );

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (artistName.trim() && !savedArtists.includes(artistName.trim())) {
      const updated = addArtist(artistName.trim());
      setSavedArtists(updated);
    }

    onGenerate({ artistName: artistName.trim(), location, serviceType, styleNotes: styleNotes.trim(), mood });
  }

  function handleRemoveArtist(name: string) {
    const updated = removeArtist(name);
    setSavedArtists(updated);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="relative" ref={suggestionsRef}>
        <Label htmlFor="artist" className="text-gold/90 mb-1.5 block text-sm font-medium">
          Artist Name
        </Label>
        <Input
          id="artist"
          placeholder="e.g. Sarah, Kim, Lisa..."
          value={artistName}
          onChange={(e) => {
            setArtistName(e.target.value);
            setShowSuggestions(true);
          }}
          onFocus={() => setShowSuggestions(true)}
          className="border-white/10 bg-white/5 text-white placeholder:text-white/30 focus:border-gold/50 focus:ring-gold/20"
        />
        {showSuggestions && filteredArtists.length > 0 && artistName.length > 0 && (
          <div className="absolute z-10 mt-1 w-full rounded-md border border-white/10 bg-[#1a1a1d] shadow-lg">
            {filteredArtists.map((artist) => (
              <button
                key={artist}
                type="button"
                className="block w-full px-3 py-2 text-left text-sm text-white/80 hover:bg-white/5 hover:text-gold"
                onClick={() => {
                  setArtistName(artist);
                  setShowSuggestions(false);
                }}
              >
                {artist}
              </button>
            ))}
          </div>
        )}
      </div>

      <div>
        <Label htmlFor="location" className="text-gold/90 mb-1.5 block text-sm font-medium">
          Location
        </Label>
        <Select value={location} onValueChange={(v) => setLocation(v as Location)}>
          <SelectTrigger className="border-white/10 bg-white/5 text-white focus:ring-gold/20">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="border-white/10 bg-[#1a1a1d]">
            {LOCATIONS.map((loc) => (
              <SelectItem key={loc} value={loc} className="text-white/80 focus:bg-white/5 focus:text-gold">
                {loc}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="service" className="text-gold/90 mb-1.5 block text-sm font-medium">
          Service Type
        </Label>
        <Select value={serviceType} onValueChange={(v) => setServiceType(v as ServiceType)}>
          <SelectTrigger className="border-white/10 bg-white/5 text-white focus:ring-gold/20">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="border-white/10 bg-[#1a1a1d]">
            {SERVICE_TYPES.map((svc) => (
              <SelectItem key={svc} value={svc} className="text-white/80 focus:bg-white/5 focus:text-gold">
                {svc}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="style-notes" className="text-gold/90 mb-1.5 block text-sm font-medium">
          Style Notes <span className="text-white/30">(optional)</span>
        </Label>
        <Textarea
          id="style-notes"
          placeholder="pink ombre, French tips, floral design..."
          value={styleNotes}
          onChange={(e) => setStyleNotes(e.target.value)}
          rows={2}
          className="border-white/10 bg-white/5 text-white placeholder:text-white/30 focus:border-gold/50 focus:ring-gold/20"
        />
      </div>

      <div>
        <Label htmlFor="mood" className="text-gold/90 mb-1.5 block text-sm font-medium">
          Mood <span className="text-white/30">(optional)</span>
        </Label>
        <Select value={mood} onValueChange={(v) => setMood(v as Mood)}>
          <SelectTrigger className="border-white/10 bg-white/5 text-white focus:ring-gold/20">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="border-white/10 bg-[#1a1a1d]">
            {MOODS.map((m) => (
              <SelectItem key={m} value={m} className="text-white/80 focus:bg-white/5 focus:text-gold">
                {m}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Button
        type="submit"
        className="w-full bg-gold text-black font-semibold hover:bg-gold/90 transition-colors"
      >
        Generate Captions
      </Button>

      <div className="pt-2 border-t border-white/5">
        <button
          type="button"
          onClick={() => setShowArtistManager(!showArtistManager)}
          className="text-xs text-white/40 hover:text-gold/70 transition-colors"
        >
          {showArtistManager ? "Hide" : "Manage"} saved artists ({savedArtists.length})
        </button>
        {showArtistManager && savedArtists.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-2">
            {savedArtists.map((artist) => (
              <span
                key={artist}
                className="inline-flex items-center gap-1 rounded-full bg-white/5 px-3 py-1 text-xs text-white/60"
              >
                {artist}
                <button
                  type="button"
                  onClick={() => handleRemoveArtist(artist)}
                  className="ml-1 text-white/30 hover:text-red-400 transition-colors"
                  aria-label={`Remove ${artist}`}
                >
                  &times;
                </button>
              </span>
            ))}
          </div>
        )}
      </div>
    </form>
  );
}
