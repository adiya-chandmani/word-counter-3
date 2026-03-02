import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <article className="prose">
      <h1>Terms of Service</h1>
      <p>
        This site is provided “as is”, without warranties of any kind. You are responsible
        for how you use the results.
      </p>
      <p>
        Do not paste sensitive information you do not want stored on your own device.
      </p>
      <p>
        We may update these terms over time by posting a new version on this page.
      </p>
    </article>
  );
}
