"use client";

import React, { useEffect, useRef, useState } from "react";

const KEY_GROUPS: { title: string; keys: string[] }[] = [
  {
    title: "स्वर (Vowels)",
    keys: ["अ", "आ", "इ", "ई", "उ", "ऊ", "ऋ", "ए", "ऐ", "ओ", "औ", "ॲ", "ऑ"],
  },
  {
    title: "मात्रा (Vowel signs)",
    keys: ["ा", "ि", "ी", "ु", "ू", "ृ", "े", "ै", "ो", "ौ", "ॅ", "ॉ", "ं", "ः", "ँ", "्"],
  },
  {
    title: "व्यंजन (Consonants)",
    keys: [
      "क", "ख", "ग", "घ", "ङ",
      "च", "छ", "ज", "झ", "ञ",
      "ट", "ठ", "ड", "ढ", "ण",
      "त", "थ", "द", "ध", "न",
      "प", "फ", "ब", "भ", "म",
      "य", "र", "ल", "व", "श",
      "ष", "स", "ह", "ळ", "क्ष",
      "ज्ञ", "त्र", "श्र", "ऱ्",
    ],
  },
  {
    title: "अंक व चिन्हे (Numbers & symbols)",
    keys: ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९", ".", ",", "-", "/", "(", ")"],
  },
];

// Vowel signs cannot be shown alone, so they are displayed on a dotted circle.
const COMBINING = /^[\u0900-\u0903\u093A-\u094F]$/;

// Google Input Tools transliteration service (Roman letters -> Marathi).
const API = "https://inputtools.google.com/request?itc=mr-t-i0-und&num=5&text=";
const cache = new Map<string, string[]>();

async function transliterate(word: string): Promise<string[]> {
  const cached = cache.get(word);
  if (cached) return cached;
  try {
    const res = await fetch(API + encodeURIComponent(word));
    const data = await res.json();
    const list: string[] = data[0] === "SUCCESS" ? data[1][0][1] : [];
    if (list.length) cache.set(word, list);
    return list;
  } catch {
    return []; // Offline or blocked: the English letters stay as typed.
  }
}

// The English word that ends at the given cursor position, if any.
const wordBefore = (text: string, caret: number) => /[A-Za-z]+$/.exec(text.slice(0, caret))?.[0] ?? "";

type Props = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  maxLength?: number;
  className?: string;
};

export default function MarathiInput({ value, onChange, placeholder, maxLength, className }: Props) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [phonetic, setPhonetic] = useState(true);
  const [word, setWord] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [active, setActive] = useState(0);
  // Always holds the newest text, for replies that arrive after more typing.
  const valueRef = useRef(value);
  valueRef.current = value;

  // Fetch suggestions while the user is typing a word.
  useEffect(() => {
    setSuggestions([]);
    setActive(0);
    if (!word) return;
    let stale = false;
    transliterate(word).then((list) => {
      if (!stale) setSuggestions(list);
    });
    return () => {
      stale = true;
    };
  }, [word]);

  // Replace the English word at `start` with Marathi text.
  const replaceWord = (start: number, english: string, marathi: string) => {
    const current = valueRef.current;
    if (current.slice(start, start + english.length) !== english) return; // text has changed
    const next = current.slice(0, start) + marathi + current.slice(start + english.length);
    if (maxLength && next.length > maxLength) return;
    const el = inputRef.current;
    let caret = el?.selectionStart ?? next.length;
    if (caret >= start + english.length) caret += marathi.length - english.length;
    valueRef.current = next;
    onChange(next);
    requestAnimationFrame(() => {
      if (document.activeElement === el) el?.setSelectionRange(caret, caret);
    });
  };

  // Convert the word ending at `end`, using the chosen or the top suggestion.
  const commit = (end: number, chosen?: string) => {
    const english = wordBefore(valueRef.current, end);
    setWord("");
    if (!english) return;
    const start = end - english.length;
    const ready = chosen ?? cache.get(english)?.[0];
    if (ready) replaceWord(start, english, ready);
    else transliterate(english).then((list) => list[0] && replaceWord(start, english, list[0]));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = e.target.value;
    const caret = e.target.selectionStart ?? next.length;
    const typedOneChar = next.length === valueRef.current.length + 1;
    valueRef.current = next;
    onChange(next);
    if (!phonetic) return;
    // A space, digit or punctuation mark finishes the word.
    if (typedOneChar && /[\s\d.,\-\/()]/.test(next[caret - 1] ?? "")) commit(caret - 1);
    else setWord(wordBefore(next, caret));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!word) return;
    const caret = e.currentTarget.selectionStart ?? value.length;
    const count = suggestions.length;
    if (e.key === "Enter") {
      e.preventDefault(); // do not submit the form
      commit(caret, suggestions[active]);
    } else if (e.key === "Tab") {
      commit(caret, suggestions[active]);
    } else if (e.key === "Escape") {
      setWord(""); // keep the English letters
    } else if (count && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      e.preventDefault();
      setActive((i) => (i + (e.key === "ArrowDown" ? 1 : count - 1)) % count);
    }
  };

  // Close the keyboard when the user taps or tabs outside this field.
  useEffect(() => {
    if (!open) return;
    const closeIfOutside = (ev: Event) => {
      if (!wrapperRef.current?.contains(ev.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", closeIfOutside);
    document.addEventListener("focusin", closeIfOutside);
    return () => {
      document.removeEventListener("pointerdown", closeIfOutside);
      document.removeEventListener("focusin", closeIfOutside);
    };
  }, [open]);

  const getSelection = () => {
    const el = inputRef.current;
    return {
      start: el?.selectionStart ?? value.length,
      end: el?.selectionEnd ?? value.length,
    };
  };

  const update = (next: string, caret: number) => {
    onChange(next);
    requestAnimationFrame(() => {
      inputRef.current?.focus();
      inputRef.current?.setSelectionRange(caret, caret);
    });
  };

  const insert = (text: string) => {
    setWord("");
    const { start, end } = getSelection();
    const next = value.slice(0, start) + text + value.slice(end);
    if (maxLength && next.length > maxLength) return;
    update(next, start + text.length);
  };

  const backspace = () => {
    const { start, end } = getSelection();
    const from = start === end ? Math.max(0, start - 1) : start;
    update(value.slice(0, from) + value.slice(end), from);
  };

  // Stops key presses from moving focus and the cursor away from the input.
  const keepFocus = (e: React.MouseEvent) => e.preventDefault();

  const keyClass =
    "min-w-9 h-9 px-2 rounded-lg border border-slate-200 bg-white text-base text-slate-800 hover:bg-indigo-50 active:bg-indigo-100";
  const actionClass =
    "h-9 px-3 rounded-lg border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-700 hover:bg-slate-200";

  return (
    <div ref={wrapperRef} onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          lang="mr"
          // Hides the phone's own keyboard while the on-screen one is open.
          inputMode={open ? "none" : "text"}
          value={value}
          maxLength={maxLength}
          placeholder={placeholder}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onBlur={(e) => {
            if (word) commit(e.currentTarget.selectionStart ?? value.length, suggestions[active]);
          }}
          className={`${className ?? ""} pr-24`}
        />
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => {
            setPhonetic((p) => !p);
            setWord("");
          }}
          aria-pressed={phonetic}
          title="Phonetic typing on/off"
          className={`absolute right-12 top-1/2 -translate-y-1/2 h-8 w-10 rounded-lg text-xs font-bold ${
            phonetic ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-600"
          }`}
        >
          {phonetic ? "अ" : "EN"}
        </button>
        <button
          type="button"
          onClick={() => {
            setOpen((o) => !o);
            inputRef.current?.focus();
          }}
          aria-label="Marathi keyboard"
          aria-expanded={open}
          title="Marathi keyboard"
          className={`absolute right-1.5 top-1/2 -translate-y-1/2 h-8 w-9 rounded-lg text-base ${
            open ? "bg-indigo-600 text-white" : "bg-indigo-50 text-indigo-700"
          }`}
        >
          ⌨
        </button>
      </div>

      {word && suggestions.length > 0 && (
        <div className="mt-1 flex flex-wrap gap-1 rounded-xl border border-slate-200 bg-white p-1.5 shadow">
          {[...suggestions, word].map((s, i) => (
            <button
              key={`${s}-${i}`}
              type="button"
              tabIndex={-1}
              onMouseDown={keepFocus}
              onClick={() => {
                const caret = inputRef.current?.selectionStart ?? value.length;
                if (i < suggestions.length) commit(caret, s);
                else setWord("");
              }}
              className={`px-2.5 py-1 rounded-lg text-sm ${
                i === active ? "bg-indigo-600 text-white" : "text-slate-800 hover:bg-indigo-50"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {open && (
        <div className="mt-2 rounded-2xl border border-indigo-200 bg-slate-50 p-3 shadow-lg space-y-2">
          <div className="max-h-64 overflow-y-auto space-y-2">
            {KEY_GROUPS.map((group) => (
              <div key={group.title}>
                <div className="text-[11px] font-semibold text-slate-500 mb-1">{group.title}</div>
                <div className="flex flex-wrap gap-1">
                  {group.keys.map((k) => (
                    <button
                      key={k}
                      type="button"
                      onMouseDown={keepFocus}
                      onClick={() => insert(k)}
                      className={keyClass}
                    >
                      {COMBINING.test(k) ? `◌${k}` : k}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-1.5 pt-2 border-t border-slate-200">
            <button type="button" onMouseDown={keepFocus} onClick={() => insert(" ")} className={`${actionClass} flex-1`}>
              Space
            </button>
            <button type="button" onMouseDown={keepFocus} onClick={backspace} className={actionClass}>
              ⌫ Delete
            </button>
            <button type="button" onMouseDown={keepFocus} onClick={() => update("", 0)} className={actionClass}>
              Clear
            </button>
            <button type="button" onClick={() => setOpen(false)} className={actionClass}>
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}