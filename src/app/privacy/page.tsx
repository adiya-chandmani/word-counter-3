import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <article className="prose">
      <h1>Privacy Policy</h1>
      <p>
        This website does not require an account and does not intentionally collect personal
        information.
      </p>
      <p>
        Your text stays in your browser. We do not upload the text you enter into the word
        counter.
      </p>
      <p>
        Basic server logs (e.g., IP address, user agent) may be processed by the hosting
        provider for security and reliability.
      </p>
      <p>
        Contact: see the <a href="/contact">contact page</a>.
      </p>
    </article>
  );
}
