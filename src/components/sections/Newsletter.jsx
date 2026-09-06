import { Mail, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { addNewsletterSignup } from "../../services/submissionsService";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error

  async function handleSubmit(event) {
    event.preventDefault();
    if (!email.trim()) return;
    setStatus("submitting");
    try {
      await addNewsletterSignup(email.trim());
      setStatus("success");
      setEmail("");
    } catch {
      // Bin not configured yet, or the request failed — don't lie and say
      // "Subscribed" when nothing was actually saved.
      setStatus("error");
    }
  }

  return (
    <section className="bg-blue-600 py-24">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-white ring-1 ring-white/25">
          <Mail size={30} />
        </div>
        <h2 className="mt-6 font-poppins text-4xl font-bold text-white">Never miss an opportunity</h2>
        <p className="mt-4 text-blue-100">Get a thoughtful weekly roundup of new scholarships, internships, admissions and jobs.</p>

        {status === "success" ? (
          <div className="mx-auto mt-10 flex max-w-xl items-center justify-center gap-2 rounded-xl bg-white/15 px-6 py-4 text-white ring-1 ring-white/25">
            <CheckCircle2 size={20} />
            <p className="font-medium">You're on the list — thanks for subscribing.</p>
          </div>
        ) : (
          <form className="mx-auto mt-10 flex max-w-xl flex-col gap-4 md:flex-row" onSubmit={handleSubmit}>
            <label className="sr-only" htmlFor="newsletter-email">Email address</label>
            <input
              id="newsletter-email"
              type="email"
              placeholder="Enter your email"
              className="flex-1 rounded-xl px-5 py-4 text-slate-900 outline-none ring-offset-2 focus:ring-2 focus:ring-white"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
            <button
              type="submit"
              disabled={status === "submitting"}
              className="rounded-xl bg-slate-900 px-8 py-4 font-semibold text-white transition hover:bg-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:opacity-70"
            >
              {status === "submitting" ? "Subscribing..." : "Subscribe"}
            </button>
          </form>
        )}

        {status === "error" && (
          <p className="mt-4 text-sm font-medium text-blue-100">
            Something went wrong on our end — please try again in a moment.
          </p>
        )}
      </div>
    </section>
  );
}
