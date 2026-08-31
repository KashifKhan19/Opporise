import { useState, useEffect } from "react";
import { Building2, ExternalLink, MapPin, RefreshCcw } from "lucide-react";

// Both of these are official, free, public JSON APIs meant for exactly this —
// no scraping, no ToS issue, no API key required.
const REMOTEOK_API = "https://remoteok.com/api";
const ARBEITNOW_API = "https://www.arbeitnow.com/api/job-board-api";
// Fallback CORS proxy in case a browser blocks the direct request — this is
// only a relay for public data, not a scraper.
const CORS_PROXY = "https://api.allorigins.win/raw?url=";

async function fetchWithFallback(url) {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("bad status");
    return await res.json();
  } catch {
    const res = await fetch(`${CORS_PROXY}${encodeURIComponent(url)}`);
    if (!res.ok) throw new Error("proxy failed too");
    return await res.json();
  }
}

function isInternship(title = "") {
  return /intern(ship)?/i.test(title);
}

export default function LiveJobsFeed({ mode = "jobs", limit = 8 }) {
  const [jobs, setJobs] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const [remoteok, arbeitnow] = await Promise.allSettled([
          fetchWithFallback(REMOTEOK_API),
          fetchWithFallback(ARBEITNOW_API),
        ]);

        let combined = [];

        if (remoteok.status === "fulfilled" && Array.isArray(remoteok.value)) {
          const items = remoteok.value.slice(1); // first item is a legal-notice object, not a job
          combined.push(
            ...items.map((job) => ({
              id: `remoteok-${job.id}`,
              title: job.position,
              organization: job.company,
              country: job.location || "Remote",
              link: job.url?.startsWith("http") ? job.url : `https://remoteok.com${job.url || ""}`,
              thumbnail: job.company_logo || job.logo,
              tags: job.tags || [],
              date: job.date,
            }))
          );
        }

        if (arbeitnow.status === "fulfilled" && arbeitnow.value?.data) {
          combined.push(
            ...arbeitnow.value.data.map((job) => ({
              id: `arbeitnow-${job.slug}`,
              title: job.title,
              organization: job.company_name,
              country: job.location || (job.remote ? "Remote" : "—"),
              link: job.url,
              thumbnail: null,
              tags: job.tags || [],
              date: job.created_at,
            }))
          );
        }

        // Split into jobs vs internships by title — Arbeitnow/RemoteOK don't
        // have a clean "internship" category field, so this is a best-effort filter.
        const filtered = combined.filter((job) => (mode === "internships" ? isInternship(job.title) : !isInternship(job.title)));

        // Most recent first
        filtered.sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0));

        if (!cancelled) {
          setJobs(filtered.slice(0, limit));
          setStatus(filtered.length ? "ready" : "empty");
        }
      } catch {
        if (!cancelled) setStatus("error");
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [mode, limit]);

  if (status === "error") return null; // fail silently — the curated section below still works

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            Live {mode === "internships" ? "Internships" : "Jobs"}
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Pulled automatically from public job board APIs — updates every time you load this page.
          </p>
        </div>
        <RefreshCcw size={18} className={`text-slate-400 ${status === "loading" ? "animate-spin" : ""}`} />
      </div>

      {status === "loading" && (
        <div className="grid gap-4 sm:grid-cols-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-28 animate-pulse rounded-xl bg-slate-100" />
          ))}
        </div>
      )}

      {status === "empty" && (
        <p className="text-sm text-slate-500 py-6 text-center">
          No live {mode} matched right now — check back soon, or browse the curated listings below.
        </p>
      )}

      {status === "ready" && (
        <div className="grid gap-4 sm:grid-cols-2">
          {jobs.map((job) => (
            <a
              key={job.id}
              href={job.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex gap-3 rounded-xl border border-slate-200 p-4 hover:border-blue-300 hover:shadow-sm transition"
            >
              <div className="h-10 w-10 shrink-0 rounded-lg bg-slate-100 flex items-center justify-center overflow-hidden">
                {job.thumbnail ? (
                  <img src={job.thumbnail} alt="" className="h-full w-full object-cover" />
                ) : (
                  <Building2 size={18} className="text-slate-400" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-slate-900 text-sm line-clamp-2">{job.title}</h3>
                <p className="text-xs text-slate-500 mt-1 truncate">{job.organization}</p>
                <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                  <MapPin size={11} /> {job.country}
                </p>
              </div>
              <ExternalLink size={14} className="text-blue-500 shrink-0 mt-1" />
            </a>
          ))}
        </div>
      )}

      <p className="mt-5 text-xs text-slate-400">
        Sources: RemoteOK &amp; Arbeitnow public job board APIs. Applications happen on the employer's own site.
      </p>
    </div>
  );
}
