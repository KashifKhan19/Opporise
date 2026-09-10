import { useState } from "react";
import { Heart, Copy, Check, ShieldAlert } from "lucide-react";
import SEO from "../components/seo/SEO";
import { USDT_TRC20_ADDRESS } from "../config/donate";

function CopyableAddress({ address }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API can be unavailable (e.g. insecure context) — the
      // address is still selectable/readable as plain text either way.
    }
  }

  return (
    <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3">
      <code className="flex-1 min-w-0 break-all text-sm text-slate-700">{address}</code>
      <button
        type="button"
        onClick={handleCopy}
        className="shrink-0 flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
      >
        {copied ? <Check size={14} /> : <Copy size={14} />}
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}

export default function Donate() {
  const isConfigured = Boolean(USDT_TRC20_ADDRESS);
  const qrSrc = isConfigured
    ? `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(USDT_TRC20_ADDRESS)}`
    : null;

  return (
    <section className="py-24 min-h-screen bg-slate-50">
      <SEO
        title="Support Opporise"
        description="Opporise is free for everyone and run independently. If it's helped you find a scholarship, job or admission, consider supporting the running costs."
        path="/donate"
      />

      <div className="mx-auto max-w-2xl px-6 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-red-600">
          <Heart size={26} className="fill-red-600" />
        </div>

        <h1 className="mt-6 text-4xl font-bold text-slate-900">Support Opporise</h1>

        <p className="mt-4 text-slate-600 leading-relaxed">
          Every listing on this site is researched, verified and kept up to date by hand — no
          scraping, no paywalls, and nothing here has ever cost you a rupee to use. If Opporise has
          helped you find a scholarship, job, admission or internship, a small donation helps cover
          hosting and the time that goes into keeping it accurate. It's entirely optional — the site
          stays free either way.
        </p>

        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm text-left">
          {isConfigured ? (
            <>
              <h2 className="text-lg font-bold text-slate-900">Donate via USDT</h2>
              <p className="mt-1 text-sm text-slate-500">
                Works from any country, in any currency — convert whatever you have into USDT on any
                exchange (Binance, etc.) and send it here.
              </p>

              <div className="mt-6 flex flex-col items-center gap-6 sm:flex-row sm:items-start">
                {qrSrc && (
                  <img
                    src={qrSrc}
                    alt="QR code for the USDT donation wallet address"
                    width={160}
                    height={160}
                    className="shrink-0 rounded-xl border border-slate-200 p-2"
                  />
                )}
                <div className="w-full">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-2">
                    Wallet address (TRC20 network)
                  </p>
                  <CopyableAddress address={USDT_TRC20_ADDRESS} />

                  <div className="mt-4 flex items-start gap-2 rounded-xl bg-amber-50 p-3 text-xs text-amber-800">
                    <ShieldAlert size={16} className="mt-0.5 shrink-0" />
                    <span>
                      Only send <strong>USDT on the TRC20 network</strong> to this address. Sending a
                      different coin or using a different network can result in permanent loss of funds.
                      Double-check the address before sending.
                    </span>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <p className="text-slate-500">
              Donations aren't set up yet — check back soon, or use the{" "}
              <a href="/contact" className="text-blue-600 font-semibold hover:underline">
                Contact
              </a>{" "}
              page if you'd like to support the project another way.
            </p>
          )}
        </div>

        <p className="mt-8 text-xs text-slate-400">
          Donations support running this site and are not tax-deductible. They don't grant priority
          review of submitted opportunities or any special access.
        </p>
      </div>
    </section>
  );
}
