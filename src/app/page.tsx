import type { Metadata } from "next";
import CounterTool from "@/app/tool/CounterTool";

export const metadata: Metadata = {
  title: "Free Online Word Counter",
  description:
    "Count words, characters, sentences, and paragraphs in real time. Private (runs in your browser) and fast.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <div>
      <section className="card hero">
        <h1>Word Counter</h1>
        <p>
          Paste or type text to instantly count words, characters, sentences, and paragraphs.
          Everything runs locally in your browser.
        </p>
      </section>

      <div className="grid">
        <section className="card" aria-label="Word counter tool">
          <CounterTool />
        </section>

        <aside className="card side" aria-label="Tips">
          <h2>Quick tips</h2>
          <p>
            For a more accurate word count, avoid counting URLs or code blocks as “words”.
          </p>
          <p>
            Need character limits? Use <strong>Characters (no spaces)</strong>.
          </p>
          <h2 style={{ marginTop: 14 }}>FAQ</h2>
          <p>
            <strong>Is my text uploaded?</strong> No — this tool works offline once loaded.
          </p>
          <p>
            <strong>How do you count sentences?</strong> We use a simple punctuation-based split.
          </p>
        </aside>
      </div>
    </div>
  );
}
