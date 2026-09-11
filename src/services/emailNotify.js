// Instant email alerts for submissions/reports/newsletter signups, via
// Web3Forms — genuinely free (no monthly cap), no backend server needed,
// and no account "dashboard" you have to remember to check: every event
// lands directly in your inbox within seconds.
//
// SETUP (2 minutes, free, no card):
// 1. Go to https://web3forms.com/ and enter the email address you want
//    these alerts sent to. It emails you an Access Key instantly — no
//    account/password needed.
// 2. Put that key in Vercel: Project Settings -> Environment Variables ->
//    VITE_WEB3FORMS_ACCESS_KEY = <your key> (and in a local .env.local for
//    testing). Vite bakes env vars in at build time, so redeploy after
//    adding it.
// 3. Done — until this is set, every call below is a silent no-op (the
//    submission/report/signup itself still saves to JSONBin as normal,
//    this only skips the extra email).
const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || "";
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

export async function sendEmailAlert({ subject, fields }) {
  if (!WEB3FORMS_ACCESS_KEY) return; // not configured yet — fail silently, never block the caller

  // Web3Forms renders every top-level field it receives as its own labeled
  // row in the actual email ("any other names in your forms... forwarded to
  // your email as-is" per their docs) — sending everything squeezed into one
  // "message" string instead just shows as a single truncated line in their
  // dashboard/email, which is the "less info than what the visitor sent"
  // problem this fixes. So each field goes through as its own named key.
  const payload = {
    access_key: WEB3FORMS_ACCESS_KEY,
    subject: `[Opporise] ${subject}`,
    from_name: "Opporise site",
  };

  for (const [key, value] of Object.entries(fields)) {
    if (value !== undefined && value !== null && value !== "") {
      payload[key] = value;
    }
  }

  try {
    await fetch(WEB3FORMS_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    // Best-effort notification — never let an email failure break the
    // actual submission/report flow the visitor is waiting on.
  }
}
