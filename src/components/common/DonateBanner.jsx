import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, X } from "lucide-react";

const STORAGE_KEY = "opporise_donate_banner_last_shown";

function todayString() {
  return new Date().toISOString().slice(0, 10); // YYYY-MM-DD, local runtime clock
}

// A once-per-day, dismissible nudge toward the Donate page — lives in
// MainLayout (not any one route) since most traffic lands directly on a
// shared listing link rather than the homepage, so this needs to show up
// no matter which page someone first opens that day. Never blocks the
// page: it's a small corner card, closable, and never reappears once
// dismissed until the next calendar day.
//
// Positioned top-right (below the sticky navbar) rather than a bottom
// corner deliberately — SocialFloatingButtons already occupies bottom-right
// on every page, and on narrow phones a second bottom-corner element would
// overlap it.
export default function DonateBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let lastShown;
    try {
      lastShown = localStorage.getItem(STORAGE_KEY);
    } catch {
      // Storage can be unavailable (private browsing, blocked site data) —
      // just skip the banner entirely rather than risk showing it every
      // single page load.
      return;
    }

    if (lastShown === todayString()) return;

    // Small delay so it doesn't compete with the page's own first paint —
    // the visitor sees actual content land before anything else asks for
    // their attention.
    const timer = setTimeout(() => {
      setVisible(true);
      try {
        localStorage.setItem(STORAGE_KEY, todayString());
      } catch {
        // Nothing to do — worst case it shows again next load this session.
      }
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: -12, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -12, scale: 0.95 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="fixed right-5 top-24 z-40 w-[calc(100vw-2.5rem)] max-w-xs rounded-2xl border border-red-100 bg-white p-4 shadow-xl shadow-black/10"
          role="complementary"
          aria-label="Support Opporise"
        >
          <button
            type="button"
            onClick={() => setVisible(false)}
            aria-label="Dismiss"
            className="absolute right-2.5 top-2.5 rounded-full p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
          >
            <X size={16} />
          </button>

          <div className="flex items-start gap-3 pr-4">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600">
              <Heart size={16} className="fill-red-600" />
            </span>
            <div>
              <p className="text-sm font-bold text-slate-900">Enjoying Opporise?</p>
              <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                It's free and always will be. If it's helped you, a small donation helps keep it that
                way for the next person.
              </p>
            </div>
          </div>

          <div className="mt-3 flex gap-2">
            <Link
              to="/donate"
              onClick={() => setVisible(false)}
              className="flex-1 rounded-lg bg-red-500 px-3 py-2 text-center text-xs font-semibold text-white transition hover:bg-red-600"
            >
              Support Us
            </Link>
            <button
              type="button"
              onClick={() => setVisible(false)}
              className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-500 transition hover:bg-slate-50"
            >
              Not now
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
