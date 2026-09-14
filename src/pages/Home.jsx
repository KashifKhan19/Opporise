import Hero from "../components/home/Hero";
import Stats from "../components/home/Stats";
import CategorySection from "../components/home/CategorySection";
import LatestSection from "../components/home/LatestSection";
import Newsletter from "../components/sections/Newsletter";
import SupportBanner from "../components/home/SupportBanner";
import GovernmentJobsBanner from "../components/home/GovernmentJobsBanner";
import CountryExplorer from "../components/home/CountryExplorer";
import AdSlot from "../components/ads/AdSlot";
import SEO, { SITE_URL } from "../components/seo/SEO";
import { AD_SLOTS } from "../config/ads";
import { sortByDeadline } from "../utils/dateUtils";

import scholarships from "../data/scholarships.json";
import admissions from "../data/admissions.json";
import internships from "../data/internships.json";
import jobs from "../data/jobs.json";
import events from "../data/events.json";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Opporise",
  url: SITE_URL,
  potentialAction: {
    "@type": "SearchAction",
    target: `${SITE_URL}/search?search={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

export default function Home() {
  // "Latest" sections show everything, open deadlines first.
  const activeScholarships = sortByDeadline(scholarships);
  const activeAdmissions = sortByDeadline(admissions);
  const activeInternships = sortByDeadline(internships);
  const activeJobs = sortByDeadline(jobs);
  const activeEvents = sortByDeadline(events);

  return (
    <main className="bg-slate-50">
      <SEO
        title="Global Fully Funded Scholarships, Internships & Admissions"
        description="Discover verified fully funded scholarships, global internships, summer research programs, and university admissions worldwide with active deadlines."
        path="/"
        jsonLd={jsonLd}
      />

      <Hero />

      <GovernmentJobsBanner />

      <Stats
        scholarships={activeScholarships}
        admissions={activeAdmissions}
        internships={activeInternships}
        jobs={activeJobs}
      />

      <CategorySection />

      <div className="mx-auto max-w-7xl px-6">
        <AdSlot slot={AD_SLOTS.homeFeed} className="py-4" />
      </div>

      <CountryExplorer />

      <LatestSection
        title="Latest Events"
        description="Conferences, workshops and competitions."
        data={activeEvents.slice(0, 4)}
        link="/events"
      />

      <LatestSection
        title="Latest Scholarships"
        description="Verified scholarships from trusted universities and organizations."
        data={activeScholarships.slice(0, 4)}
        link="/scholarships"
      />

      <LatestSection
        title="Latest Admissions"
        description="Admissions currently open around the world."
        data={activeAdmissions.slice(0, 4)}
        link="/admissions"
      />

      <LatestSection
        title="Latest Internships"
        description="Internships for students and fresh graduates."
        data={activeInternships.slice(0, 4)}
        link="/internships"
      />

      <LatestSection
        title="Latest Jobs"
        description="Graduate jobs and entry-level opportunities."
        data={activeJobs.slice(0, 4)}
        link="/jobs"
      />

      <SupportBanner />

      <Newsletter />
    </main>
  );
}
