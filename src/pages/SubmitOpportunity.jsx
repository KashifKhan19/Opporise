import { useState, useEffect } from "react";
import { Send, CheckCircle2, Clock } from "lucide-react";
import SEO from "../components/seo/SEO";
import { addSubmission, getSubmissions } from "../services/submissionsService";

const CATEGORIES = ["Scholarship", "Admission", "Internship", "Job", "Event"];

export default function SubmitOpportunity() {
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("submitting");

    const form = event.target;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      await addSubmission(data);
      setStatus("success");
      form.reset();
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
          below. It appears immediately in{" "}
          <a href="#recent" className="text-blue-600 font-semibold hover:underline">
            Recently Submitted
          </a>{" "}
          marked "Pending Review," and we'll verify and move it into the main listings once checked.
        </p>

        {status === "success" ? (
          <div className="mt-10 rounded-2xl border border-green-200 bg-green-50 p-8 text-center">
            <CheckCircle2 className="mx-auto text-green-600" size={40} />
            <h2 className="mt-4 text-xl font-bold text-slate-900">Thanks — got it!</h2>
            <p className="mt-2 text-slate-600">
              It's live below under "Pending Review." We'll verify it and add it to the main
              listings if it checks out.
            </p>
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

        <div id="recent" className="mt-16 scroll-mt-24">
          <h2 className="text-xl font-bold text-slate-900 mb-1 flex items-center gap-2">
            <Clock size={20} className="text-blue-600" /> Recently Submitted
          </h2>
          <p className="text-sm text-slate-500 mb-6">Community-submitted opportunities, pending review.</p>
          <RecentSubmissions />
        </div>
      </div>
    </section>
  );
}

function RecentSubmissions() {
  const [items, setItems] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    getSubmissions()
      .then((data) => setItems(data.slice(0, 10)))
      .catch(() => setError(true));
  }, []);

  if (error) return null;
  if (items === null) return <p className="text-sm text-slate-400">Loading...</p>;
  if (items.length === 0) return <p className="text-sm text-slate-400">Nothing submitted yet — be the first!</p>;

  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div key={item.id} className="rounded-xl border border-slate-200 bg-white p-4 flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wide text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
                Pending Review
              </span>
              <span className="text-xs text-slate-400">{item.category}</span>
            </div>
            <h3 className="font-semibold text-slate-900 mt-1.5">{item.title}</h3>
            <p className="text-sm text-slate-500">
              {item.organization} — {item.country}
            </p>
          </div>
          {item.link && (
            <a href={item.link} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 font-semibold shrink-0 hover:underline">
              View source
            </a>
          )}
        </div>
      ))}
    </div>
  );
}
