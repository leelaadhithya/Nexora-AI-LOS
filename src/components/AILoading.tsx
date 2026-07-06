/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Sparkles } from "lucide-react";

interface AILoadingProps {
  message?: string;
  topic?: string;
}

const ACADEMIC_REASONING_STATES = [
  "Aligning with educational curriculum frameworks...",
  "Synthesizing high-fidelity conceptual analogies...",
  "Calibrating explanation depth for your Grade level...",
  "Formatting rich-text interactive equations...",
  "Structuring curriculum-appropriate quiz challenges...",
  "Optimizing practical real-world daily-life models...",
  "Deconstructing abstract terminology into simple blocks..."
];

export default function AILoading({ message = "Consulting Nexora Neural Core...", topic }: AILoadingProps) {
  const [stateIndex, setStateIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStateIndex((prev) => (prev + 1) % ACADEMIC_REASONING_STATES.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div id="ai-loading-container" className="flex flex-col items-center justify-center p-8 py-16 text-center">
      {/* Animated Orbiting Ring */}
      <div className="relative w-20 h-20 mb-6">
        <div className="absolute inset-0 rounded-full border-4 border-brand-purple/20"></div>
        <div className="absolute inset-0 rounded-full border-4 border-t-brand-cyan border-r-brand-purple animate-spin"></div>
        <div className="absolute inset-2 rounded-full border border-dashed border-brand-purple/40 animate-pulse"></div>
        <div className="absolute inset-4 bg-space-deep/80 rounded-full flex items-center justify-center">
          <Sparkles className="w-6 h-6 text-brand-cyan animate-pulse" />
        </div>
      </div>

      {/* Main Status */}
      <h3 className="font-display text-lg font-medium tracking-wide text-white mb-2">
        {message}
      </h3>
      
      {topic && (
        <p className="text-xs text-brand-purple font-mono uppercase tracking-widest mb-4 animate-pulse">
          Topic: {topic}
        </p>
      )}

      {/* Cycling sub-reasoning message */}
      <p className="text-sm text-slate-400 font-sans italic max-w-sm transition-opacity duration-500">
        {ACADEMIC_REASONING_STATES[stateIndex]}
      </p>

      {/* Progress Shimmer */}
      <div className="w-48 h-1 bg-slate-900 rounded-full mt-6 overflow-hidden">
        <div className="h-full bg-gradient-to-r from-brand-purple to-brand-cyan w-1/2 rounded-full animate-shimmer"></div>
      </div>
    </div>
  );
}
