"use client";

import { useState, useEffect, useCallback } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CaptionForm } from "@/components/caption-form";
import { CaptionOutput } from "@/components/caption-output";
import { HashtagDisplay } from "@/components/hashtag-display";
import { HistoryPanel } from "@/components/history-panel";
import { generateCaptions } from "@/lib/caption-generator";
import { formatHashtags } from "@/lib/hashtags";
import { getHistory, saveToHistory, clearHistory } from "@/lib/storage";
import type { CaptionFormData, CaptionResult } from "@/lib/types";

export default function Home() {
  const [result, setResult] = useState<CaptionResult | null>(null);
  const [history, setHistory] = useState<CaptionResult[]>([]);
  const [formKey, setFormKey] = useState(0);

  useEffect(() => {
    setHistory(getHistory());
  }, []);

  const handleGenerate = useCallback((data: CaptionFormData) => {
    const newResult = generateCaptions(data);
    setResult(newResult);
    const updated = saveToHistory(newResult);
    setHistory(updated);
  }, []);

  const handleHistorySelect = useCallback((data: CaptionFormData) => {
    const newResult = generateCaptions(data);
    setResult(newResult);
    const updated = saveToHistory(newResult);
    setHistory(updated);
    setFormKey((k) => k + 1);
  }, []);

  const handleClearHistory = useCallback(() => {
    clearHistory();
    setHistory([]);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0b]">
      <header className="border-b border-white/5 px-4 py-6">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-xl font-bold tracking-tight text-gold">
            Glamour Nail Lounge
          </h1>
          <p className="text-xs text-white/40 mt-0.5">
            Instagram Caption Generator
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-6">
        <Tabs defaultValue="generate" className="space-y-6">
          <TabsList className="bg-white/5 border border-white/5">
            <TabsTrigger
              value="generate"
              className="data-[state=active]:bg-gold/10 data-[state=active]:text-gold"
            >
              Generate
            </TabsTrigger>
            <TabsTrigger
              value="history"
              className="data-[state=active]:bg-gold/10 data-[state=active]:text-gold"
            >
              History
              {history.length > 0 && (
                <span className="ml-1.5 text-[10px] text-white/30">
                  ({history.length})
                </span>
              )}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="generate" className="space-y-6">
            <div className="rounded-xl border border-white/5 bg-white/[0.02] p-5">
              <CaptionForm key={formKey} onGenerate={handleGenerate} />
            </div>

            {result && (
              <>
                <div>
                  <h2 className="text-sm font-semibold text-white/60 mb-3">
                    Generated Captions
                  </h2>
                  <CaptionOutput
                    captions={result.captions}
                    hashtagString={formatHashtags(result.hashtags)}
                  />
                </div>

                <HashtagDisplay hashtags={result.hashtags} />
              </>
            )}
          </TabsContent>

          <TabsContent value="history">
            <HistoryPanel
              history={history}
              onSelect={handleHistorySelect}
              onClear={handleClearHistory}
            />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
