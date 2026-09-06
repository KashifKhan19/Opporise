import { useState, useEffect } from "react";
import { Building2, ExternalLink, MapPin, RefreshCcw } from "lucide-react";

// All official, free, public JSON APIs meant for exactly this — no scraping,
// no ToS issue. (Indeed has no public API for pulling listings anymore, and
// its Terms of Service explicitly prohibit automated collection from the
// site — it's deliberately not one of these sources.)
const REMOTEOK_API = "https://remoteok.com/api";
const ARBEITNOW_API = "https://www.arbeitnow.com/api/job-board-api";
// Adzuna aggregates real postings from thousands of boards and employer
// sites (including many that are cross-posted to Indeed) via an official
// developer API. Free app_id/app_key from https://developer.adzuna.com/ —
// until both are set, this source is skipped, same as everything else here.
const ADZUNA_APP_ID = import.meta.env.VITE_ADZUNA_APP_ID;
const ADZUNA_APP_KEY = import.meta.env.VITE_ADZUNA_APP_KEY;
const ADZUNA_COUNTRY = import.meta.env.VITE_ADZUNA_COUNTRY || "us";
// Fallback CORS proxy in case a browser blocks a direct request — this is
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

// The raw firehose from these APIs includes a lot of listings that don't fit
// a graduate/student-facing site — manual-labor gig work, and postings whose
// title clearly isn't in English (this audience is reading an English-language
// site). Rather than a blocklist (whack-a-mole), require the title to look
// like a professional/office/tech/entry-level role, which is what "graduate
// and entry-level jobs" actually promises.
const RELEVANT_TITLE = /\b(intern(ship)?|graduate|junior|entry.?level|trainee|associate|analyst|assistant|coordinator|specialist|engineer|developer|programmer|designer|marketing|sales|consultant|research(er)?|manager|administrator|officer|representative|technician|support|customer|data|software|product|project|business|finance|accountant|hr\b|human resources|recruiter|writer|editor|content|social media|strategist|scientist|advisor|clerk)\b/i;
const NON_ENGLISH_HINT = /[À-ÖØ-öø-ÿ]{2,}|\b(de|da|do|para|em|und|der|die|das|le|la|les|el|los|las)\b/i;

function isRelevant(job) {
  const title = job.title || "";
  if (title.length < 4) return false;
  if (NON_ENGLISH_HINT.test(title)) return false;
  return RELEVANT_TITLE.test(title);
}

export default function LiveJobsFeed({ mode = "jobs", limit = 8 }) {
  const [jobs, setJobs] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const sources = [fetchWithFallback(REMOTEOK_API), fetchWithFallback(ARBEITNOW_API)];
        if (ADZUNA_APP_ID && ADZUNA_APP_KEY) {
          const adzunaUrl =
            `https://api.adzuna.com/v1/api/jobs/${ADZUNA_COUNTRY}/search/1` +
            `?app_id=${ADZUNA_APP_ID}&app_key=${ADZUNA_APP_KEY}&results_per_page=50&content-type=application/json`;
          sources.push(fetchWithFallback(adzunaUrl));
        }
        const [remoteok, arbeitnow, adzuna] = await Promise.allSettled(sources);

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

        if (adzuna?.status === "fulfilled" && Array.isArray(adzuna.value?.results)) {
          combined.push(
            ...adzuna.value.results.map((job) => ({
              id: `adzuna-${job.id}`,
              title: job.title,
              organization: job.company?.display_name || "Employer",
              country: job.location?.display_name || "—",
              link: job.redirect_url,
              thumbnail: null,
              tags: job.category?.label ? [job.category.label] : [],
              date: job.created,
            }))
          );
        }

        // Split into jobs vs internships by title — Arbeitnow/RemoteOK don't
        // have a clean "internship" category field, so this is a best-effort filter.
        const byMode = combined.filter((job) => (mode === "internships" ? isInternship(job.title) : !isInternship(job.title)));
        byMode.sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0)); // most recent first

        // Prefer listings that actually look like graduate/entry-level roles in
        // English; if that leaves fewer than `limit`, backfill with the next-best
        // unfiltered ones rather than showing an empty or half-full section.
        const relevant = byMode.filter(isRelevant);
        const rest = byMode.filter((job) => !isRelevant(job));
        const finalJobs = [...relevant, ...rest].slice(0, limit);

        if (!cancelled) {
          setJobs(finalJobs);
          setStatus(finalJobs.length ? "ready" : "empty");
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
        Sources: RemoteOK, Arbeitnow{ADZUNA_APP_ID && ADZUNA_APP_KEY ? " & Adzuna" : ""} public job APIs. Applications happen on the employer's own site.
      </p>
    </div>
  );
}
