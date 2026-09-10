import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import pakistanJobs from "../data/pakistan-jobs.json";
import OpportunityGrid from "../components/common/OpportunityGrid";
import SEO from "../components/seo/SEO";
import NotFound from "./NotFound";
import { slugify } from "../utils/slugify";
import { orgBadge } from "../utils/orgBadge";

export default function PakistanJobsOrganization() {
  const { orgSlug: slug } = useParams();
  const entries = pakistanJobs.filter((item) => slugify(item.organization) === slug);

  if (entries.length === 0) {
    // NotFound renders its own <SEO noindex> — don't double up on this one.
    return <NotFound />;
  }

  const organization = entries[0].organization;

  return (
    <section className="py-24 min-h-screen bg-slate-50">
      <SEO
        title={`${organization} Jobs`}
        description={`Current open vacancies from ${organization} — verified, with real closing dates and a direct link to the official advertisement.`}
        path={`/pakistan-jobs/${slug}`}
      />

      <div className="mx-auto max-w-7xl px-6">
        <Link to="/pakistan-jobs" className="flex w-fit items-center gap-2 text-sm font-medium text-green-700 hover:text-green-800 mb-6 transition">
          <ArrowLeft size={16} /> Back to Pakistan Jobs
        </Link>

        <div className="flex items-center gap-4">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm text-sm font-bold tracking-wide text-green-700">
            {orgBadge(organization)}
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900">{organization}</h1>
        </div>

        <p className="mt-4 text-slate-500 max-w-2xl">
          {entries.length} open {entries.length === 1 ? "post" : "posts"} from {organization} — apply
          directly through the official link on each listing before its closing date.
        </p>

        <div className="mt-12">
          <OpportunityGrid data={entries} category="pakistan-jobs" />
        </div>
      </div>
    </section>
  );
}
