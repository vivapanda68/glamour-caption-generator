"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { GeneratedCaption } from "@/lib/types";
import { toast } from "sonner";

interface CaptionOutputProps {
  readonly captions: readonly GeneratedCaption[];
  readonly hashtagString: string;
}

const STYLE_LABELS: Record<GeneratedCaption["style"], string> = {
  Classic: "Classic",
  Engaging: "Engaging",
  Minimal: "Minimal",
};

const STYLE_DESCRIPTIONS: Record<GeneratedCaption["style"], string> = {
  Classic: "Clean & professional",
  Engaging: "Personality & CTA",
  Minimal: "Short & punchy",
};

function CopyButton({
  text,
  label,
  variant = "outline",
}: {
  readonly text: string;
  readonly label: string;
  readonly variant?: "outline" | "ghost";
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast.success(`${label} copied!`);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Failed to copy");
    }
  }

  return (
    <Button
      variant={variant}
      size="sm"
      onClick={handleCopy}
      className={`text-xs transition-all ${
        copied
          ? "border-green-500/50 text-green-400"
          : "border-white/10 text-white/60 hover:text-gold hover:border-gold/30"
      }`}
    >
      {copied ? "Copied!" : label}
    </Button>
  );
}

export function CaptionOutput({ captions, hashtagString }: CaptionOutputProps) {
  return (
    <div className="space-y-4">
      {captions.map((caption) => (
        <Card key={caption.style} className="border-white/5 bg-white/[0.02]">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-sm font-semibold text-gold">
                  {STYLE_LABELS[caption.style]}
                </CardTitle>
                <p className="text-xs text-white/40">
                  {STYLE_DESCRIPTIONS[caption.style]}
                </p>
              </div>
              <div className="flex gap-2">
                <CopyButton text={caption.text} label="Caption" />
                <CopyButton
                  text={`${caption.text}\n\n${hashtagString}`}
                  label="Full"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <pre className="whitespace-pre-wrap text-sm leading-relaxed text-white/80 font-sans">
              {caption.text}
            </pre>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
