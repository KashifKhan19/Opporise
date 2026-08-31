import SEO from "../../components/seo/SEO";

// IMPORTANT: This is a starting template, not legal advice. Before you turn on
// ads or collect any user data (newsletter emails, submission forms, analytics),
// have this reviewed against your actual data practices and, ideally, by a
// lawyer familiar with your users' regions (GDPR for EU visitors, CCPA for
// California, etc.). Replace every [bracketed] placeholder below.

export default function PrivacyPolicy() {
  return (
    <section className="py-20 bg-slate-50 min-h-screen">
      <SEO
        title="Privacy Policy"
        description="How Opporise collects, uses and protects your information."
        path="/privacy-policy"
      />
      <div className="mx-auto max-w-3xl px-6 prose prose-slate">
        <h1 className="text-4xl font-bold text-slate-900">Privacy Policy</h1>
        <p className="text-slate-500">Last updated: [DATE]</p>

        <p className="mt-6 text-slate-600">
          Opporise ("we", "us", "our") operates this website to help students and job seekers
          discover scholarships, admissions, internships, jobs and events. This policy explains
          what information we collect and how we use it.
        </p>

        <h2 className="mt-8 text-xl font-bold text-slate-900">1. Information we collect</h2>
        <ul className="mt-2 space-y-2 text-slate-600 list-disc list-inside">
          <li>
            <strong>Newsletter signups:</strong> if you subscribe, we collect your email address to
            send you opportunity updates. [Name your email service, e.g. Mailchimp, and link its
            privacy policy here.]
          </li>
          <li>
            <strong>Opportunity submissions:</strong> if you submit a listing, we collect what you
            enter in the form (opportunity details and, if provided, your contact email) to review
            and publish it.
          </li>
          <li>
            <strong>Usage data:</strong> we use [Vercel Analytics] to understand aggregate traffic
            patterns (pages visited, approximate location, device type). This data does not
            identify you personally.
          </li>
          <li>
            <strong>Advertising:</strong> if this site displays ads (e.g. Google AdSense),
            third-party ad providers may use cookies or similar technology to serve ads based on
            your visits to this and other websites. You can opt out of personalized advertising
            through{" "}
            <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              Google Ads Settings
            </a>
            .
          </li>
        </ul>

        <h2 className="mt-8 text-xl font-bold text-slate-900">2. How we use information</h2>
        <p className="mt-2 text-slate-600">
          We use collected information solely to operate and improve this website: sending
          newsletter updates you signed up for, reviewing and publishing opportunity submissions,
          and understanding overall site usage. We do not sell your personal information.
        </p>

        <h2 className="mt-8 text-xl font-bold text-slate-900">3. Third-party links</h2>
        <p className="mt-2 text-slate-600">
          Every "Apply" or "Official Link" button sends you to a third-party website (the actual
          opportunity provider). We are not responsible for the privacy practices or content of
          those external sites — please review their policies separately.
        </p>

        <h2 className="mt-8 text-xl font-bold text-slate-900">4. Your rights</h2>
        <p className="mt-2 text-slate-600">
          You can request access to, correction of, or deletion of any personal information we
          hold about you (e.g. your newsletter subscription) by contacting us at{" "}
          <a href="/contact" className="text-blue-600 hover:underline">
            our contact page
          </a>
          .
        </p>

        <h2 className="mt-8 text-xl font-bold text-slate-900">5. Changes to this policy</h2>
        <p className="mt-2 text-slate-600">
          We may update this policy as the site evolves. Material changes will be reflected by
          updating the "Last updated" date above.
        </p>

        <h2 className="mt-8 text-xl font-bold text-slate-900">6. Contact</h2>
        <p className="mt-2 text-slate-600">
          Questions about this policy? Reach us at [your contact email].
        </p>
      </div>
    </section>
  );
}
