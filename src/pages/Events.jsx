import events from "../data/events.json";
import OpportunityGrid from "../components/common/OpportunityGrid";
import EventsFeed from "../components/common/EventsFeed";
import SEO from "../components/seo/SEO";
import { filterActive, sortByDeadline } from "../utils/dateUtils";

export default function Events() {
  const activeEvents = sortByDeadline(filterActive(events));

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      <SEO
        title="Global Events, Hackathons & Summits"
        description="Live competitions, webinars, hackathons and global summits for students — curated and updated regularly."
        path="/events"
      />

      {/* Full-width Hero Header */}
      <section className="relative overflow-hidden bg-slate-950 py-16 md:py-24 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(59,130,246,.38),_transparent_34%),radial-gradient(circle_at_bottom_left,_rgba(99,102,241,.35),_transparent_32%)] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-flex rounded-full border border-blue-400/30 bg-blue-500/10 px-3.5 py-1 text-xs font-semibold text-blue-300 backdrop-blur-sm">
            Curated Opportunities
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl md:text-6xl text-white">
            Global Events & Hackathons
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-300">
            Discover live competitions, webinars, and global summits from around the world.
          </p>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 mt-12">
        {/* Curated Events Grid */}
        <section>
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-slate-900">Featured Events</h2>
            <p className="text-slate-500 text-sm">Hand-picked conferences, webinars, and hackathons.</p>
          </div>
          <OpportunityGrid data={activeEvents} category="events" />
        </section>

        {/* Dynamic Live API Feed */}
        <section>
          <EventsFeed />
        </section>
      </div>
    </div>
  );
}
