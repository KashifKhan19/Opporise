import { useEffect, useRef } from "react";
import { ADSENSE_CLIENT_ID } from "../../config/ads";

// Renders one manual Google AdSense display ad unit. Pass a `slot` id from
// src/config/ads.js — until that's filled in with a real ad-unit id from
// your AdSense dashboard, this renders nothing, so it's safe to leave wired
// into pages ahead of creating the actual ad units.
export default function AdSlot({ slot, className = "" }) {
  const pushed = useRef(false);

  useEffect(() => {
    if (!slot || pushed.current) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushed.current = true;
    } catch {
      // AdSense script not loaded yet, or blocked by the visitor's ad blocker —
      // fail silently rather than break the page for anyone running one.
    }
  }, [slot]);

  if (!slot) return null;

  return (
    <div className={`mx-auto w-full text-center ${className}`}>
      <p className="mb-1 text-[10px] uppercase tracking-wide text-slate-400">Advertisement</p>
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={ADSENSE_CLIENT_ID}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
