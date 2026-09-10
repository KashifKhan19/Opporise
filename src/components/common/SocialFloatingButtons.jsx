import { FaWhatsapp, FaLinkedin } from "react-icons/fa";
import { WHATSAPP_GROUP_URL, LINKEDIN_GROUP_URL } from "../../config/social";

// Persistent, low-effort community CTAs shown on every page (lives in
// MainLayout, not any one route). Stacked bottom-right: WhatsApp stays the
// larger primary pill (it's the daily-updates channel), LinkedIn sits above
// it as a smaller icon button so both groups are visible together without
// two competing full-width pills.
export default function SocialFloatingButtons() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <a
        href={LINKEDIN_GROUP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Join our LinkedIn group"
        title="Join our LinkedIn group"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0A66C2] text-white shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-[#004182] hover:shadow-xl"
      >
        <FaLinkedin size={20} />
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
