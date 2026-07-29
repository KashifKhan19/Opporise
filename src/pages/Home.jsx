import Hero from "../components/home/Hero";
import Stats from "../components/home/Stats";
import CategorySection from "../components/home/CategorySection";
import LatestSection from "../components/home/LatestSection";
import Newsletter from "../components/sections/Newsletter";
import CountryExplorer from "../components/home/CountryExplorer";

import scholarships from "../data/scholarships.json";
import admissions from "../data/admissions.json";
import internships from "../data/internships.json";
import jobs from "../data/jobs.json";
import events from "../data/events.json";

export default function Home() {
  return (
    <main className="bg-slate-50">

      <Hero />

      <Stats
        scholarships={scholarships}
        admissions={admissions}
        internships={internships}
        jobs={jobs}
      />

      <CategorySection />

      <CountryExplorer />

      <LatestSection
        title="Latest Events"
        description="Conferences, workshops and competitions."
        data={events.slice(0, 4)}
        link="/events"
      />

      <LatestSection
        title="Latest Scholarships"
        description="Verified scholarships from trusted universities and organizations."
        data={scholarships.slice(0, 4)}
        link="/scholarships"
      />

      <LatestSection
        title="Latest Admissions"
        description="Admissions currently open around the world."
        data={admissions.slice(0, 4)}
        link="/admissions"
      />

      <LatestSection
        title="Latest Internships"
        description="Internships for students and fresh graduates."
        data={internships.slice(0, 4)}
        link="/internships"
      />

      <LatestSection
        title="Latest Jobs"
        description="Graduate jobs and entry-level opportunities."
        data={jobs.slice(0, 4)}
        link="/jobs"
      />

      <Newsletter />

    </main>
  );
}
