import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <article className="prose">
      <h1>About Word Counter</h1>
      <p>
        Word Counter is a tiny, fast microtool for writers, students, marketers, and anyone
        working with word or character limits.
      </p>
      <p>
        The counter runs in your browser. Your text is not sent to a server.
      </p>
    </article>
  );
}
