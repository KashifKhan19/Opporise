import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import SEO from "../components/seo/SEO";

// SETUP REQUIRED (free, 5 minutes):
// 1. Go to https://formspree.io and create a free account.
// 2. Create a new form — Formspree gives you an endpoint like
//    https://formspree.io/f/abc123xy
// 3. Paste that URL below, replacing the placeholder.
// Submissions will land in your Formspree inbox/email — review them,
// then add the good ones to the right file in src/data/*.json.
const FORMSPREE_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID";

const CATEGORIES = ["Scholarship", "Admission", "Internship", "Job", "Event"];

export default function SubmitOpportunity() {
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("submitting");

    const form = event.target;
    const data = new FormData(form);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="py-20 bg-slate-50 min-h-screen">
      <SEO
        title="Submit an Opportunity"
        description="Know a scholarship, internship, job, admission or event we're missing? Submit it for review — free, no account needed."
        path="/submit-opportunity"
      />

      <div className="mx-auto max-w-2xl px-6">
        <h1 className="text-4xl font-bold text-slate-900">Submit an Opportunity</h1>
        <p className="mt-4 text-slate-600">
          Know a real, currently open scholarship, internship, job, admission or event? Share it
          below — every submission is reviewed before it goes live, so please only submit verified,
          official listings.
        </p>

        {status === "success" ? (
          <div className="mt-10 rounded-2xl border border-green-200 bg-green-50 p-8 text-center">
            <CheckCircle2 className="mx-auto text-green-600" size={40} />
            <h2 className="mt-4 text-xl font-bold text-slate-900">Thanks — got it!</h2>
            <p className="mt-2 text-slate-600">We'll review your submission and publish it if it checks out.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-10 space-y-5 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5" htmlFor="category">
                Category
              </label>
              <select id="category" name="category" required className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500">
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5" htmlFor="title">
                Title
              </label>
              <input id="title" name="title" required placeholder="e.g. DAAD Master's Scholarship 2027" className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500" />
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5" htmlFor="organization">
                  Organization
                </label>
                <input id="organization" name="organization" required placeholder="e.g. DAAD" className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5" htmlFor="country">
                  Country / Location
                </label>
                <input id="country" name="country" required placeholder="e.g. Germany" className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5" htmlFor="deadline">
                  Deadline (YYYY-MM-DD, or "Ongoing")
                </label>
                <input id="deadline" name="deadline" required placeholder="2027-03-01" className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5" htmlFor="link">
                  Official Link
                </label>
                <input id="link" name="link" type="url" required placeholder="https://..." className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5" htmlFor="description">
                Short description
              </label>
              <textarea id="description" name="description" rows={4} required placeholder="What is it, who's it for, what does it cover?" className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500" />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5" htmlFor="submitterEmail">
                Your email (optional, in case we have questions)
              </label>
              <input id="submitterEmail" name="submitterEmail" type="email" placeholder="you@example.com" className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500" />
            </div>

            {status === "error" && (
              <p className="text-sm font-medium text-red-600">
                Something went wrong sending this — please try again, or email us directly from the Contact page.
              </p>
            )}

            <button
              type="submit"
              disabled={status === "submitting"}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
            >
              {status === "submitting" ? "Sending..." : "Submit for Review"}
              <Send size={18} />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
