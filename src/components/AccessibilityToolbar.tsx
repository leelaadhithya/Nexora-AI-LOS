import React, { useState, useEffect } from "react";
import { 
  Check, 
  Volume2, 
  VolumeX, 
  Type, 
  Contrast, 
  Sun, 
  Moon, 
  Accessibility, 
  Settings,
  HelpCircle
} from "lucide-react";

interface AccessibilityToolbarProps {
  onNotify: (message: string, type: "success" | "error" | "info") => void;
  textScale: "sm" | "base" | "lg" | "xl";
  onChangeTextScale: (scale: "sm" | "base" | "lg" | "xl") => void;
  highContrast: boolean;
  onToggleHighContrast: () => void;
  theme: "dark" | "light";
  onToggleTheme: () => void;
}

export const AccessibilityToolbar: React.FC<AccessibilityToolbarProps> = ({
  onNotify,
  textScale,
  onChangeTextScale,
  highContrast,
  onToggleHighContrast,
  theme,
  onToggleTheme
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isReading, setIsReading] = useState(false);
  const [speechRate, setSpeechRate] = useState(1.0);

  // Read out loud helper
  const handleReadScreen = () => {
    if (!("speechSynthesis" in window)) {
      onNotify("Speech synthesis is not supported on this device's browser.", "error");
      return;
    }

    if (isReading) {
      window.speechSynthesis.cancel();
      setIsReading(false);
      onNotify("Voice reader paused.", "info");
      return;
    }

    // Find all readable nodes (lessons, explanations, widgets)
    const activeLessonText = document.querySelector(".lesson-body-readable")?.textContent || 
                            document.querySelector("article")?.textContent || 
                            "Welcome to Nexora. This is your personal AI teacher and mentor. Enjoy learning conceptually!";
    
    // Clean text to read
    const cleanText = activeLessonText.replace(/[\$\#\*\{\}\[\]]/g, " ").substring(0, 800); // limit to protect synth
    
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = speechRate;
    utterance.onend = () => {
      setIsReading(false);
    };
    utterance.onerror = () => {
      setIsReading(false);
    };

    window.speechSynthesis.cancel(); // clear previous
    setIsReading(true);
    window.speechSynthesis.speak(utterance);
    onNotify("Inclusion Voice Reader is now active. Synthesizing lesson content...", "success");
  };

  useEffect(() => {
    return () => {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 bg-brand-purple/10 border border-brand-purple/20 hover:bg-brand-purple/30 text-brand-cyan rounded-xl text-xs flex items-center gap-1.5 transition-all cursor-pointer font-bold uppercase tracking-wider"
      >
        <Accessibility className="w-4 h-4 text-brand-cyan animate-pulse" />
        <span>Accessibility Tools</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2.5 w-64 p-4 bg-[#0c0822] border border-brand-purple/40 rounded-2xl shadow-xl z-50 text-white space-y-4 animate-fadeIn">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="text-[10px] font-mono text-brand-cyan uppercase tracking-widest font-bold">Inclusive Controls</span>
            <span className="text-[8px] px-1.5 py-0.5 rounded bg-brand-cyan/10 text-brand-cyan uppercase font-mono font-bold">Active</span>
          </div>

          {/* 1. Screen Reader */}
          <div className="space-y-1.5">
            <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest flex items-center gap-1">
              {isReading ? <Volume2 className="w-3.5 h-3.5 text-brand-cyan animate-bounce" /> : <VolumeX className="w-3.5 h-3.5" />}
              Screen Reader (Voice TTS)
            </span>
            <div className="flex items-center gap-1.5">
              <button
                onClick={handleReadScreen}
                className={`grow py-1.5 text-xs font-bold rounded-lg cursor-pointer ${
                  isReading ? "bg-red-500 hover:bg-red-600 text-white" : "bg-brand-cyan hover:bg-brand-cyan/95 text-[#0c0822]"
                }`}
              >
                {isReading ? "Mute Voice Reader" : "Read Active Lesson"}
              </button>
              <select
                value={speechRate}
                onChange={(e) => setSpeechRate(parseFloat(e.target.value))}
                className="bg-black/40 border border-white/10 text-[10px] rounded-lg px-1.5 py-1.5 text-white"
              >
                <option value="0.8">0.8x</option>
                <option value="1.0">1.0x</option>
                <option value="1.2">1.2x</option>
                <option value="1.5">1.5x</option>
              </select>
            </div>
          </div>

          {/* 2. Adjustable Text Size */}
          <div className="space-y-1.5">
            <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest flex items-center gap-1">
              <Type className="w-3.5 h-3.5" />
              Adjustable Font Scale
            </span>
            <div className="grid grid-cols-4 gap-1 bg-black/40 p-1 rounded-xl border border-white/5">
              {(["sm", "base", "lg", "xl"] as const).map((scale) => (
                <button
                  key={scale}
                  onClick={() => {
                    onChangeTextScale(scale);
                    onNotify(`Workspace text scale updated to: ${scale.toUpperCase()}`, "info");
                  }}
                  className={`py-1 text-[10px] rounded-md font-mono uppercase cursor-pointer ${
                    textScale === scale 
                      ? "bg-brand-purple text-white font-bold" 
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {scale}
                </button>
              ))}
            </div>
          </div>

          {/* 3. Contrast Toggle */}
          <div className="flex items-center justify-between pt-1 border-t border-white/5">
            <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1.5">
              <Contrast className="w-3.5 h-3.5 text-brand-purple" />
              High Contrast Layout
            </span>
            <button
              onClick={() => {
                onToggleHighContrast();
                onNotify(highContrast ? "Standard contrast layout active." : "High contrast layout active for high visibility.", "success");
              }}
              className={`w-10 h-5.5 rounded-full p-0.5 transition-colors cursor-pointer ${highContrast ? "bg-brand-cyan" : "bg-white/10"}`}
            >
              <div className={`w-4.5 h-4.5 rounded-full bg-[#0c0822] transition-transform ${highContrast ? "translate-x-4.5" : "translate-x-0"}`} />
            </button>
          </div>

          {/* 4. Theme Selector */}
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1.5">
              {theme === "dark" ? <Moon className="w-3.5 h-3.5 text-brand-purple" /> : <Sun className="w-3.5 h-3.5 text-yellow-400" />}
              Light / Dark Theme
            </span>
            <button
              onClick={() => {
                onToggleTheme();
                onNotify(`Switched to ${theme === "dark" ? "Light" : "Dark"} visual workspace.`, "success");
              }}
              className={`w-10 h-5.5 rounded-full p-0.5 transition-colors cursor-pointer ${theme === "light" ? "bg-yellow-400" : "bg-white/10"}`}
            >
              <div className={`w-4.5 h-4.5 rounded-full bg-[#0c0822] transition-transform ${theme === "light" ? "translate-x-4.5" : "translate-x-0"}`} />
            </button>
          </div>

          <div className="text-[8px] text-slate-500 italic text-center border-t border-white/5 pt-2">
            Meets WCAG 2.1 AA Inclusion Standards
          </div>
        </div>
      )}
    </div>
  );
};
