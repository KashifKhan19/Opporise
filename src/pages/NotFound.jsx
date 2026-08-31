import { Link } from "react-router-dom";
import { Compass } from "lucide-react";
import SEO from "../components/seo/SEO";

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center bg-slate-50 px-6 text-center">
      <SEO title="Page Not Found" noindex path="/404" />
      <div>
        <Compass className="mx-auto text-blue-600" size={48} />
        <h1 className="mt-6 text-4xl font-bold text-slate-900">Page not found</h1>
        <p className="mt-3 text-slate-600">That link may be broken or the page has moved.</p>
        <Link to="/" className="mt-8 inline-flex rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700">
          Back to Home
        </Link>
      </div>
    </section>
  );
}
