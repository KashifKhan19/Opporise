import SEO from "../components/seo/SEO";

export default function About() {
  return (
    <section className="py-20 bg-slate-50 min-h-screen">
      <SEO
        title="About Opporise"
        description="Opporise is a free, independent directory of scholarships, admissions, internships, jobs and events for students worldwide."
        path="/about"
      />
      <div className="mx-auto max-w-3xl px-6">
        <h1 className="text-4xl font-bold text-slate-900">About Opporise</h1>

        <p className="mt-6 text-slate-600 leading-relaxed">
          Opporise is a free, independent directory built to help students and job seekers find
          verified scholarships, university admissions, internships, jobs, and events — all in one
          place, without the noise of paywalls or misleading listings.
        </p>

        <p className="mt-4 text-slate-600 leading-relaxed">
          {/* TODO: replace with your real story — one or two sentences on why you built this */}
          We started this project because finding trustworthy, current opportunity information
          online is harder than it should be. Deadlines change, links go dead, and scam listings
          are everywhere. Our goal is to keep every listing here accurate and clearly marked with
          its real status.
        </p>

        <h2 className="mt-10 text-2xl font-bold text-slate-900">How we keep listings current</h2>
        <ul className="mt-4 space-y-2 text-slate-600 list-disc list-inside">
          <li>Every listing is clearly marked once its deadline has passed, rather than removed — many opportunities recur on a similar schedule each cycle, so past listings stay useful as a reference.</li>
          <li>
            Anyone can{" "}
            <a href="/submit-opportunity" className="text-blue-600 font-semibold hover:underline">
              submit a verified opportunity
            </a>{" "}
            for review.
          </li>
          <li>We link out to the official source for every application — we never collect application data ourselves.</li>
        </ul>

        <h2 className="mt-10 text-2xl font-bold text-slate-900">A note on accuracy</h2>
        <p className="mt-4 text-slate-600 leading-relaxed">
          We do our best to verify every listing, but opportunity providers change their terms
          without notice. Always confirm details on the official website before applying or
          sharing personal information.
        </p>
      </div>
    </section>
  );
}
