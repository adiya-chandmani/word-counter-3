"use client";

import { useMemo, useState } from "react";

function countWords(text: string) {
  // Split on whitespace, ignore empty tokens.
  return text
    .trim()
    .split(/\s+/g)
    .filter(Boolean).length;
}

function countSentences(text: string) {
  // Simple heuristic: split by ., !, ? with some trimming.
  const parts = text
    .replace(/\s+/g, " ")
    .split(/[.!?]+/g)
    .map((s) => s.trim())
    .filter(Boolean);
  return parts.length;
}

function countParagraphs(text: string) {
  const parts = text
    .split(/\n\s*\n+/g)
    .map((p) => p.trim())
    .filter(Boolean);
  return parts.length;
}

export default function CounterTool() {
  const [text, setText] = useState<string>("");

  const stats = useMemo(() => {
    const characters = text.length;
    const charactersNoSpaces = text.replace(/\s/g, "").length;
    const words = text.trim() ? countWords(text) : 0;
    const sentences = text.trim() ? countSentences(text) : 0;
    const paragraphs = text.trim() ? countParagraphs(text) : 0;

    return { words, characters, charactersNoSpaces, sentences, paragraphs };
  }, [text]);

  return (
    <div>
      <div style={{ padding: 14 }}>
        <label htmlFor="text" className="muted" style={{ display: "block", marginBottom: 8 }}>
          Enter text
        </label>
        <textarea
          id="text"
          name="text"
          placeholder="Type or paste your text here…"
          value={text}
          onChange={(e) => setText(e.target.value)}
          spellCheck={true}
        />
      </div>

      <div className="controls" aria-label="Counts">
        <span className="pill" aria-label={`Words: ${stats.words}`}>
          <strong>{stats.words}</strong>
          <span className="muted">Words</span>
        </span>
        <span className="pill" aria-label={`Characters: ${stats.characters}`}>
          <strong>{stats.characters}</strong>
          <span className="muted">Characters</span>
        </span>
        <span className="pill" aria-label={`Characters without spaces: ${stats.charactersNoSpaces}`}>
          <strong>{stats.charactersNoSpaces}</strong>
          <span className="muted">No spaces</span>
        </span>
        <span className="pill" aria-label={`Sentences: ${stats.sentences}`}>
          <strong>{stats.sentences}</strong>
          <span className="muted">Sentences</span>
        </span>
        <span className="pill" aria-label={`Paragraphs: ${stats.paragraphs}`}>
          <strong>{stats.paragraphs}</strong>
          <span className="muted">Paragraphs</span>
        </span>

        <button type="button" onClick={() => setText("")} disabled={!text}>
          Clear
        </button>
      </div>

      <div style={{ padding: "0 14px 14px" }} className="muted">
        Tip: For long documents, paste plain text (without heavy formatting) for best results.
      </div>
    </div>
  );
}
