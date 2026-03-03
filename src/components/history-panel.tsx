"use client";

import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import type { CaptionResult, CaptionFormData } from "@/lib/types";

interface HistoryPanelProps {
  readonly history: readonly CaptionResult[];
  readonly onSelect: (data: CaptionFormData) => void;
  readonly onClear: () => void;
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("en-CA", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function HistoryPanel({ history, onSelect, onClear }: HistoryPanelProps) {
  if (history.length === 0) {
    return (
      <div className="flex h-40 items-center justify-center text-sm text-white/30">
        No history yet. Generate some captions!
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs text-white/40">
          {history.length} caption{history.length !== 1 ? "s" : ""} saved
        </span>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClear}
          className="text-xs text-white/30 hover:text-red-400"
        >
          Clear All
        </Button>
      </div>
      <ScrollArea className="h-[400px] pr-2">
        <div className="space-y-2">
          {history.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item.formData)}
              className="block w-full rounded-lg border border-white/5 bg-white/[0.02] p-3 text-left transition-colors hover:border-gold/20 hover:bg-white/[0.04]"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-medium text-gold/80">
                  {item.formData.serviceType}
                </span>
                <span className="text-[10px] text-white/30">
                  {formatDate(item.createdAt)}
                </span>
              </div>
              <p className="text-xs text-white/50 line-clamp-2">
                {item.captions[0]?.text.split("\n")[0]}
              </p>
              <div className="mt-1.5 flex gap-2 text-[10px] text-white/30">
                {item.formData.artistName && (
                  <span>by {item.formData.artistName}</span>
                )}
                <span>{item.formData.location}</span>
              </div>
            </button>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
