import { useState, useEffect } from "react";
import { Calendar, Trophy, ExternalLink } from "lucide-react";

export default function EventsFeed() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://kontests.net/api/v1/all")
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.slice(0, 4).map((item) => ({
          title: item.name,
          platform: item.site || "Global",
          url: item.url,
          startTime: new Date(item.start_time).toLocaleDateString(),
          status: item.status === "BEFORE" ? "Upcoming" : "Live Now",
        }));
        setEvents(formatted);
        setLoading(false);
      })
      .catch(() => {
        setEvents([
          {
            title: "Global AI & Innovation Hackathon",
            platform: "Devpost",
            url: "https://devpost.com",
            startTime: "Aug 10",
            status: "Upcoming",
          },
          {
            title: "Open Source Summer Code Challenge",
            platform: "MLH",
            url: "https://mlh.io",
            startTime: "Aug 15",
            status: "Live Now",
          },
        ]);
        setLoading(false);
      });
  }, []);

  return (
    <div className="bg-slate-900 text-white p-5 rounded-2xl border border-slate-800 shadow-xl w-full">
      <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-slate-800">
        <div className="p-2 bg-blue-600/20 text-blue-400 rounded-xl border border-blue-500/20 shrink-0">
          <Trophy size={18} />
        </div>
        <div>
          <h3 className="text-sm font-bold text-white leading-tight">Live Hackathons</h3>
          <p className="text-[11px] text-slate-400">Active student summits</p>
        </div>
      </div>

      {loading ? (
        <div className="py-8 text-center text-xs text-slate-400">Loading events...</div>
      ) : (
        <div className="space-y-3">
          {events.map((ev, i) => (
            <div
              key={i}
              className="p-3 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:border-blue-500/50 transition flex flex-col gap-2"
            >
              <div className="flex items-center justify-between gap-1 text-[10px]">
                <span className="font-semibold px-2 py-0.5 rounded bg-blue-500/20 text-blue-300">
                  {ev.platform}
                </span>
                <span
                  className={`font-medium px-1.5 py-0.5 rounded ${
                    ev.status === "Live Now"
                      ? "bg-emerald-500/20 text-emerald-300"
                      : "bg-amber-500/20 text-amber-300"
                  }`}
                >
                  {ev.status}
                </span>
              </div>

              <h4 className="font-semibold text-slate-100 text-xs leading-snug line-clamp-2">
                {ev.title}
              </h4>

              <div className="flex items-center justify-between pt-1 text-[11px] text-slate-400">
                <span className="flex items-center gap-1">
                  <Calendar size={11} /> {ev.startTime}
                </span>
                <a
                  href={ev.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 font-semibold flex items-center gap-0.5"
                >
                  Join <ExternalLink size={10} />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}