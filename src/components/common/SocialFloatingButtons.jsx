import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { FaWhatsapp, FaLinkedin } from "react-icons/fa";
import { WHATSAPP_GROUP_URL, LINKEDIN_GROUP_URL } from "../../config/social";

// Persistent, low-effort CTAs shown on every page (lives in MainLayout, not
// any one route). Stacked bottom-right: WhatsApp stays the larger primary
// pill (it's the daily-updates channel), LinkedIn and Donate sit above it as
// smaller icon buttons so all three are visible together without three
// competing full-width pills.
export default function SocialFloatingButtons() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <Link
        to="/donate"
        aria-label="Support Opporise"
        title="Support Opporise"
        className="relative flex items-center gap-2 rounded-full bg-red-500 px-4 py-3 text-white shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-red-600 hover:shadow-xl"
      >
        {/* Slow, gentle ping ring — draws the eye without being an
            obnoxious constant flash. Purely decorative, so it's hidden
            from screen readers. */}
        <span aria-hidden="true" className="absolute left-0 top-0 h-full w-11 rounded-full bg-red-400 opacity-75 animate-[ping_2.5s_cubic-bezier(0,0,0.2,1)_infinite]" />
        <Heart size={20} className="relative shrink-0 fill-white" />
        <span className="hidden text-sm font-semibold sm:inline">Support Us</span>
      </Link>

      <a
        href={LINKEDIN_GROUP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Join our LinkedIn group"
        title="Join our LinkedIn group"
        className="flex items-center gap-2 rounded-full bg-[#0A66C2] px-4 py-3 text-white shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-[#004182] hover:shadow-xl"
      >
        <FaLinkedin size={20} className="shrink-0" />
        <span className="hidden text-sm font-semibold sm:inline">Join LinkedIn</span>
      </a>

      <a
        href={WHATSAPP_GROUP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Join our WhatsApp group for daily opportunity updates"
        title="Join our WhatsApp group for daily updates"
        className="flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-white shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-[#1fbd5a] hover:shadow-xl"
      >
        <FaWhatsapp size={22} />
        <span className="hidden text-sm font-semibold sm:inline">Join for daily updates</span>
      </a>
    </div>
  );
}
