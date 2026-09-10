import { useMemo } from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { getOpportunityStats } from "../../services/dataService";

// Placed after the "Latest X" sections rather than in the hero — by this
// point a visitor has actually scrolled through real, current listings, so
// the ask lands after value has already been delivered, not before it.
export default function SupportBanner() {
  const stats = useMemo(() => getOpportunityStats(), []);

  return (
    <section className="bg-slate-950 py-16">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-500/10 text-red-500">
          <Heart size={26} className="fill-red-500" />
        </div>

        <h2 className="mt-5 text-2xl sm:text-3xl font-bold text-white">
          Free for every student, forever — kept that way by people like you
        </h2>

        <p className="mt-4 text-slate-400 leading-relaxed max-w-2xl mx-auto">
          Every one of the {stats.total}+ opportunities here, across {stats.countries}+ countries, is
          researched and verified by hand — no scraping, no paywalls. If Opporise has ever helped you
          find a scholarship, job or admission, a small donation keeps it free for the next person too.
        </p>

        <Link
          to="/donate"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-red-500 px-6 py-3.5 font-semibold text-white transition hover:bg-red-600"
        >
          <Heart size={18} className="fill-white" />
          Support Opporise
        </Link>
      </div>
    </section>
  );
}
