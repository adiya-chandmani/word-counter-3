import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <article className="prose">
      <h1>Contact</h1>
      <p>
        For feedback, feature requests, or bug reports, email:
        <br />
        <a href="mailto:hello@example.com">hello@example.com</a>
      </p>
      <p className="muted">
        Tip: If you deploy on Vercel, replace this email with a real address (or link to a
        form).
      </p>
    </article>
  );
}
