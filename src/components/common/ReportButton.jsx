import { useState } from "react";
import { Flag, X, CheckCircle2 } from "lucide-react";
import { addReport } from "../../services/submissionsService";

const REASONS = [
  "Deadline has passed / listing has expired",
  "Official link is broken",
  "Looks like a scam / asks for payment",
  "Information is incorrect",
  "Other",
];

// A dedicated component (not inlined in OpportunityDetailPage) so the report
// flow can carry its own state cleanly: reason, a required reporter email
// (so there's someone to follow up with or credit), and an optional details
// field — both of which the email alert has supported since it was built,
// but this form never actually collected until now.
export default function ReportButton({ itemId, itemTitle, category }) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState(REASONS[0]);
  const [details, setDetails] = useState("");
  const [reporterEmail, setReporterEmail] = useState("");
  const [status, setStatus] = useState("idle");

  function close() {
    setOpen(false);
    // Reset after the close animation-equivalent delay isn't needed here —
    // there's no transition — but wait until next open to avoid a flash of
    // the old state while the modal is still visually closing.
    setTimeout(() => {
      setStatus("idle");
      setReason(REASONS[0]);
      setDetails("");
      setReporterEmail("");
    }, 200);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("submitting");
    try {
      await addReport({ itemId, itemTitle, category, reason, details, reporterEmail });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700"
      >
        <Flag size={15} /> Report a problem with this listing
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-labelledby="report-modal-title"
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                  <Flag size={18} />
                </span>
                <div>
                  <h2 id="report-modal-title" className="text-lg font-bold text-slate-900">
                    Report this listing
                  </h2>
                  <p className="mt-0.5 line-clamp-1 text-sm text-slate-500">{itemTitle}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="shrink-0 rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={20} />
              </button>
            </div>

            {status === "success" ? (
              <div className="mt-6 rounded-xl border border-green-200 bg-green-50 p-5 text-center">
                <CheckCircle2 className="mx-auto text-green-600" size={32} />
                <p className="mt-3 text-sm font-semibold text-slate-900">Thanks — we'll take a look.</p>
                <p className="mt-1 text-xs text-slate-500">
                  We review every report against the official source before making a change.
                </p>
                <button
                  type="button"
                  onClick={close}
                  className="mt-4 rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label htmlFor="report-reason" className="mb-1.5 block text-sm font-semibold text-slate-700">
                    What's the main issue?
                  </label>
                  <select
                    id="report-reason"
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-red-500"
                  >
                    {REASONS.map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="report-details" className="mb-1.5 block text-sm font-semibold text-slate-700">
                    Additional details <span className="font-normal text-slate-400">(optional)</span>
                  </label>
                  <textarea
                    id="report-details"
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    rows={3}
                    placeholder="For example, the official page now shows a different deadline…"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>

                <div>
                  <label htmlFor="report-email" className="mb-1.5 block text-sm font-semibold text-slate-700">
                    Your email
                  </label>
                  <input
                    id="report-email"
                    type="email"
                    required
                    value={reporterEmail}
                    onChange={(e) => setReporterEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-red-500"
                  />
                  <p className="mt-1 text-xs text-slate-400">
                    So we can follow up if we need more detail — never shared or published.
                  </p>
                </div>

                {status === "error" && (
                  <p className="text-sm font-medium text-red-600">Something went wrong — please try again.</p>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:opacity-60"
                >
                  <Flag size={16} />
                  {status === "submitting" ? "Sending..." : "Submit Report"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
