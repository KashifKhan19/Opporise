import { Mail } from "lucide-react";
import SEO from "../components/seo/SEO";

// TODO: replace with your real contact email once you set one up
// (a free option: create hello@yourdomain when you get a domain,
// or use a free Gmail alias in the meantime).
const CONTACT_EMAIL = "hello@opporise.example.com";

export default function Contact() {
  return (
    <section className="py-20 bg-slate-50 min-h-screen">
      <SEO
        title="Contact Us"
        description="Get in touch with the Opporise team — questions, corrections, partnership or advertising inquiries."
        path="/contact"
      />
      <div className="mx-auto max-w-2xl px-6 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
          <Mail size={28} />
        </div>
        <h1 className="mt-6 text-4xl font-bold text-slate-900">Get in Touch</h1>
        <p className="mt-4 text-slate-600">
          Spotted an outdated listing, have a correction, or want to reach us for anything else?
        </p>

        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white transition hover:bg-blue-700"
        >
          {CONTACT_EMAIL}
        </a>

        <p className="mt-10 text-sm text-slate-500">
          Want to list an opportunity instead?{" "}
          <a href="/submit-opportunity" className="text-blue-600 font-semibold hover:underline">
            Use the submission form →
          </a>
        </p>
      </div>
    </section>
  );
}
