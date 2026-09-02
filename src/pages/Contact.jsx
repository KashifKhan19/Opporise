import { Mail, Flag, Send } from "lucide-react";
import { Link } from "react-router-dom";
import SEO from "../components/seo/SEO";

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
          A direct contact email is coming soon. In the meantime, here's the fastest way to reach us:
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-slate-200 bg-white p-6">
            <Flag size={22} className="text-red-600" />
            <p className="text-sm text-slate-600">
              Spotted an outdated or broken listing? Use the <strong>Report a problem</strong> button on that
              listing's page — it goes straight to us.
            </p>
          </div>
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-slate-200 bg-white p-6">
            <Send size={22} className="text-blue-600" />
            <p className="text-sm text-slate-600">
              Have an opportunity to add?{" "}
              <Link to="/submit-opportunity" className="font-semibold text-blue-600 hover:underline">
                Use the submission form →
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
