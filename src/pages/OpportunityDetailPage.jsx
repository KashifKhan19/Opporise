import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
    Calendar,
    Globe,
    Building2,
    BadgeCheck,
    CheckCircle2,
    FileText,
    ExternalLink,
    ArrowLeft,
    AlertTriangle,
    Flag,
    X,
} from "lucide-react";

import scholarships from "../data/scholarships.json";
import jobs from "../data/jobs.json";
import internships from "../data/internships.json";
import admissions from "../data/admissions.json";
import events from "../data/events.json";
import fellowships from "../data/fellowships.json";
import resources from "../data/resources.json";
import governmentJobs from "../data/government-jobs.json";
import pakistanJobs from "../data/pakistan-jobs.json";
import CurrencyConverter from "../components/common/CurrencyConverter";
import ShareButtons from "../components/common/ShareButtons";
import WhatsAppCtaCard from "../components/common/WhatsAppCtaCard";
import AdSlot from "../components/ads/AdSlot";
import OpportunityGrid from "../components/common/OpportunityGrid";
import { AD_SLOTS } from "../config/ads";
import SEO, { SITE_URL } from "../components/seo/SEO";
import { getDeadlineStatus } from "../utils/dateUtils";
import { addReport } from "../services/submissionsService";

const dataMap = { scholarships, jobs, internships, admissions, events, fellowships, resources, "government-jobs": governmentJobs, "pakistan-jobs": pakistanJobs };

const FALLBACK_IMAGES = {
    scholarships: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=1200",
    jobs: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200",
    internships: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200",
    admissions: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=1200",
    events: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=1200",
    fellowships: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=1200",
    resources: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=1200",
    "government-jobs": "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=1200",
    "pakistan-jobs": "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=1200",
};

function ReportButton({ itemId, itemTitle, category }) {
    const [open, setOpen] = useState(false);
    const [reason, setReason] = useState("Deadline has passed");
    const [status, setStatus] = useState("idle");

    async function handleSubmit(e) {
        e.preventDefault();
        setStatus("submitting");
        try {
            await addReport({ itemId, itemTitle, category, reason });
            setStatus("success");
        } catch {
            setStatus("error");
        }
    }

    return (
        <>
            <button
                type="button"
                onClick={() => setOpen(true)}
                className="mt-3 w-full flex items-center justify-center gap-2 text-sm text-slate-500 hover:text-red-600 transition py-2"
            >
                <Flag size={14} /> Report a problem with this listing
            </button>

            {open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4" onClick={() => setOpen(false)}>
                    <div className="bg-white rounded-2xl p-6 max-w-sm w-full" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="font-bold text-slate-900">Report this listing</h3>
                            <button onClick={() => setOpen(false)} aria-label="Close">
                                <X size={20} className="text-slate-400" />
                            </button>
                        </div>

                        {status === "success" ? (
                            <p className="text-sm text-green-700">Thanks — we'll take a look.</p>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <select
                                    value={reason}
                                    onChange={(e) => setReason(e.target.value)}
                                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                                >
                                    <option>Deadline has passed</option>
                                    <option>Link is broken</option>
                                    <option>Looks like a scam / asks for payment</option>
                                    <option>Information is incorrect</option>
                                    <option>Other</option>
                                </select>
                                <button
                                    type="submit"
                                    disabled={status === "submitting"}
                                    className="w-full rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold py-2.5 transition disabled:opacity-60"
                                >
                                    {status === "submitting" ? "Sending..." : "Submit Report"}
                                </button>
                                {status === "error" && <p className="text-xs text-red-600">Something went wrong — try again.</p>}
                            </form>
                        )}
                    </div>
                </div>
            )}
        </>
    );
}

// Turns a category slug into a display label — a plain charAt(0).toUpperCase()
// works for single-word slugs but mangles hyphenated ones like
// "government-jobs" into "Government-jobs", so title-case every word instead.
function formatCategoryLabel(categoryKey) {
    return categoryKey
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}

// BreadcrumbList helps Google understand the site's hierarchy (Home > category
// > listing) and can make search results show a breadcrumb trail instead of a
// raw URL — a small but real click-through-rate lever, and it's the kind of
// structured internal-linking signal that helps crawlers prioritize deep pages.
function buildBreadcrumbJsonLd(item, categoryKey) {
    const categoryLabel = formatCategoryLabel(categoryKey);
    return {
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
            { "@type": "ListItem", position: 2, name: categoryLabel, item: `${SITE_URL}/${categoryKey}` },
            { "@type": "ListItem", position: 3, name: item.title, item: `${SITE_URL}/opportunity/${categoryKey}/${item.id}` },
        ],
    };
}

function buildMainJsonLd(item, categoryKey) {
    // Google requires `datePosted` for JobPosting rich results, and most of our
    // "jobs" listings link to a general careers portal rather than one specific
    // vacancy — using JobPosting for those risks a Search Console structured-data
    // error (or a manual action for misuse). Only emit it when we actually have
    // a real posting date to back it up.
    if (categoryKey === "jobs" && item.datePosted) {
        return {
            "@type": "JobPosting",
            title: item.title,
            description: item.description || item.title,
            datePosted: item.datePosted,
            validThrough: item.deadline && item.deadline.toLowerCase() !== "ongoing" ? item.deadline : undefined,
            employmentType: "FULL_TIME",
            hiringOrganization: {
                "@type": "Organization",
                name: item.organization,
            },
            jobLocation: {
                "@type": "Place",
                address: item.country,
            },
        };
    }

    if (categoryKey === "events") {
        return {
            "@type": "Event",
            name: item.title,
            description: item.description || item.title,
            startDate: item.deadline && item.deadline.toLowerCase() !== "ongoing" ? item.deadline : undefined,
            location: {
                "@type": "Place",
                name: item.country,
            },
            organizer: {
                "@type": "Organization",
                name: item.organization,
            },
        };
    }

    return {
        "@type": "WebPage",
        name: item.title,
        description: item.description || item.title,
    };
}

function buildJsonLd(item, categoryKey) {
    return {
        "@context": "https://schema.org",
        "@graph": [buildBreadcrumbJsonLd(item, categoryKey), buildMainJsonLd(item, categoryKey)],
    };
}

export default function OpportunityDetailPage() {
    const { category = "scholarships", id } = useParams();
    const categoryKey = category.toLowerCase();
    const dataset = dataMap[categoryKey];
    const item = dataset?.find((item) => String(item.id) === String(id));

    const defaultImage = FALLBACK_IMAGES[categoryKey] || FALLBACK_IMAGES.scholarships;
    const [bannerImg, setBannerImg] = useState(item?.thumbnail || defaultImage);

    if (!item) {
        return (
            <div className="p-12 text-center text-slate-600">
                <SEO title="Not found" noindex path={`/opportunity/${categoryKey}/${id}`} />
                Item not found.
            </div>
        );
    }

    const status = getDeadlineStatus(item.deadline);

    // Same-category listings (excluding this one) — real internal linking
    // instead of a static 3-category list, so visitors have somewhere
    // relevant to go next.
    const related = dataset.filter((other) => other.id !== item.id).slice(0, 4);

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800 pb-12">
            <SEO
                title={item.title}
                description={item.description || `${item.title} — ${item.organization || ""} — ${item.country || ""}`}
                path={`/opportunity/${categoryKey}/${item.id}`}
                image={item.thumbnail || defaultImage}
                type="article"
                jsonLd={buildJsonLd(item, categoryKey)}
                noindex={status.expired}
            />

            {status.expired && (
                <div className="bg-amber-500 text-amber-950 text-sm font-semibold">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2">
                        <AlertTriangle size={18} />
                        This deadline has passed. It's kept here for reference — check the official link for any extensions.
                    </div>
                </div>
            )}

            {/* Header Banner */}
            <div className="relative bg-slate-900 text-white overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src={bannerImg}
                        alt={item.title}
                        onError={() => setBannerImg(defaultImage)}
                        className="w-full h-full object-cover opacity-25 blur-sm scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent" />
                </div>

                <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <Link
                        to={`/${categoryKey}`}
                        className="flex w-fit items-center gap-2 text-blue-400 hover:text-blue-300 text-sm font-medium mb-6 transition"
                    >
                        <ArrowLeft size={16} /> Back to {formatCategoryLabel(categoryKey)}
                    </Link>

                    <span className="inline-block mb-3 rounded-full border border-blue-400/40 bg-blue-500/20 px-3 py-1 text-sm font-semibold text-blue-100">
                        {formatCategoryLabel(item.category || categoryKey)}
                    </span>

                    <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">{item.title}</h1>

                    <div className="flex flex-wrap items-center gap-6 text-slate-300 text-sm">
                        {item.organization && (
                            <div className="flex items-center gap-2">
                                <Building2 size={18} className="text-blue-400" />
                                <span>{item.organization}</span>
                            </div>
                        )}
                        {item.country && (
                            <div className="flex items-center gap-2">
                                <Globe size={18} className="text-blue-400" />
                                <span>{item.country}</span>
                            </div>
                        )}
                        {item.deadline && (
                            <div className={`flex items-center gap-2 ${status.expired ? "text-slate-400" : ""}`}>
                                <Calendar size={18} className={status.expired ? "text-slate-400" : "text-blue-400"} />
                                <span>{status.expired ? "Deadline passed" : `Deadline: ${item.deadline}`}</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-8 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm">
                        <div className="h-64 sm:h-80 w-full overflow-hidden rounded-xl bg-slate-100">
                            <img
                                src={bannerImg}
                                alt={item.title}
                                onError={() => setBannerImg(defaultImage)}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        <section>
                            <h2 className="text-2xl font-bold text-slate-900 mb-4">Overview</h2>
                            <p className="text-slate-600 leading-relaxed">
                                {item.description || (
                                    <>
                                        Applications are open for <strong>{item.title}</strong> by{" "}
                                        <strong>{item.organization || "the host provider"}</strong>. This{" "}
                                        {categoryKey.slice(0, -1)} opportunity is hosted in{" "}
                                        <strong>{item.country || "International location"}</strong>.
                                    </>
                                )}
                            </p>
                        </section>

                        <hr className="my-6 border-slate-200" />

                        <section>
                            <h2 className="text-2xl font-bold text-slate-900 mb-4">
                                {categoryKey === "jobs" || categoryKey === "internships" ? "Benefits & Compensation" : "Coverage & Financial Benefits"}
                            </h2>
                            <ul className="space-y-3">
                                {(item.benefits || [
                                    item.funding || item.salary || "Fully Supported / Verified",
                                    "Comprehensive support coverage provided",
                                    "Official certification & guidance upon completion",
                                ]).map((benefit, i) => (
                                    <li key={i} className="flex items-start gap-3 text-slate-700">
                                        <CheckCircle2 size={20} className="text-green-600 shrink-0 mt-0.5" />
                                        <span>{benefit}</span>
                                    </li>
                                ))}
                            </ul>
                        </section>

                        <hr className="my-6 border-slate-200" />

                        <section>
                            <h2 className="text-2xl font-bold text-slate-900 mb-4">Requirements & Eligibility</h2>
                            <ul className="space-y-3">
                                {(item.requirements || [
                                    "Open to eligible candidates globally or specified regions",
                                    `Target Level: ${item.level || "All Experience Levels / Students"}`,
                                ]).map((req, i) => (
                                    <li key={i} className="flex items-start gap-3 text-slate-700">
                                        <BadgeCheck size={20} className="text-blue-600 shrink-0 mt-0.5" />
                                        <span>{req}</span>
                                    </li>
                                ))}
                            </ul>
                        </section>

                        <hr className="my-6 border-slate-200" />

                        <section>
                            <h2 className="text-2xl font-bold text-slate-900 mb-4">Required Documents</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700">
                                {(item.documents || ["Resume / CV", "Identification / Passport", "Transcripts / Certificates", "Recommendation / Cover Letter"]).map(
                                    (doc, i) => (
                                        <div key={i} className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl border border-slate-200">
                                            <FileText size={16} className="text-blue-600" />
                                            {doc}
                                        </div>
                                    )
                                )}
                            </div>
                        </section>
                    </div>

                    <div className="space-y-6">
                        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm sticky top-6">
                            <h3 className="text-lg font-bold text-slate-900 mb-4">Quick Summary</h3>

                            <div className="space-y-4 text-sm mb-6">
                                <div className="flex justify-between gap-4 py-2 border-b border-slate-100">
                                    <span className="shrink-0 text-slate-500">Category</span>
                                    <span className="font-semibold text-right">{formatCategoryLabel(categoryKey)}</span>
                                </div>
                                {item.level && (
                                    <div className="flex justify-between gap-4 py-2 border-b border-slate-100">
                                        <span className="shrink-0 text-slate-500">Level</span>
                                        <span className="font-semibold text-right">{item.level}</span>
                                    </div>
                                )}
                                {item.country && (
                                    <div className="flex justify-between gap-4 py-2 border-b border-slate-100">
                                        <span className="shrink-0 text-slate-500">Location</span>
                                        <span className="font-semibold text-right">{item.country}</span>
                                    </div>
                                )}
                                <div className="flex justify-between gap-4 py-2 border-b border-slate-100">
                                    <span className="shrink-0 text-slate-500">Deadline</span>
                                    <span className={`font-semibold text-right ${status.expired ? "text-slate-400" : "text-red-600"}`}>
                                        {status.expired ? "Passed" : item.deadline || "Open"}
                                    </span>
                                </div>
                            </div>

                            <a
                                href={item.link || item.officialLink || "#"}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 px-4 rounded-xl shadow transition"
                            >
                                Official Link / Apply
                                <ExternalLink size={18} />
                            </a>

                            <ShareButtons
                                url={`${SITE_URL}/opportunity/${categoryKey}/${item.id}`}
                                title={item.title}
                                deadline={status.expired ? undefined : item.deadline}
                            />

                            <ReportButton itemId={item.id} itemTitle={item.title} category={categoryKey} />
                        </div>

                        <WhatsAppCtaCard />

                        <CurrencyConverter />

                        <AdSlot slot={AD_SLOTS.detailSidebar} />
                    </div>
                </div>
            </div>

            {related.length > 0 && (
                <div className="max-w-6xl mx-auto mt-16 px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between gap-4 mb-6">
                        <div>
                            <h2 className="font-bold text-slate-900 text-xl sm:text-2xl">
                                More {formatCategoryLabel(categoryKey)} You Might Like
                            </h2>
                            <p className="text-slate-600 text-sm mt-1">Other open listings in the same category, picked for you.</p>
                        </div>
                        <Link
                            to={`/${categoryKey}`}
                            className="hidden sm:inline-flex shrink-0 items-center gap-1 font-semibold text-blue-600 hover:text-blue-700"
                        >
                            View all <ArrowLeft size={16} className="rotate-180" />
                        </Link>
                    </div>

                    <OpportunityGrid data={related} />
                </div>
            )}
        </div>
    );
}
