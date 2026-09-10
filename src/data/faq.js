// Original, hand-written FAQ copy for each category landing page. This is
// deliberately specific to each category (not a generic "scholarship" template
// copy-pasted six times) so it's genuinely useful to a reader and gives Google
// real unique on-page text to index alongside the listings grid, plus valid
// FAQPage structured data for rich results.

export const FAQ_DATA = {
  scholarships: [
    {
      q: "What does \"fully funded\" actually mean?",
      a: "A fully funded scholarship covers tuition plus your living costs — usually a monthly stipend, flights, and sometimes health insurance or a research allowance. \"Partially funded\" only covers some of that, most often tuition alone, so you'd need to cover living expenses yourself. We list the funding type on every card so you can filter this before you invest time in an application.",
    },
    {
      q: "Do I need a university admission offer before I apply for a scholarship?",
      a: "It depends on the program. Government and foundation scholarships like Chevening or the Commonwealth Scholarships ask you to apply to eligible universities as part of the same process, not before it. University-specific scholarships, on the other hand, usually require an active or accepted application to that university first. Always check the \"Requirements\" section on the listing — we pull this directly from the official eligibility criteria.",
    },
    {
      q: "How many scholarships can I realistically apply for at once?",
      a: "There's no hard limit, and applying to several similar ones (say, 4–6 fully funded master's scholarships in the same field) is normal and sensible, since acceptance rates are competitive. The real constraint is essay and reference quality — a handful of well-tailored applications beats a dozen rushed ones. Reusing your personal statement's core argument while rewriting the opening for each program's stated priorities is a reasonable middle ground.",
    },
    {
      q: "What if I don't have IELTS/TOEFL results yet?",
      a: "Most scholarship deadlines fall months before the program start date specifically so you have time to sit a language test after applying — many allow you to submit results after the initial deadline or accept a test booking confirmation instead. Some scholarships (Chevening included) also waive the requirement if your prior degree was taught entirely in English. Check the specific program's language policy rather than assuming you're disqualified.",
    },
    {
      q: "How do I tell a real scholarship from a scam listing?",
      a: "A genuine scholarship never asks you to pay an \"application processing fee,\" wire money for a visa, or send bank details before an offer is made. It's awarded by a named university, government, or established foundation with a real domain (not a free email address), and its terms are published on that organization's own website. Every listing here links directly to the official source — use the \"Report a problem\" button on any listing if something looks off.",
    },
    {
      q: "What happens once the deadline shown here has passed?",
      a: "We automatically stop showing an expired listing in the main grid and mark it \"Deadline passed\" if you land on it directly, since applying is no longer possible for that cycle. Most annual scholarships (Chevening, Fulbright, DAAD, Commonwealth) reopen on a similar schedule the following year, so bookmark the organization's official page or check back here — new cycles get added as soon as they're announced.",
    },
  ],

  admissions: [
    {
      q: "What's the difference between \"Admissions\" and \"Scholarships\" here?",
      a: "Admissions listings are open application windows to a degree program itself — the process of getting accepted into a university. Scholarships are funding you can apply for either alongside that admission or through a separate government/foundation process. Many students apply to an admissions listing and a matching scholarship in parallel, since a funded offer usually still requires you to hold or be pursuing an admission place.",
    },
    {
      q: "Do these listings include the application fee?",
      a: "We show it under \"Coverage & Financial Benefits\" when the university publishes one. Application fees are separate from tuition and typically non-refundable regardless of outcome — some universities waive them for applicants from low-income countries or those with demonstrated financial hardship, so it's worth emailing the admissions office directly to ask before paying.",
    },
    {
      q: "Can I apply to universities in multiple countries at the same admissions cycle?",
      a: "Yes — there's no rule against it, and it's standard practice to apply to a spread of universities across 2–3 countries to hedge against funding and visa uncertainty. Just track each university's specific document formatting requirements separately; a transcript notarization or reference letter format that satisfies a UK university won't automatically satisfy a German or Canadian one.",
    },
    {
      q: "What documents should I prepare before I start any admission application?",
      a: "Across almost every program you'll need: academic transcripts (often needing official translation and sometimes notarization), a degree certificate if you've already graduated, a passport-valid ID, a statement of purpose or personal statement, 2–3 reference letters, and standardized test scores (IELTS/TOEFL, and GRE/GMAT where required). Gathering these once, in digital form, before you start any single application saves weeks.",
    },
    {
      q: "Is a program with a rolling deadline safer to apply to than one with a fixed date?",
      a: "Not necessarily safer — rolling admissions just means the university reviews applications as they arrive rather than all at once after one cutoff, so seats and funding can fill up before the official \"final\" date. For rolling programs, applying early in the cycle genuinely improves your odds; for fixed-deadline programs, there's no early-decision advantage, so use the extra time to strengthen your application instead.",
    },
    {
      q: "Does Opporise handle the application on my behalf?",
      a: "No. We're a directory, not an application service — every listing links out to the university's own official application portal, and you submit directly to them. We never collect your personal documents, payment details, or application data ourselves; anyone asking you to submit those through a third party instead of the official portal is a red flag.",
    },
  ],

  internships: [
    {
      q: "Are the internships listed here paid or unpaid?",
      a: "Both exist, and we show it explicitly on each card and in the \"Coverage\" section rather than assuming. Paid internships are common at companies and larger NGOs; research and public-sector internships (UN agencies, some university labs) are more often unpaid or stipend-only. If pay isn't stated in the listing, the official link's own posting is the place to confirm before you apply.",
    },
    {
      q: "Do I need prior work experience to apply for an internship?",
      a: "Generally no — internships exist specifically for students and recent graduates without full-time experience yet. What most postings do ask for is relevant coursework, a personal project, or a demonstrated interest in the field (a portfolio, GitHub repo, or research sample), which matters more to reviewers than a formal job history.",
    },
    {
      q: "Can international students apply to internships based in another country?",
      a: "Many can, but visa sponsorship varies a lot by country and by employer size — large multinational companies are more likely to sponsor a short-term work/training visa than a small local organization. Remote internships sidestep this entirely. Check the listing's requirements for citizenship or visa restrictions before investing time in an application; we surface this whenever the official posting states it.",
    },
    {
      q: "What's a realistic timeline from applying to getting an offer?",
      a: "For competitive internship programs at large organizations, expect 4–8 weeks from application to a final decision, often including one or two interview rounds. Smaller organizations and rolling-basis internships can move much faster — sometimes under two weeks. If a deadline listed here is months away, that's usually the program's fixed intake date, not a sign you should wait to apply.",
    },
    {
      q: "How do I avoid internship scams that ask for upfront payment?",
      a: "A legitimate internship never charges you a \"placement fee,\" \"training deposit,\" or asks for payment to \"confirm your seat.\" These are the most common internship scam patterns, particularly for remote and study-abroad-adjacent programs. If an official-looking offer asks for money before you start, verify it directly with the organization through their main published contact — not the email address on the offer itself.",
    },
    {
      q: "Do remote internships \"count\" the same as in-person ones for academic credit or visas?",
      a: "That depends entirely on your university's or country's own policy, not on the internship provider — some universities only accept in-person or hybrid placements for credit, and remote internships generally don't qualify you for a work-visa category the way an in-person placement might. Confirm with your academic advisor or immigration office before assuming a remote offer meets a specific requirement you have.",
    },
  ],

  jobs: [
    {
      q: "Are these entry-level roles, or do they require prior experience?",
      a: "It's a mix, and we show the target level on each listing where the employer specifies one. Graduate schemes and \"early career\" roles are built for candidates with little to no full-time experience; other postings pulled from our live jobs feed (RemoteOK, Arbeitnow, Adzuna) span all experience levels since they mirror real open market postings, not a curated entry-level-only list.",
    },
    {
      q: "Does Opporise sponsor visas for these jobs?",
      a: "We don't — we're a directory that links to the hiring organization's own posting, and visa sponsorship is entirely down to that employer's policy for the specific role. Some listings state sponsorship availability directly; when they don't, the fastest way to confirm is to ask during the employer's own application or interview process before investing further time.",
    },
    {
      q: "Why do some job listings link to a general careers page instead of one specific role?",
      a: "A handful of postings (mainly from larger organizations) point to a live careers portal rather than a single static vacancy, because the underlying role gets updated or re-posted by the employer faster than a static link could track. We only attach job-posting rich-result markup when we have a specific, dated posting to back it up, precisely so this distinction stays honest for search engines too.",
    },
    {
      q: "How current are the job listings on this site?",
      a: "Curated listings are reviewed and refreshed regularly and automatically drop off once their stated deadline passes. On top of that, the Jobs and Internships pages run a live feed pulling real, currently-open postings directly from RemoteOK, Arbeitnow, and (where configured) Adzuna's public APIs — no scraping, no cached data — so what you see there reflects what's actually open right now.",
    },
    {
      q: "Should I still apply if a listing's deadline says \"Ongoing\"?",
      a: "Yes — \"Ongoing\" means the employer accepts applications continuously rather than closing a specific intake, which is common for rolling recruitment and smaller companies. It's not a sign the role is stale; if anything, applying promptly still matters, since ongoing roles are frequently filled as soon as a strong candidate appears rather than after a fixed review date.",
    },
    {
      q: "What's the best way to avoid job scams while searching?",
      a: "Be wary of any \"employer\" that offers a role without an interview, asks you to buy your own equipment upfront and get reimbursed later, or requests bank details before you're formally hired. Legitimate employers don't ask candidates to pay for background checks, training materials, or \"onboarding kits.\" Cross-check the company's name against its actual official website rather than trusting the contact details in the job post alone.",
    },
  ],

  events: [
    {
      q: "What kind of events are listed here?",
      a: "Academic conferences, student summits, hackathons, case competitions, workshops, and application-based fellowships' info sessions — anything with a real registration deadline that's relevant to students and early-career professionals. We don't list generic webinars or recurring meetups with no clear start date, since those don't fit the deadline-driven format the rest of the site uses.",
    },
    {
      q: "Are these events free to attend?",
      a: "Many are, especially student-focused hackathons, academic conferences with student registration tiers, and organization-run summits — we show the fee (or \"Free\") under funding/coverage on each listing. Some professional conferences do charge a registration fee even for students, sometimes with an early-bird discount, so check the specific listing before assuming.",
    },
    {
      q: "Do you include virtual and hybrid events, or only in-person ones?",
      a: "Both. Location shows as the host city for in-person events, and we note when an event is fully virtual or offers a hybrid option, since that materially affects whether travel funding or a visa is even a consideration for you.",
    },
    {
      q: "Can I submit my own organization's event to be listed?",
      a: "Yes — use the \"Submit an Opportunity\" form linked in the header and footer. We review submissions manually before they go live, mainly to confirm there's a real, verifiable registration deadline and an official source, the same bar every other listing on the site is held to.",
    },
    {
      q: "Do events actually help a scholarship or job application, or are they just networking?",
      a: "Concrete outcomes vary by event type: hackathons and case competitions give you a tangible project or placement to cite, academic conferences are genuinely valued if you're presenting research (less so if you're only attending), and summits/fellowships info sessions are mostly useful for direct access to program officers and alumni. Weigh the time cost against what you can actually put on an application afterward.",
    },
  ],

  fellowships: [
    {
      q: "What's the actual difference between a fellowship and a scholarship?",
      a: "A scholarship funds you to complete a defined degree program at a university. A fellowship typically funds a period of independent research, professional development, or public-service work — sometimes attached to a degree, often not. Fellowships are also more likely to expect a specific proposal or project plan from you rather than just an admission to a program.",
    },
    {
      q: "Do fellowships require a formal research proposal?",
      a: "Research-focused fellowships (like most PhD-track or postdoctoral ones) almost always do — a clear, well-scoped proposal is usually the single most heavily weighted part of the application. Leadership, professional, or public-service fellowships (aimed at working professionals or recent graduates) more often ask for a personal statement and evidence of prior impact instead of a research proposal.",
    },
    {
      q: "Are fellowships only open to PhD holders or academics?",
      a: "No — plenty of fellowships are explicitly built for undergraduates, recent graduates, and early-career professionals outside academia (public policy, journalism, social entrepreneurship, and technology fellowships are common examples). We tag the target level on every listing, so filter by that rather than assuming a fellowship requires an advanced degree by default.",
    },
    {
      q: "Do fellowships pay a stipend, or is it unpaid recognition?",
      a: "Most fellowships worth applying to do pay a stipend or salary-equivalent — that's part of what distinguishes a genuine fellowship from an unpaid \"program\" using the name loosely. We list funding details under \"Coverage & Financial Benefits\" on every listing; treat an unfunded \"fellowship\" asking for your time with no compensation and no stated benefit as worth extra scrutiny.",
    },
    {
      q: "Can I hold a fellowship while still studying or working full-time?",
      a: "It depends entirely on the specific fellowship's terms — some are explicitly part-time or designed to run alongside a job or degree (many leadership and civic fellowships work this way), while research fellowships usually expect your full-time commitment for the funded period. The eligibility and requirements section on each listing will state this directly; when it doesn't, it's worth emailing the program before you assume either way.",
    },
  ],

  "government-jobs": [
    {
      q: "What's the equivalent of Pakistan's FPSC or BPSC in other countries?",
      a: "Almost every country has a national body that runs merit-based recruitment into its civil service, plus separate state/provincial ones in federal countries — the same two-tier structure as FPSC (federal) and BPSC/PPSC/SPSC (provincial) in Pakistan. The USA has the Office of Personnel Management federally and a State Civil Service Commission per state; India has the UPSC federally and a State Public Service Commission per state; Canada has the Public Service Commission of Canada federally and separate provincial systems. We list the national/federal body for each country here, with a note on provincial equivalents where they exist.",
    },
    {
      q: "Can a foreign national apply through these commissions?",
      a: "Rarely, for most permanent civil-service posts — nearly every country reserves core civil service and public-administration roles for its own citizens, sometimes extending eligibility to permanent residents or specific nationality blocs (e.g. EU/EEA citizens for many EU-country roles, or Commonwealth citizens for some UK posts). A handful of technical or specialist positions are opened to expatriates in some countries (notably the Gulf states). Always check the specific vacancy's stated eligibility rather than assuming.",
    },
    {
      q: "Do I need to sit an exam, or can I just apply with a CV?",
      a: "It varies by country's system. Exam-based systems (China's Guokao, India's UPSC Civil Services Exam, Japan's Sogo-shoku exam, South Korea's Gosi, France's concours) require passing a structured written exam and interview before you're eligible for a post. CV/application-based systems (the UK's Civil Service Jobs, the USA's USAJOBS, Canada's GC Jobs, Australia's APSJobs) let you apply directly to an advertised vacancy the way you would for a private-sector role, competing against other applicants on merit.",
    },
    {
      q: "Are these commissions only for graduate-entry or senior roles?",
      a: "No — most run recruitment across every level, from entry-level administrative and clerical posts through to senior policy and leadership roles, usually organized into grades (e.g. South Korea's Grade 9 through Grade 5, or the UK's various Civil Service grades). Filter by the level shown on each listing, or check the specific commission's own portal for the full range of open grades.",
    },
    {
      q: "Is there a fee to register or apply?",
      a: "Applying directly through a portal like USAJOBS, Civil Service Jobs (UK), GC Jobs (Canada) or APSJobs (Australia) is free. Countries with formal written exams (China, India, Japan, South Korea) typically charge a modest registration/exam fee, sometimes waived for specific categories (e.g. reserved categories in India's UPSC exam). No legitimate commission charges a fee to \"guarantee\" a result or to see vacancy listings — treat any request like that as a scam.",
    },
    {
      q: "How often do these commissions post new vacancies?",
      a: "It depends on the country's system. Application-based portals (USAJOBS, Civil Service Jobs, GC Jobs, APSJobs, interamt.de) post new vacancies continuously, year-round. Exam-based systems typically run on a fixed annual cycle — China's Guokao and India's UPSC Civil Services Exam, for instance, each open registration once a year on a published schedule — so missing that year's window usually means waiting for the next cycle.",
    },
  ],

  "pakistan-jobs": [
    {
      q: "What's the difference between BPSC, PPSC, SPSC, FPSC and KPPSC?",
      a: "These are Pakistan's provincial and federal public service commissions, each recruiting for its own government: FPSC (Federal Public Service Commission) hires for federal ministries and departments; BPSC (Balochistan), PPSC (Punjab), SPSC (Sindh) and KPPSC (Khyber Pakhtunkhwa) each recruit for their respective provincial governments. A posting from one doesn't cover jobs in another province or at the federal level — check which commission actually issued the advertisement before applying.",
    },
    {
      q: "Do I need a domicile certificate from a specific province or zone to apply?",
      a: "Yes, for almost every post listed here. Pakistani provincial commissions allocate vacancies by zone/district under each province's recruitment policy, and you generally need a local/domicile certificate matching the zone you're applying under. A married female candidate not already in government service can usually apply on the basis of her husband's domicile — check the specific advertisement's eligibility section, since this detail is set by each commission's own recruitment rules.",
    },
    {
      q: "How is the application fee paid?",
      a: "Provincial commissions like BPSC use online banking channels (1Link, mobile banking apps like JazzCash/Easypaisa, ATMs or over-the-counter at member banks) tied to a generic PSID generated on the commission's own website — there's no fixed universal method across all of Pakistan's commissions. Departmental postings advertised outside a commission (e.g. a federal department's own recruitment notice) sometimes ask for a bank draft or postal order sent by mail instead. Always follow the payment method stated in that specific advertisement.",
    },
    {
      q: "Why do some posts list an age limit as high as 62, when others are much lower?",
      a: "It depends on the recruiting method. Posts filled by direct written test/interview for fresh entrants typically carry a standard age bracket (often 21-28 or similar, before relaxations). Posts explicitly reserved for retired government officers, ex-servicemen or serving departmental staff being absorbed into a new cadre — common in departmental (non-commission) recruitment — often carry a much higher age ceiling like 62, since they're not aimed at first-time job seekers. The advertisement's qualification section always states which category a given post falls under.",
    },
    {
      q: "Is a written test always required, or can some posts be filled by interview only?",
      a: "Most posts require both: usually a written/MCQs screening test followed by an interview, with commissions like BPSC weighting these differently by post (e.g. a written test plus a viva voce covering current affairs, general knowledge and Pakistan studies). A minority of specialist or senior posts — particularly ones reserved for already-experienced retired or in-service candidates — are sometimes shortlisted and filled by interview alone. Check the specific post's \"mode of test\" detail rather than assuming.",
    },
    {
      q: "What happens if I miss the closing date shown here?",
      a: "The listing stays visible but is clearly marked \"Deadline passed\" once its closing date passes, the same as every other category on this site — Pakistani commissions do not accept late applications after the advertised closing date under any circumstances, with no extra time allowed for postal delays either. If you miss one cycle, similar posts are typically re-advertised in a future consolidated advertisement, so it's worth checking back rather than assuming the door is permanently closed.",
    },
  ],
};

export function getCategoryFaq(category) {
  return FAQ_DATA[category] || [];
}

// Builds valid schema.org FAQPage structured data from a category's FAQ
// items — used as the `jsonLd` prop on that page's <SEO>.
export function buildFaqJsonLd(items = []) {
  if (items.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}
