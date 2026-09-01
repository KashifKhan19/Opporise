import { useState } from "react";
import { AlertTriangle, Download, Flag, X } from "lucide-react";
import { downloadBrowserData, saveOpportunityReport } from "../../services/browserStorage";

const REASONS = [
  "The deadline is incorrect or has passed",
  "The official link is broken",
  "This looks like a scam or misleading listing",
  "Funding, eligibility or location is incorrect",
  "Other correction",
];

export default function ReportOpportunity({ item, category }) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("idle");
  const [savedReport, setSavedReport] = useState(null);

  function close() {
    setOpen(false);
    setStatus("idle");
    setSavedReport(null);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    try {
      const report = saveOpportunityReport({
        opportunityId: item.id,
        opportunityTitle: item.title,
        category,
        reason: new FormData(form).get("reason"),
        details: new FormData(form).get("details"),
        reporterEmail: new FormData(form).get("reporterEmail"),
      });
      setSavedReport(report);
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700">
        <Flag size={16} /> Report a problem with this listing
      </button>

      {open && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/60 p-4" role="dialog" aria-modal="true" aria-labelledby="report-title">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="inline-flex rounded-xl bg-red-50 p-2 text-red-600"><Flag size={20} /></div>
                <h2 id="report-title" className="mt-3 text-xl font-bold text-slate-900">Report this listing</h2>
                <p className="mt-1 text-sm text-slate-500">Help other visitors avoid outdated or misleading information.</p>
              </div>
              <button type="button" onClick={close} aria-label="Close report form" className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"><X size={20} /></button>
            </div>

            {status === "success" ? (
              <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-950">
                <div className="flex gap-3"><AlertTriangle className="mt-0.5 shrink-0 text-amber-700" size={18} /><p><strong>Report saved in this browser.</strong> This is a no-backend site, so it is not sent to the site owner automatically. Download the report and send it to the owner when a contact channel is added.</p></div>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button type="button" onClick={() => downloadBrowserData(`opporise-report-${savedReport.id}.json`, savedReport)} className="inline-flex items-center gap-2 rounded-lg bg-amber-800 px-3 py-2 font-semibold text-white hover:bg-amber-900"><Download size={15} /> Download report</button>
                  <button type="button" onClick={close} className="rounded-lg border border-amber-300 px-3 py-2 font-semibold hover:bg-amber-100">Done</button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div><label htmlFor="report-reason" className="mb-1.5 block text-sm font-semibold text-slate-700">What is wrong?</label><select id="report-reason" name="reason" required defaultValue="" className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"><option value="" disabled>Select a reason</option>{REASONS.map((reason) => <option key={reason}>{reason}</option>)}</select></div>
                <div><label htmlFor="report-details" className="mb-1.5 block text-sm font-semibold text-slate-700">Details (optional)</label><textarea id="report-details" name="details" rows={3} placeholder="For example, the official page says applications closed on…" className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500" /></div>
                <div><label htmlFor="report-email" className="mb-1.5 block text-sm font-semibold text-slate-700">Your email (optional)</label><input id="report-email" name="reporterEmail" type="email" placeholder="Only if you want to be contacted later" className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500" /></div>
                {status === "error" && <p className="text-sm font-medium text-red-600">The report could not be saved. Please check your browser storage settings and try again.</p>}
                <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3.5 font-semibold text-white hover:bg-red-700"><Flag size={17} /> Save report</button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
