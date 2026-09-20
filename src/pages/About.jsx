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
          We started this project because finding trustworthy, current opportunity information
          online is harder than it should be. Aggregator sites go stale within weeks, scam listings
          rank alongside real ones, and a scholarship or job posting that's actually months expired
          often still shows up in search results with no indication it's dead. Opporise exists to
          fix that specific problem — a directory where every listing is checked against its own
          official source, and where an expired deadline is marked as such rather than left to
          quietly mislead someone.
        </p>

        <h2 className="mt-10 text-2xl font-bold text-slate-900">How Opporise actually works</h2>
        <ul className="mt-4 space-y-2 text-slate-600 list-disc list-inside">
          <li>There's no account to create and no application handled on this site — every listing links directly to the organization's own official page, and you apply there.</li>
          <li>We don't collect or store any application data, payment details, or documents ourselves, for any listing.</li>
          <li>Each listing is manually researched and written before it's published — we don't scrape or auto-generate entries from other directories.</li>
          <li>
            Anyone can{" "}
            <a href="/submit-opportunity" className="text-blue-600 font-semibold hover:underline">
              submit a verified opportunity
            </a>{" "}
            they know about for review before it goes live.
          </li>
          <li>Once a deadline passes, the listing stays up and is marked "Deadline passed" instead of being deleted — many scholarships, fellowships and government recruitment cycles reopen on a similar schedule the following year, so the page stays useful as a reference.</li>
        </ul>

        <h2 className="mt-10 text-2xl font-bold text-slate-900">A note on accuracy</h2>
        <p className="mt-4 text-slate-600 leading-relaxed">
          We do our best to verify every listing, but opportunity providers change their terms
          without notice. Always confirm details on the official website before applying or
          sharing personal information — and if something on this site looks wrong or out of date,
          the "Report a problem" button on that listing goes directly to us.
        </p>
      </div>
    </section>
  );
}
