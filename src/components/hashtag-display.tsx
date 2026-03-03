"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { GeneratedHashtags } from "@/lib/types";
import { formatHashtags } from "@/lib/hashtags";
import { toast } from "sonner";

interface HashtagDisplayProps {
  readonly hashtags: GeneratedHashtags;
}

function SectionLabel({ children }: { readonly children: React.ReactNode }) {
  return (
    <span className="text-[10px] font-medium uppercase tracking-wider text-white/30">
      {children}
    </span>
  );
}

export function HashtagDisplay({ hashtags }: HashtagDisplayProps) {
  const [copied, setCopied] = useState(false);
  const allFormatted = formatHashtags(hashtags);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(allFormatted);
      setCopied(true);
      toast.success("Hashtags copied!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Failed to copy");
    }
  }

  const totalCount =
    hashtags.primary.length +
    hashtags.location.length +
    hashtags.service.length +
    hashtags.trending.length;

  return (
    <div className="rounded-lg border border-white/5 bg-white/[0.02] p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-gold">
          Hashtags{" "}
          <span className="text-white/30 font-normal">({totalCount})</span>
        </h3>
        <Button
          variant="outline"
          size="sm"
          onClick={handleCopy}
          className={`text-xs transition-all ${
            copied
              ? "border-green-500/50 text-green-400"
              : "border-white/10 text-white/60 hover:text-gold hover:border-gold/30"
          }`}
        >
          {copied ? "Copied!" : "Copy All"}
        </Button>
      </div>

      <div className="space-y-2.5">
        <div>
          <SectionLabel>Brand</SectionLabel>
          <div className="mt-1 flex flex-wrap gap-1.5">
            {hashtags.primary.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="bg-gold/10 text-gold/80 border-gold/20 text-xs"
              >
                #{tag}
              </Badge>
            ))}
          </div>
        </div>

        <div>
          <SectionLabel>Location</SectionLabel>
          <div className="mt-1 flex flex-wrap gap-1.5">
            {hashtags.location.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="bg-white/5 text-white/60 border-white/10 text-xs"
              >
                #{tag}
              </Badge>
            ))}
          </div>
        </div>

        <div>
          <SectionLabel>Service</SectionLabel>
          <div className="mt-1 flex flex-wrap gap-1.5">
            {hashtags.service.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="bg-white/5 text-white/60 border-white/10 text-xs"
              >
                #{tag}
              </Badge>
            ))}
          </div>
        </div>

        <div>
          <SectionLabel>Trending</SectionLabel>
          <div className="mt-1 flex flex-wrap gap-1.5">
            {hashtags.trending.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="bg-purple-500/10 text-purple-300/80 border-purple-500/20 text-xs"
              >
                #{tag}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
