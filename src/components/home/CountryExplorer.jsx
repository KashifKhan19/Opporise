import { ArrowUpRight, Globe2, MapPin, Users } from "lucide-react";
import { motion } from "framer-motion";

// Previously fetched this from restcountries.com client-side, but that API
// has started rejecting requests from this origin (CORS), which logged a
// browser error on every homepage load — a real, confirmed Lighthouse
// "Best Practices" ding, and a wasted network request competing for
// bandwidth during first paint. These four countries' basic facts (flag,
// capital, population) don't change often enough to justify a live fetch —
// static data removes the failure mode entirely and renders instantly.
const destinations = [
  { cca3: "TUR", flag: "🇹🇷", name: "Turkey", opportunities: "Scholarships", capital: "Ankara", population: 85_660_000 },
  { cca3: "USA", flag: "🇺🇸", name: "United States", opportunities: "Admissions & internships", capital: "Washington, D.C.", population: 335_000_000 },
  { cca3: "GBR", flag: "🇬🇧", name: "United Kingdom", opportunities: "Admissions", capital: "London", population: 67_600_000 },
  { cca3: "CHE", flag: "🇨🇭", name: "Switzerland", opportunities: "Events", capital: "Bern", population: 8_900_000 },
];

const number = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });

export default function CountryExplorer() {
  return (
    <section className="overflow-hidden bg-slate-950 py-20 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-sm font-semibold text-blue-100">
              <Globe2 size={15} /> Country insights
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">Discover opportunities worldwide</h2>
            <p className="mt-3 max-w-2xl leading-7 text-slate-300">A look at some of the places where students are finding their next opportunity.</p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map((country, index) => (
            <motion.article
              key={country.cca3}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.07 }}
              className="group rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:-translate-y-1 hover:border-blue-300/50 hover:bg-white/10"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="text-4xl" role="img" aria-label={`${country.name} flag`}>{country.flag}</span>
                <ArrowUpRight className="text-blue-300 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" size={20} />
              </div>
              <h3 className="mt-7 text-xl font-bold">{country.name}</h3>
              <p className="mt-1 text-sm text-blue-200">{country.opportunities}</p>
              <div className="mt-6 space-y-2 border-t border-white/10 pt-4 text-sm text-slate-300">
                <p className="flex items-center gap-2"><MapPin size={15} className="text-blue-300" /> {country.capital}</p>
                <p className="flex items-center gap-2"><Users size={15} className="text-blue-300" /> {number.format(country.population)} people</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
