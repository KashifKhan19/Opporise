import { useState } from "react";
import { FaWhatsapp, FaTelegram, FaFacebook } from "react-icons/fa";
import { Link2, Check } from "lucide-react";

// Community sharing (WhatsApp/Telegram/Facebook groups) is the fastest
// traffic channel for a brand-new scholarship site — this makes sharing a
// specific listing a one-tap action instead of "copy the URL yourself".
export default function ShareButtons({ url, title, deadline }) {
  const [copied, setCopied] = useState(false);
  const shareText = deadline && deadline !== "Ongoing" ? `${title} — Deadline: ${deadline}` : title;
  const encodedUrl = encodeURIComponent(url);
  const encodedText = encodeURIComponent(shareText);

  const links = [
    {
      name: "WhatsApp",
      href: `https://wa.me/?text=${encodedText}%20${encodedUrl}`,
      Icon: FaWhatsapp,
      className: "bg-[#25D366] hover:bg-[#1fbd5a]",
    },
    {
      name: "Telegram",
      href: `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`,
      Icon: FaTelegram,
      className: "bg-[#0088cc] hover:bg-[#0077b3]",
    },
    {
      name: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      Icon: FaFacebook,
      className: "bg-[#1877F2] hover:bg-[#1567d3]",
    },
  ];

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable (older browser/insecure context) — silently no-op,
      // the visible URL bar is still a fallback for the user.
    }
  }

  return (
    <div className="mt-4">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
        Know someone who'd want this? Share it
      </p>
      <div className="flex gap-2">
        {links.map(({ name, href, Icon, className }) => (
          <a
            key={name}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Share on ${name}`}
            className={`flex h-10 w-10 items-center justify-center rounded-xl text-white transition ${className}`}
          >
            <Icon size={18} />
          </a>
        ))}
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy link"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:bg-slate-50"
        >
          {copied ? <Check size={18} className="text-green-600" /> : <Link2 size={18} />}
        </button>
      </div>
    </div>
  );
}
