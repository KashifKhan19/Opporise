import { useMemo, useState } from "react";
import { Heart, Copy, Check, ShieldAlert, Sparkles } from "lucide-react";
import SEO from "../components/seo/SEO";
import { USDT_TRC20_ADDRESS } from "../config/donate";
import { getOpportunityStats } from "../services/dataService";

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
    <div className="flex items-center gap-2 rounded-xl border-2 border-red-100 bg-red-50/50 p-3">
      <code className="flex-1 min-w-0 break-all text-sm font-medium text-slate-800">{address}</code>
      <button
        type="button"
        onClick={handleCopy}
        className="shrink-0 flex items-center gap-1.5 rounded-lg bg-red-500 px-3.5 py-2.5 text-xs font-semibold text-white transition hover:bg-red-600"
      >
        {copied ? <Check size={14} /> : <Copy size={14} />}
        {copied ? "Copied!" : "Copy"}
      </button>
    </div>
  );
}

const SUGGESTIONS = [
  { amount: "$2", note: "the price of a cup of tea" },
  { amount: "$5", note: "a fair coffee, anywhere" },
  { amount: "$10+", note: "if this genuinely changed your plans" },
];

export default function Donate() {
  const stats = useMemo(() => getOpportunityStats(), []);
  const isConfigured = Boolean(USDT_TRC20_ADDRESS);
  const qrSrc = isConfigured
    ? `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(USDT_TRC20_ADDRESS)}`
    : null;

  return (
    <>
      <SEO
        title="Support Opporise"
        description="Opporise is free for everyone and run independently. If it's helped you find a scholarship, job or admission, consider supporting the running costs."
        path="/donate"
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950 py-20 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(239,68,68,.28),_transparent_38%),radial-gradient(circle_at_bottom_left,_rgba(239,68,68,.18),_transparent_32%)]" />

        <div className="relative mx-auto max-w-2xl px-6 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-500/15 text-red-400">
            <Heart size={30} className="fill-red-400" />
          </div>

          <h1 className="mt-6 text-4xl sm:text-5xl font-bold tracking-tight">
            You found this for free. <span className="text-red-400">Help the next person too.</span>
          </h1>

          <p className="mt-5 text-lg text-slate-300 leading-relaxed">
            Every one of the <strong className="text-white">{stats.total}+ opportunities</strong> here,
            across <strong className="text-white">{stats.countries}+ countries</strong>, is researched
            and kept accurate by hand — nights and weekends, not a company. If something here mattered
            to you, this is how you say thanks.
          </p>
        </div>
      </section>

      {/* Body */}
      <section className="py-16 bg-slate-50 min-h-screen">
        <div className="mx-auto max-w-2xl px-6">
          <div className="rounded-2xl border-2 border-red-100 bg-white p-8 shadow-sm">
            {isConfigured ? (
              <>
                <div className="flex items-center gap-2">
                  <Sparkles size={18} className="text-red-500" />
                  <h2 className="text-lg font-bold text-slate-900">Donate via USDT</h2>
                </div>
                <p className="mt-1 text-sm text-slate-500">
                  Works from any country, in any currency — convert whatever you have into USDT on any
                  exchange (Binance, etc.) and send it here. Takes under a minute.
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {SUGGESTIONS.map((s) => (
                    <div key={s.amount} className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs text-slate-600">
                      <span className="font-bold text-slate-900">{s.amount}</span> — {s.note}
                    </div>
                  ))}
                </div>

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
                        different coin or using a different network can result in permanent loss of
                        funds. Double-check the address before sending.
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

          <p className="mt-6 text-center text-sm text-slate-500">
            No account, no subscription, nothing recurring — just a one-time thank-you, if and when you
            want to.
          </p>

          <p className="mt-8 text-center text-xs text-slate-400">
            Donations support running this site and are not tax-deductible. They don't grant priority
            review of submitted opportunities or any special access.
          </p>
        </div>
      </section>
    </>
  );
}
