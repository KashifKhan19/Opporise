import { FaWhatsapp } from "react-icons/fa";
import { WHATSAPP_GROUP_URL } from "../../config/social";

// A persistent, low-effort way to grow the WhatsApp community: this pattern
// (small floating action button, bottom-right, always visible) is the
// standard high-conversion placement for exactly this kind of CTA — it's
// present without ever blocking content, and shows up on every page since
// it lives in MainLayout rather than any one route.
export default function WhatsAppFloatingButton() {
  return (
    <a
      href={WHATSAPP_GROUP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Join our WhatsApp group for daily opportunity updates"
      title="Join our WhatsApp group for daily updates"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-white shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-[#1fbd5a] hover:shadow-xl"
    >
      <FaWhatsapp size={22} />
      <span className="hidden text-sm font-semibold sm:inline">Join for daily updates</span>
    </a>
  );
}
