import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
    Calendar,
    Globe,
    GraduationCap,
    Building2,
    BadgeCheck,
    CheckCircle2,
    FileText,
    ExternalLink,
    ArrowLeft,
    Briefcase,
    DollarSign,
    Clock,
} from "lucide-react";

// Import all data sources directly from your project folder
import scholarships from "../data/scholarships.json";
import jobs from "../data/jobs.json";
import internships from "../data/internships.json";
import admissions from "../data/admissions.json";
import events from "../data/events.json";
import resources from "../data/resources.json";
import CurrencyConverter from "../components/common/CurrencyConverter";

// Centralized Data Map
const dataMap = {
    scholarships,
    jobs,
    internships,
    admissions,
    events,
    resources,
};

// Real, attractive fallback covers by category
const FALLBACK_IMAGES = {
    scholarships: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=1200",
    jobs: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200",
    internships: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200",
    admissions: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=1200",
    events: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=1200",
    resources: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=1200",
};

export default function OpportunityDetailPage() {
    const { category = "scholarships", id } = useParams();

    // Find category data list dynamically
    const categoryKey = category.toLowerCase();
    const dataset = dataMap[categoryKey] || dataMap.scholarships;

    // Find specific item by ID
    const item = dataset.find((item) => String(item.id) === String(id)) || dataset[0];

    const defaultImage = FALLBACK_IMAGES[categoryKey] || FALLBACK_IMAGES.scholarships;
    const [bannerImg, setBannerImg] = useState(item?.thumbnail || defaultImage);

    if (!item) {
        return <div className="p-12 text-center text-slate-600">Item not found.</div>;
    }

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800 pb-12">

            {/* Header Banner */}
            <div className="relative bg-slate-900 text-white overflow-hidden">
                {/* Background Image with overlay */}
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
                        className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm font-medium mb-6 transition"
                    >
                        <ArrowLeft size={16} /> Back to {categoryKey.charAt(0).toUpperCase() + categoryKey.slice(1)}
                    </Link>

                    <span className="counter inline-block mb-3 capitalize">
                        {item.category || categoryKey}
                    </span>

                    <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
                        {item.title}
                    </h1>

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
                            <div className="flex items-center gap-2">
                                <Calendar size={18} className="text-blue-400" />
                                <span>Deadline: {item.deadline}</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Main Column */}
                    <div className="lg:col-span-2 space-y-8 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm">

                        {/* Main Thumbnail Showcase */}
                        <div className="h-64 sm:h-80 w-full overflow-hidden rounded-xl bg-slate-100">
                            <img
                                src={bannerImg}
                                alt={item.title}
                                onError={() => setBannerImg(defaultImage)}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Overview */}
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

                        <div className="ticks my-6" />

                        {/* Dynamic Benefits / Compensation Section */}
                        <section>
                            <h2 className="text-2xl font-bold text-slate-900 mb-4">
                                {categoryKey === "jobs" || categoryKey === "internships" ? "Benefits & Compensation" : "Coverage & Financial Benefits"}
                            </h2>
                            <ul className="space-y-3">
                                <li className="flex items-start gap-3 text-slate-700">
                                    <CheckCircle2 size={20} className="text-green-600 shrink-0 mt-0.5" />
                                    <span>
                                        <strong>Status:</strong> {item.funding || item.salary || "Fully Supported / Verified"}
                                    </span>
                                </li>
                                <li className="flex items-start gap-3 text-slate-700">
                                    <CheckCircle2 size={20} className="text-green-600 shrink-0 mt-0.5" />
                                    <span>Comprehensive support coverage provided</span>
                                </li>
                                <li className="flex items-start gap-3 text-slate-700">
                                    <CheckCircle2 size={20} className="text-green-600 shrink-0 mt-0.5" />
                                    <span>Official certification & guidance upon completion</span>
                                </li>
                            </ul>
                        </section>

                        <div className="ticks my-6" />

                        {/* Eligibility Requirements */}
                        <section>
                            <h2 className="text-2xl font-bold text-slate-900 mb-4">Requirements & Eligibility</h2>
                            <ul className="space-y-3">
                                <li className="flex items-start gap-3 text-slate-700">
                                    <BadgeCheck size={20} className="text-blue-600 shrink-0 mt-0.5" />
                                    <span>Open to eligible candidates globally or specified regions</span>
                                </li>
                                <li className="flex items-start gap-3 text-slate-700">
                                    <BadgeCheck size={20} className="text-blue-600 shrink-0 mt-0.5" />
                                    <span>
                                        Target Level: <strong>{item.level || "All Experience Levels / Students"}</strong>
                                    </span>
                                </li>
                            </ul>
                        </section>

                        <div className="ticks my-6" />

                        {/* Required Documents */}
                        <section>
                            <h2 className="text-2xl font-bold text-slate-900 mb-4">Required Documents</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700">
                                <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl border border-slate-200">
                                    <FileText size={16} className="text-blue-600" />
                                    Resume / CV
                                </div>
                                <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl border border-slate-200">
                                    <FileText size={16} className="text-blue-600" />
                                    Identification / Passport
                                </div>
                                <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl border border-slate-200">
                                    <FileText size={16} className="text-blue-600" />
                                    Transcripts / Certificates
                                </div>
                                <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl border border-slate-200">
                                    <FileText size={16} className="text-blue-600" />
                                    Recommendation / Cover Letter
                                </div>
                            </div>
                        </section>
                    </div>

                    {/* Sidebar CTA */}
                    <div className="space-y-6">
                        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm sticky top-6">
                            <h3 className="text-lg font-bold text-slate-900 mb-4">Quick Summary</h3>

                            <div className="space-y-4 text-sm mb-6">
                                <div className="flex justify-between py-2 border-b border-slate-100">
                                    <span className="text-slate-500">Category</span>
                                    <span className="font-semibold capitalize">{categoryKey}</span>
                                </div>
                                {item.level && (
                                    <div className="flex justify-between py-2 border-b border-slate-100">
                                        <span className="text-slate-500">Level</span>
                                        <span className="font-semibold">{item.level}</span>
                                    </div>
                                )}
                                {item.country && (
                                    <div className="flex justify-between py-2 border-b border-slate-100">
                                        <span className="text-slate-500">Location</span>
                                        <span className="font-semibold">{item.country}</span>
                                    </div>
                                )}
                                <div className="flex justify-between py-2 border-b border-slate-100">
                                    <span className="text-slate-500">Deadline</span>
                                    <span className="font-semibold text-red-600">{item.deadline || "Open"}</span>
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
                        </div>

                        {/* 2. Live Currency & Stipend Converter Widget */}
                        <CurrencyConverter />

                    </div>

                </div>
            </div>

            {/* CSS Theme Footer Navigation */}
            <div id="next-steps" className="max-w-4xl mx-auto mt-16">
                <div id="docs">
                    <h4 className="font-bold text-slate-900 text-lg">Explore More Opportunities</h4>
                    <p className="text-slate-600 text-sm mt-1">Browse active listings across all categories.</p>
                </div>
                <div>
                    <ul>
                        <li>
                            <Link to="/scholarships">Scholarships</Link>
                        </li>
                        <li>
                            <Link to="/jobs">Jobs</Link>
                        </li>
                        <li>
                            <Link to="/internships">Internships</Link>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
}