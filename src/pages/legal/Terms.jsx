import SEO from "../../components/seo/SEO";

// IMPORTANT: Starting template, not legal advice — have a lawyer review
// before you rely on this, especially the liability/disclaimer sections,
// since you're aggregating third-party opportunity information.

export default function Terms() {
  return (
    <section className="py-20 bg-slate-50 min-h-screen">
      <SEO title="Terms of Use" description="Terms and conditions for using Opporise." path="/terms" />
      <div className="mx-auto max-w-3xl px-6 prose prose-slate">
        <h1 className="text-4xl font-bold text-slate-900">Terms of Use</h1>
        <p className="text-slate-500">Last updated: [DATE]</p>

        <h2 className="mt-8 text-xl font-bold text-slate-900">1. What this site is</h2>
        <p className="mt-2 text-slate-600">
          Opporise is an informational directory that aggregates publicly available information
          about scholarships, admissions, internships, jobs and events. We are not affiliated with,
          and do not represent, the organizations offering these opportunities unless explicitly
          stated.
        </p>

        <h2 className="mt-8 text-xl font-bold text-slate-900">2. No guarantee of accuracy</h2>
        <p className="mt-2 text-slate-600">
          We aim to keep listings accurate and remove expired ones automatically, but deadlines,
          eligibility criteria, and funding terms can change without notice on the provider's end.
          <strong> Always verify details on the official website before applying, paying any fee, or
          sharing personal documents.</strong> We are not liable for outdated, inaccurate, or
          third-party listing information.
        </p>

        <h2 className="mt-8 text-xl font-bold text-slate-900">3. No application fees</h2>
        <p className="mt-2 text-slate-600">
          We never charge a fee to view or apply to any opportunity listed here. If any listing or
          message asks you to pay to "process," "guarantee," or "unlock" an application, treat it
          as a scam and report it to us.
        </p>

        <h2 className="mt-8 text-xl font-bold text-slate-900">4. User-submitted listings</h2>
        <p className="mt-2 text-slate-600">
          Anyone may submit an opportunity for review. We reserve the right to edit, decline, or
          remove any submission at our discretion, and do not guarantee publication.
        </p>

        <h2 className="mt-8 text-xl font-bold text-slate-900">5. Advertising</h2>
        <p className="mt-2 text-slate-600">
          This site may display third-party advertisements (e.g. Google AdSense) to support the
          cost of running it. Ads are not endorsements, and we are not responsible for the content
          or claims of advertised products or services.
        </p>

        <h2 className="mt-8 text-xl font-bold text-slate-900">6. Intellectual property</h2>
        <p className="mt-2 text-slate-600">
          Original content on this site (guides, summaries, design) is owned by Opporise. Logos,
          names and descriptions of third-party organizations belong to their respective owners.
        </p>

        <h2 className="mt-8 text-xl font-bold text-slate-900">7. Changes</h2>
        <p className="mt-2 text-slate-600">
          We may update these terms as the site evolves. Continued use of the site after changes
          means you accept the updated terms.
        </p>

        <h2 className="mt-8 text-xl font-bold text-slate-900">8. Contact</h2>
        <p className="mt-2 text-slate-600">
          Questions? Reach us at{" "}
          <a href="/contact" className="text-blue-600 hover:underline">
            our contact page
          </a>
          .
        </p>
      </div>
    </section>
  );
}
