import { useSearchParams } from "react-router-dom";
import { Link } from "react-router-dom";
import events from "../data/events.json";
import OpportunityGrid from "../components/common/OpportunityGrid";
import EventsFeed from "../components/common/EventsFeed";
import SearchBar from "../components/common/SearchBar";
import FilterBar from "../components/common/FilterBar";
import CategoryIntro from "../components/common/CategoryIntro";
import FAQSection from "../components/common/FAQSection";
import SEO from "../components/seo/SEO";
import useOpportunities from "../hooks/useOpportunities";
import { getCategoryFaq, buildFaqJsonLd } from "../data/faq";

const faqItems = getCategoryFaq("events");

export default function Events() {
  const [searchParams] = useSearchParams();
  const { search, setSearch, filter, setFilter, country, setCountry, countries, filtered } = useOpportunities(
    events,
    searchParams.get("search") || ""
  );

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      <SEO
        title="Global Events, Hackathons & Summits"
        description="Live competitions, webinars, hackathons and global summits for students — curated and updated regularly."
        path="/events"
        jsonLd={buildFaqJsonLd(faqItems)}
      />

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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 mt-12">
        <CategoryIntro>
          <h2 className="text-xl font-bold text-slate-900">What Counts as an Event Here, and Why It's Worth Your Time</h2>
          <p>
            We keep the bar for what counts as an "event" here deliberately narrow: academic conferences, hackathons, case competitions,
            workshops and fellowship info sessions with a real, dated registration deadline. Generic recurring webinars or meetups without a
            clear start date don't fit the deadline-driven format the rest of this site uses, so we leave those out.
          </p>
          <p>
            What an event is actually worth to your applications varies by type — a hackathon or case competition gives you a concrete project
            to cite, an academic conference is genuinely valuable if you're presenting research (less so if you're only attending), and a
            fellowship info session is mostly useful for direct access to program officers and alumni. Weigh that against the time cost before
            committing to one, especially for anything requiring travel.
          </p>
          <p>
            Both in-person and virtual formats show up here, and we note when an event is fully virtual or hybrid, since that materially
            changes whether travel funding or a visa is even a consideration. Some professional conferences do charge a registration fee even
            for students — often with an early-bird discount for registering well before the event — while most student-focused hackathons and
            organization-run summits are free; the funding/coverage field on each card tells you which before you commit.
          </p>
        </CategoryIntro>

        <section>
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-slate-900">Featured Events</h2>
            <p className="text-slate-500 text-sm">Hand-picked conferences, webinars, and hackathons.</p>
          </div>

          <SearchBar value={search} onChange={setSearch} />
          <div className="mt-6">
            <FilterBar value={filter} onChange={setFilter} countries={countries} countryValue={country} onCountryChange={setCountry} />
          </div>
          <p className="mt-7 mb-6 text-sm font-medium text-slate-500">
            {filtered.length} {filtered.length === 1 ? "event" : "events"} found
          </p>

          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 py-16 text-center bg-white">
              <h3 className="text-xl font-semibold text-slate-700">Nothing open right now</h3>
              <p className="mt-2 text-slate-500">
                <Link to="/submit-opportunity" className="text-blue-600 font-semibold hover:underline">
                  Know an event we're missing? Submit it →
                </Link>
              </p>
            </div>
          ) : (
            <OpportunityGrid data={filtered} category="events" />
          )}
        </section>

        <section>
          <EventsFeed />
        </section>

        <section className="border-t border-slate-200 pt-12">
          <FAQSection title="Events FAQs" items={faqItems} />
        </section>
      </div>
    </div>
  );
}
