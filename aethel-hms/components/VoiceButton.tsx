"use client";

import React, { useEffect, useRef, useState } from "react";

// Minimal types for the browser's speech recognition (not in every TypeScript version).
type Recognition = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
};

type SpeechWindow = Window & {
  SpeechRecognition?: new () => Recognition;
  webkitSpeechRecognition?: new () => Recognition;
};

export type VoiceMode = "text" | "digits" | "decimal";

const NUMBER_WORDS: Record<string, string> = {
  zero: "0", oh: "0", one: "1", two: "2", three: "3", four: "4",
  five: "5", six: "6", seven: "7", eight: "8", nine: "9",
};

// Turns spoken text into the format a field needs.
function format(text: string, mode: VoiceMode) {
  if (mode === "text") return text.trim().replace(/[.।]$/, "");

  const spoken = text
    .toLowerCase()
    .replace(/[०-९]/g, (d) => String(d.charCodeAt(0) - 0x0966))
    .replace(/\b(zero|oh|one|two|three|four|five|six|seven|eight|nine)\b/g, (w) => NUMBER_WORDS[w] ?? w)
    .replace(/\bdouble\s*(\d)/g, "$1$1")
    .replace(/\btriple\s*(\d)/g, "$1$1$1");

  if (mode === "digits") return spoken.replace(/\D/g, "");
  return spoken
    .replace(/\bpoint\b/g, ".")
    .replace(/\bminus\b/g, "-")
    .replace(/[^\d.-]/g, "")
    .replace(/\.$/, "");
}

// Only one microphone can listen at a time.
let current: Recognition | null = null;

const ERRORS: Record<string, string> = {
  "not-allowed": "Allow microphone access in the browser",
  "audio-capture": "No microphone found",
  "no-speech": "Nothing heard, try again",
  network: "Voice input needs internet",
  "language-not-supported": "This language is not supported",
};

type Props = {
  onResult: (text: string) => void;
  lang?: "en-IN" | "mr-IN";
  mode?: VoiceMode;
  label?: string;
};

export default function VoiceButton({ onResult, lang = "en-IN", mode = "text", label = "field" }: Props) {
  const [listening, setListening] = useState(false);
  const [message, setMessage] = useState("");
  const ref = useRef<Recognition | null>(null);
  const onResultRef = useRef(onResult);
  onResultRef.current = onResult;

  useEffect(() => () => ref.current?.abort(), []);

  const toggle = () => {
    if (listening) {
      ref.current?.stop();
      return;
    }
    const w = window as SpeechWindow;
    const Api = w.SpeechRecognition ?? w.webkitSpeechRecognition;
    if (!Api) {
      setMessage("Use Chrome or Edge for voice input");
      return;
    }

    current?.abort();
    const rec = new Api();
    rec.lang = lang;
    rec.interimResults = false;
    rec.continuous = false;
    rec.onresult = (e) => {
      const text = format(Array.from(e.results, (r) => r[0]?.transcript ?? "").join(" "), mode);
      if (text) onResultRef.current(text);
      else setMessage("Could not understand, try again");
    };
    rec.onerror = (e) => {
      if (e.error !== "aborted") setMessage(ERRORS[e.error] ?? "Voice input failed");
    };
    rec.onend = () => {
      setListening(false);
      if (current === rec) current = null;
    };

    ref.current = current = rec;
    setMessage("");
    try {
      rec.start();
      setListening(true);
    } catch {
      setMessage("Could not start the microphone");
    }
  };

  return (
    <span className="flex items-center gap-1.5">
      {message && (
        <span role="status" className="text-[11px] text-rose-600">
          {message}
        </span>
      )}
      <button
        type="button"
        onClick={toggle}
        aria-label={`Voice input for ${label}`}
        aria-pressed={listening}
        title={lang === "mr-IN" ? "मराठीत बोला" : "Speak in English"}
        className={`h-7 px-2 rounded-lg text-xs font-semibold whitespace-nowrap ${
          listening ? "bg-rose-600 text-white animate-pulse" : "bg-indigo-50 text-indigo-700 hover:bg-indigo-100"
        }`}
      >
        {listening ? "■ Stop" : "🎤"}
      </button>
    </span>
  );
}