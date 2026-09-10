import { FaWhatsapp, FaLinkedin } from "react-icons/fa";
import { WHATSAPP_GROUP_URL, LINKEDIN_GROUP_URL } from "../../config/social";

// Placed in the detail-page sidebar, right where someone who just read a
// full listing (i.e. someone actually engaged) is deciding what to do next —
// a better moment to ask than a generic homepage banner.
export default function WhatsAppCtaCard() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm text-center">
      <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366]/10 text-[#25D366]">
        <FaWhatsapp size={22} />
      </div>
      <h3 className="mt-3 text-sm font-bold text-slate-900">Never miss a deadline</h3>
      <p className="mt-1 text-xs text-slate-500">
        Join our WhatsApp group for daily scholarship, job and internship updates.
      </p>
      <a
        href={WHATSAPP_GROUP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1fbd5a]"
      >
        <FaWhatsapp size={16} />
        Join the group
      </a>
      <a
        href={LINKEDIN_GROUP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-[#0A66C2]/40 hover:text-[#0A66C2]"
      >
        <FaLinkedin size={16} />
        Join our LinkedIn group
      </a>
    </div>
  );
}
