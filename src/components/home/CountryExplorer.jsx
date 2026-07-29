import { useEffect, useState } from "react";
import { ArrowUpRight, Globe2, MapPin, Users } from "lucide-react";
import { motion } from "framer-motion";

const destinations = [
  { code: "tur", label: "Turkey", opportunities: "Scholarships" },
  { code: "usa", label: "United States", opportunities: "Admissions & internships" },
  { code: "gbr", label: "United Kingdom", opportunities: "Admissions" },
  { code: "che", label: "Switzerland", opportunities: "Events" },
];

const number = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });

export default function CountryExplorer() {
  const [countries, setCountries] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const controller = new AbortController();

    async function loadCountries() {
      try {
        const response = await fetch(
          "https://restcountries.com/v3.1/alpha?codes=tur,usa,gbr,che&fields=cca3,name,flags,region,capital,population",
          { signal: controller.signal },
        );

        if (!response.ok) throw new Error("Country service unavailable");

        const data = await response.json();
        const byCode = new Map(data.map((country) => [country.cca3.toLowerCase(), country]));

        setCountries(destinations.map((destination) => ({ ...destination, ...byCode.get(destination.code) })).filter((country) => country.name));
        setStatus("ready");
      } catch (error) {
        if (error.name !== "AbortError") setStatus("error");
      }
    }

    loadCountries();
    return () => controller.abort();
  }, []);

  if (status === "error") return null;

  return (
    <section className="overflow-hidden bg-slate-950 py-20 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-sm font-semibold text-blue-100">
              <Globe2 size={15} /> Live country insights
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">Discover opportunities worldwide</h2>
            <p className="mt-3 max-w-2xl leading-7 text-slate-300">A live view of some of the places where students are finding their next opportunity.</p>
          </div>
          <p className="text-sm text-slate-400">Data powered by REST Countries</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-live="polite">
          {status === "loading" && destinations.map((destination) => (
            <div key={destination.code} className="h-52 animate-pulse rounded-2xl border border-white/10 bg-white/5" />
          ))}

          {status === "ready" && countries.map((country, index) => (
            <motion.article key={country.cca3} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: index * 0.07 }} className="group rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:-translate-y-1 hover:border-blue-300/50 hover:bg-white/10">
              <div className="flex items-start justify-between gap-4">
                <span className="text-4xl" role="img" aria-label={`${country.name.common} flag`}>{country.flags?.emoji}</span>
                <ArrowUpRight className="text-blue-300 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" size={20} />
              </div>
              <h3 className="mt-7 text-xl font-bold">{country.name.common}</h3>
              <p className="mt-1 text-sm text-blue-200">{country.opportunities}</p>
              <div className="mt-6 space-y-2 border-t border-white/10 pt-4 text-sm text-slate-300">
                <p className="flex items-center gap-2"><MapPin size={15} className="text-blue-300" /> {country.capital?.[0] || country.region}</p>
                <p className="flex items-center gap-2"><Users size={15} className="text-blue-300" /> {number.format(country.population)} people</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
