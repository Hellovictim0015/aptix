import Image from "next/image";
import Link from "next/link";
import { Plus_Jakarta_Sans, Noto_Sans_Devanagari } from "next/font/google";
import { query } from "@/lib/db";
import { loadCombos } from "@/lib/combos";
import { COMPANY, PLAY_STORE_URL, POLICY_PAGES, SITE_URL } from "@/lib/company";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["500", "600", "700", "800"], display: "swap" });
const devanagari = Noto_Sans_Devanagari({ subsets: ["devanagari"], weight: ["500", "700"], display: "swap" });

export const dynamic = "force-dynamic";

export const metadata = {
  title: { absolute: "AptiX — Government Exam Preparation App for SSC, Banking & Railways" },
  description:
    "Prepare for SSC CGL, CHSL, Banking, Railways and Police exams with AptiX. Concept notes, formulas, worked examples and topic-wise practice MCQs for Quantitative Aptitude, Reasoning, English and General Awareness in English and Hindi.",
  alternates: { canonical: "/" },
  openGraph: {
    url: "/",
    title: "AptiX — Crack your government exam, one topic at a time",
    description:
      "Concept notes, formulas, worked examples and practice tests for SSC, Banking and Railways exams, in English and Hindi.",
  },
};

const NAV = [
  { href: "#subjects", label: "Subjects" },
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

const FALLBACK_SUBJECTS = [
  { id: "q", title: "Quantitative Aptitude" },
  { id: "r", title: "Reasoning" },
  { id: "e", title: "English (Verbal Ability)" },
  { id: "g", title: "General Awareness" },
];

// Colour, faded glyph and sample topics for a subject, picked by title keyword
// (same rules the mobile app uses).
const SUBJECT_STYLES = [
  { keys: ["quant", "math", "arithmetic", "numer"], color: "#1D5FD1", glyph: "%", chips: ["Percentage", "Profit & Loss", "Average", "Time & Work"] },
  { keys: ["reasoning", "logical", "puzzle"], color: "#5B4BD5", glyph: "?", chips: ["Syllogism", "Series", "Coding-Decoding"] },
  { keys: ["english", "verbal", "grammar", "vocab"], color: "#0F766E", glyph: "Aa", chips: ["Grammar", "Vocabulary", "Comprehension"] },
  { keys: ["general awareness", "gk", "current affairs", "general knowledge"], color: "#CC470B", glyph: "GK", chips: ["Indian Polity", "History", "Geography"] },
];

function subjectStyle(title) {
  const lower = String(title).toLowerCase();
  return (
    SUBJECT_STYLES.find((s) => s.keys.some((k) => lower.includes(k))) || {
      color: "#16213A",
      glyph: "★",
      chips: [],
    }
  );
}

const FEATURES_LEARN = ["Learn", "Formulas", "Examples", "Tips"];

const STEPS = [
  { title: "Sign in with your number", text: "Enter your mobile number and get a one-time code on WhatsApp. No password to remember." },
  { title: "Pick a subject, unlock it", text: "Open a subject to see its topics and price. Pay once with UPI, card, net banking or wallet." },
  { title: "Learn, practise, test", text: "Read the topic, work through the examples, then take a practice set and check your result." },
];

const FAQS = [
  {
    q: "How do I sign in?",
    a: "Enter your 10-digit mobile number in the app. We send a one-time code on WhatsApp, and you are signed in once you enter it. There is no password.",
  },
  {
    q: "How do I pay?",
    a: "Payments run through Razorpay and support UPI, debit and credit cards, net banking and wallets. Your card and UPI details are handled by Razorpay, not by AptiX.",
  },
  {
    q: "Is the content available in Hindi?",
    a: "Yes. Open any topic and switch between English and हिंदी. The language switch covers notes, formulas, examples, questions and explanations.",
  },
  {
    q: "Can I use a course on another phone?",
    a: "Paid courses may be tied to the device they were bought on, to protect the content. If you change phones, contact us and we will help you move your access.",
  },
  {
    q: "How do I delete my account?",
    a: "In the app, open Profile and choose Delete account, or follow the steps on our Delete Account page. Your account and data are removed within 7 days, and you can cancel the request before then.",
  },
  {
    q: "Which exams can I prepare for with AptiX?",
    a: "AptiX covers Quantitative Aptitude, Reasoning, English (Verbal Ability) and General Awareness, the subjects that appear in most SSC (CGL, CHSL, MTS), Banking (IBPS and SBI PO and Clerk), Railways (RRB NTPC, Group D) and State Police recruitment exams.",
  },
  {
    q: "Is AptiX available in Hindi?",
    a: "Yes. Every topic has notes, formulas, examples and MCQs in both English and हिंदी, so you can prepare in the language you are most comfortable with.",
  },
];

// Structured data so search engines can show rich results for the site, the
// app and the FAQ.
function buildJsonLd() {
  const org = {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "AptiX",
    url: SITE_URL,
    logo: `${SITE_URL}/icon.png`,
    founder: { "@type": "Person", name: COMPANY.operator },
    parentOrganization: { "@type": "Organization", name: COMPANY.developer, url: COMPANY.developerUrl },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: COMPANY.phone,
      email: COMPANY.email,
      contactType: "customer support",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    },
  };
  return {
    "@context": "https://schema.org",
    "@graph": [
      org,
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "AptiX",
        inLanguage: ["en-IN", "hi-IN"],
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "MobileApplication",
        name: "AptiX",
        url: SITE_URL,
        installUrl: PLAY_STORE_URL,
        operatingSystem: "ANDROID",
        applicationCategory: "EducationApplication",
        description:
          "Government exam preparation app with concept notes, formulas, worked examples and topic-wise practice tests in English and Hindi.",
        inLanguage: ["en", "hi"],
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

async function getCatalog() {
  try {
    const [courses, combos] = await Promise.all([
      query(
        `SELECT id, title, price,
           (SELECT COUNT(*) FROM topics t WHERE t.course_id = c.id AND t.content_status = 'ready') AS topic_count
         FROM courses c WHERE c.status = 'published' ORDER BY c.created_at ASC LIMIT 8`
      ),
      loadCombos({ publicOnly: true }),
    ]);
    return { courses, combos };
  } catch (err) {
    console.error("Home page catalog load failed:", err.message);
    return { courses: [], combos: [] };
  }
}

function formatPrice(value) {
  const n = Number(value);
  if (!n) return "Free";
  return `₹${n.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
}

function Logo({ size = 44, textClass = "text-ink" }) {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <Image
        src="/aptix-logo.png"
        alt="AptiX logo"
        width={size}
        height={size}
        className="rounded-[28%] bg-black object-contain"
        style={{ width: size, height: size }}
      />
      <span className={`text-[22px] font-extrabold tracking-tight ${textClass}`}>AptiX</span>
    </Link>
  );
}

function PlayIcon({ className = "" }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M6 3.5 20 12 6 20.5z" />
    </svg>
  );
}

function Tick({ className = "" }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`mt-0.5 shrink-0 ${className}`}>
      <path d="M5 12l5 5 9-10" />
    </svg>
  );
}

function DownloadButton({ className = "" }) {
  const body = (
    <>
      <PlayIcon />
      Get it on Google Play
    </>
  );
  const base = `inline-flex h-[58px] items-center justify-center gap-3 rounded-[18px] px-7 text-base font-extrabold ${className}`;
  return PLAY_STORE_URL ? (
    <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className={base}>
      {body}
    </a>
  ) : (
    <span className={`${base} cursor-default`}>{body}</span>
  );
}

function Eyebrow({ children, dark = false }) {
  return <p className={`text-sm font-extrabold uppercase tracking-[0.1em] ${dark ? "text-[#FFB48F]" : "text-brand"}`}>{children}</p>;
}

function SectionTitle({ children }) {
  return (
    <h2 className="mt-2.5 text-[clamp(30px,4vw,46px)] font-extrabold leading-[1.12] tracking-[-0.03em]">{children}</h2>
  );
}

function PhoneMockup() {
  const rows = [
    ["#1D5FD1", "Quantitative Aptitude"],
    ["#5B4BD5", "Reasoning"],
    ["#0F766E", "English (Verbal Ability)"],
    ["#CC470B", "General Awareness"],
  ];
  return (
    <div className="mx-auto h-[600px] w-[300px] rounded-[46px] bg-[#0B1224] p-2.5 shadow-[0_40px_80px_rgba(0,0,0,0.4)]">
      <div className="relative h-full w-full overflow-hidden rounded-[36px] bg-cream px-4 pt-5 text-ink">
        <div className="flex items-center gap-2">
          <Image src="/aptix-logo.png" alt="" width={30} height={30} className="rounded-[9px] bg-black object-contain" style={{ width: 30, height: 30 }} />
          <span className="flex-1 text-sm font-extrabold">AptiX</span>
          <span className="rounded-full bg-brand-tint px-2.5 py-1 text-[10.5px] font-extrabold text-brand">Combos</span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink text-xs font-extrabold text-white">C</span>
        </div>
        <div className="relative mt-3 h-[104px] overflow-hidden rounded-[20px] bg-ink">
          <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-brand" />
          <div className="absolute bottom-0 left-4 h-[34px] w-[30px] rounded-t-lg bg-[#34426A]" />
          <div className="absolute bottom-0 left-[52px] h-14 w-[30px] rounded-t-lg bg-[#4A5A84]" />
          <div className="absolute bottom-0 left-[88px] h-[78px] w-[30px] rounded-t-lg bg-[#7482A8]" />
          <div className="absolute bottom-0 left-[124px] h-24 w-[30px] rounded-t-lg bg-white" />
        </div>
        <p className="mt-3.5 text-sm font-extrabold">Start preparing</p>
        <div className="mt-2 flex flex-col gap-2">
          {rows.map(([bg, name]) => (
            <div key={name} className="flex h-[54px] items-center gap-2.5 rounded-2xl px-3 text-white" style={{ background: bg }}>
              <span className="h-[30px] w-[30px] rounded-[10px] bg-white/20" />
              <span className="flex-1 text-xs font-extrabold">{name}</span>
              <span className="h-6 w-6 rounded-full bg-white" />
            </div>
          ))}
        </div>
        <div className="absolute inset-x-3 bottom-3 flex h-[46px] items-center justify-around rounded-[18px] bg-white shadow-[0_6px_18px_rgba(22,33,58,0.12)]">
          <span className="rounded-xl bg-brand-tint px-3.5 py-1.5 text-[11px] font-extrabold text-brand">Home</span>
          <span className="h-4 w-4 rounded-[5px] bg-[#D8CFC0]" />
          <span className="h-4 w-4 rounded-[5px] bg-[#D8CFC0]" />
          <span className="h-4 w-4 rounded-full bg-[#D8CFC0]" />
        </div>
      </div>
    </div>
  );
}

export default async function Home() {
  const { courses, combos } = await getCatalog();
  const subjects = courses.length > 0 ? courses : FALLBACK_SUBJECTS;
  const paidPrices = courses.map((c) => Number(c.price)).filter((p) => p > 0);
  const fromPrice = paidPrices.length > 0 ? Math.min(...paidPrices) : 0;
  const bestSaving = combos.reduce((best, cb) => {
    if (cb.original_price > cb.combo_price) {
      return Math.max(best, Math.round(((cb.original_price - cb.combo_price) / cb.original_price) * 100));
    }
    return best;
  }, 0);

  return (
    <div id="top" className={`${jakarta.className} min-h-screen bg-cream text-ink`}>
      <script
        type="application/ld+json"
        // Escape "<" so the JSON can never close the script tag early.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd()).replace(/</g, "\\u003c") }}
      />
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-sand/70 bg-cream/90 backdrop-blur">
        <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-4 px-6 py-3.5">
          <Logo />
          <nav aria-label="Sections" className="hidden gap-8 text-[15px] font-bold text-body md:flex">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="hover:text-brand">
                {n.label}
              </a>
            ))}
          </nav>
          <a
            href={PLAY_STORE_URL || "#download"}
            {...(PLAY_STORE_URL ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="flex h-[46px] items-center rounded-[14px] bg-ink px-5 text-[15px] font-extrabold text-white hover:bg-ink-soft"
          >
            Get the app
          </a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-ink text-white">
          <div className="absolute -right-36 -top-40 h-[560px] w-[560px] rounded-full bg-brand" aria-hidden />
          <div className="absolute -bottom-36 -left-28 h-[360px] w-[360px] rounded-full border-2 border-[#34426A]" aria-hidden />
          <div className="relative mx-auto flex max-w-[1180px] flex-wrap items-center gap-12 px-6 pb-20 pt-16 sm:pt-[72px]">
            <div className="min-w-0 flex-[1_1_480px]">
              <span className={`${devanagari.className} inline-block rounded-full bg-ink-soft px-4 py-2 text-sm font-bold text-[#FFD6BF]`}>
                सरकारी नौकरी की तैयारी
              </span>
              <h1 className="mt-5 text-[clamp(38px,5.4vw,66px)] font-extrabold leading-[1.06] tracking-[-0.03em]">
                Crack your government exam, one topic at a time.
              </h1>
              <p className="mt-5 max-w-[520px] text-lg leading-relaxed text-[#C4CBDD]">
                Concept notes, formulas, worked examples and practice tests in English and{" "}
                <span className={`${devanagari.className} font-bold text-white`}>हिंदी</span>, built around how SSC, Banking and
                Railways papers are asked.
              </p>
              <div className="mt-8 flex flex-wrap gap-3.5">
                <DownloadButton className="bg-accent text-ink" />
                <a
                  href="#how-it-works"
                  className="inline-flex h-[58px] items-center rounded-[18px] border-2 border-[#4A5A84] px-7 text-base font-extrabold text-white hover:border-white/70"
                >
                  See how it works
                </a>
              </div>
              <p className="mt-5 text-sm text-[#AEB7CD]">
                English and <span className={devanagari.className}>हिंदी</span> · One-time payment per course · No ads
              </p>
            </div>
            <div className="flex flex-[1_1_340px] justify-center">
              <PhoneMockup />
            </div>
          </div>
        </section>

        {/* Built for */}
        <section className="border-b border-sand bg-white">
          <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-center gap-x-7 gap-y-3.5 px-6 py-7">
            <span className="text-sm font-bold text-muted">Built for aspirants of</span>
            {["SSC", "Banking", "Railways", "Police", "Defence"].map((x, i) => (
              <span key={x} className="flex items-center gap-7">
                {i > 0 && <span className="text-xl font-extrabold text-[#D8CFC0]">·</span>}
                <span className="text-xl font-extrabold">{x}</span>
              </span>
            ))}
          </div>
        </section>

        {/* Subjects */}
        <section id="subjects" className="scroll-mt-20">
          <div className="mx-auto max-w-[1180px] px-6 py-[88px]">
            <div className="max-w-[640px]">
              <Eyebrow>Subjects</Eyebrow>
              <SectionTitle>Every subject, every topic explained.</SectionTitle>
              <p className="mt-3.5 text-[17px] leading-relaxed text-body">
                Start with the subjects government exams test most. Each one is split into topics you can finish one at a
                time.
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                Useful for SSC CGL, SSC CHSL, SSC MTS, IBPS and SBI PO and Clerk, RRB NTPC, RRB Group D and State Police
                recruitment exams.
              </p>
            </div>
            <div className="mt-11 flex flex-wrap gap-[18px]">
              {subjects.map((c) => {
                const st = subjectStyle(c.title);
                return (
                  <div
                    key={c.id}
                    className="relative min-h-[260px] flex-[1_1_260px] overflow-hidden rounded-[30px] p-7 text-white"
                    style={{ background: st.color }}
                  >
                    <span className="absolute -top-8 right-1 text-[150px] font-extrabold leading-none opacity-[0.14]" aria-hidden>
                      {st.glyph}
                    </span>
                    <h3 className="relative text-2xl font-extrabold tracking-tight">{c.title}</h3>
                    {c.topic_count !== undefined && (
                      <p className="relative mt-1 text-sm font-semibold opacity-90">{Number(c.topic_count)} topics</p>
                    )}
                    <div className="relative mt-4 flex flex-wrap gap-2">
                      {st.chips.map((t) => (
                        <span key={t} className="rounded-full bg-white/20 px-3 py-1.5 text-[13px] font-bold">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="scroll-mt-20 bg-white">
          <div className="mx-auto max-w-[1180px] px-6 py-[88px]">
            <div className="max-w-[680px]">
              <Eyebrow>Features</Eyebrow>
              <SectionTitle>Everything for one topic, in one place.</SectionTitle>
            </div>
            <div className="mt-11 flex flex-wrap gap-[18px]">
              {/* Learn */}
              <div className="box-border flex-[1_1_360px] rounded-[30px] bg-cream p-[30px]">
                <h3 className="text-[22px] font-extrabold tracking-tight">Concepts in simple words</h3>
                <p className="mt-2 text-[15.5px] leading-relaxed text-body">
                  Every topic opens with a plain definition, a real-life example, key points and a visual, before any formula
                  appears.
                </p>
                <div className="mt-6 rounded-[22px] border border-sand bg-white p-[18px]">
                  <div className="flex border-b-2 border-sand">
                    {FEATURES_LEARN.map((t, i) => (
                      <span
                        key={t}
                        className={`-mb-0.5 flex-1 py-2.5 text-center text-[13px] ${
                          i === 0 ? "border-b-[3px] border-brand font-extrabold text-brand" : "font-bold text-body"
                        }`}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <p className="mt-3.5 text-[15px] font-extrabold">What is it?</p>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-body">
                    Percentage is a way of saying &quot;out of 100&quot;. So 25% means 25 out of every 100.
                  </p>
                  <p className="mt-3 rounded-[14px] bg-brand-tint p-3 text-[13px] leading-normal">
                    <span className="font-extrabold text-brand-dark">Real-life example. </span>A ₹800 shirt at 25% off saves you ₹200.
                  </p>
                </div>
              </div>

              {/* Practice */}
              <div className="box-border flex-[1_1_360px] rounded-[30px] bg-cream p-[30px]">
                <h3 className="text-[22px] font-extrabold tracking-tight">Practice with instant explanations</h3>
                <p className="mt-2 text-[15.5px] leading-relaxed text-body">
                  Answer a question and see right away whether it was correct, with the working shown step by step.
                </p>
                <div className="mt-6 rounded-[22px] border border-sand bg-white p-[18px]">
                  <p className="text-[14.5px] font-extrabold leading-snug">
                    A number is increased by 20%. If the original number was 240, what is the new value?
                  </p>
                  <div className="mt-3 flex flex-col gap-2">
                    <p className="rounded-[14px] border-2 border-[#15803D] bg-[#DCF5E4] px-3 py-2.5 text-sm font-extrabold text-[#14532D]">B &nbsp; 288</p>
                    <p className="rounded-[14px] border-2 border-[#B42318] bg-[#FDE4E1] px-3 py-2.5 text-sm font-extrabold text-[#7A1A12]">C &nbsp; 280</p>
                  </div>
                  <p className="mt-2.5 text-[13px] leading-normal text-body">20% of 240 = 48. New value = 240 + 48 = 288.</p>
                </div>
              </div>

              {/* Language */}
              <div className="box-border flex-[1_1_260px] rounded-[30px] bg-ink p-[30px] text-white">
                <h3 className="text-[22px] font-extrabold tracking-tight">
                  English and <span className={devanagari.className}>हिंदी</span>
                </h3>
                <p className="mt-2 text-[15.5px] leading-relaxed text-[#C4CBDD]">
                  Switch language on any topic. Notes, formulas, questions and explanations are available in both.
                </p>
                <div className="mt-6 inline-flex gap-0.5 rounded-2xl bg-white p-1">
                  <span className="flex h-[42px] items-center rounded-xl bg-brand px-5 text-sm font-extrabold text-white">English</span>
                  <span className={`${devanagari.className} flex h-[42px] items-center rounded-xl px-5 text-[15px] font-bold text-body`}>हिंदी</span>
                </div>
              </div>

              {/* Track */}
              <div className="box-border flex-[1_1_260px] rounded-[30px] bg-cream p-[30px]">
                <h3 className="text-[22px] font-extrabold tracking-tight">Track every test</h3>
                <p className="mt-2 text-[15.5px] leading-relaxed text-body">
                  See your score, accuracy and time after each practice set, and a history of every attempt.
                </p>
                <div className="mt-6 flex items-center gap-[18px]">
                  <svg width="96" height="96" viewBox="0 0 96 96" role="img" aria-label="72 percent score">
                    <circle cx="48" cy="48" r="38" fill="none" stroke="#EAE3D8" strokeWidth="12" />
                    <circle cx="48" cy="48" r="38" fill="none" stroke="#CC470B" strokeWidth="12" strokeLinecap="round" strokeDasharray="172 238.8" transform="rotate(-90 48 48)" />
                    <text x="48" y="54" textAnchor="middle" fontSize="20" fontWeight="800" fill="#16213A">72%</text>
                  </svg>
                  <div>
                    <p className="text-[22px] font-extrabold">18 / 25</p>
                    <p className="text-[13px] text-muted">correct in a practice set</p>
                  </div>
                </div>
              </div>

              {/* Combo */}
              <div className="box-border flex-[1_1_260px] rounded-[30px] bg-brand-tint p-[30px]">
                <h3 className="text-[22px] font-extrabold tracking-tight">Bundle and save</h3>
                <p className="mt-2 text-[15.5px] leading-relaxed text-body">
                  Buy courses together as a combo. One payment unlocks every course in the bundle at a lower price.
                </p>
                <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-extrabold text-brand">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="4" y="9" width="16" height="11" rx="1" />
                    <path d="M12 9v11M3 9h18M12 9c-3 0-5-1-5-3s3-2 5 3c2-5 5-5 5-3s-2 3-5 3" />
                  </svg>
                  Combo offers
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="scroll-mt-20 bg-ink text-white">
          <div className="mx-auto max-w-[1180px] px-6 py-[88px]">
            <div className="max-w-[640px]">
              <Eyebrow dark>How it works</Eyebrow>
              <SectionTitle>From first login to first test in minutes.</SectionTitle>
            </div>
            <ol className="mt-11 flex flex-wrap gap-[18px]">
              {STEPS.map((s, i) => (
                <li key={s.title} className="box-border flex-[1_1_260px] rounded-[28px] bg-ink-soft p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-xl font-extrabold text-ink">{i + 1}</span>
                  <h3 className="mt-[18px] text-[21px] font-extrabold">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#C4CBDD]">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="scroll-mt-20">
          <div className="mx-auto max-w-[1180px] px-6 py-[88px]">
            <div className="max-w-[640px]">
              <Eyebrow>Pricing</Eyebrow>
              <SectionTitle>Pay once per course. Bundle to save.</SectionTitle>
              <p className="mt-3.5 text-[17px] leading-relaxed text-body">
                No subscription. Choose only the subjects you need, or take a combo for a lower total.
              </p>
            </div>
            <div className="mt-11 flex flex-wrap gap-[18px]">
              <div className="box-border flex-[1_1_320px] rounded-[30px] border border-sand bg-white p-8">
                <p className="text-sm font-extrabold uppercase text-muted">Single course</p>
                <p className="mt-2.5 text-[40px] font-extrabold tracking-tight">{fromPrice > 0 ? `From ${formatPrice(fromPrice)}` : "One-time price"}</p>
                <p className="text-sm text-muted">one-time, per course</p>
                <ul className="mt-6 flex flex-col gap-3 text-[15.5px]">
                  {["All topics of the subject", "Notes, formulas and worked examples", "Practice MCQs with explanations", "English and हिंदी"].map((x) => (
                    <li key={x} className="flex gap-2.5">
                      <Tick className="text-[#15803D]" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="box-border flex-[1_1_320px] rounded-[30px] bg-brand p-8 text-white">
                <p className="text-sm font-extrabold uppercase text-[#FFE4D6]">Combo bundle</p>
                <p className="mt-2.5 text-[40px] font-extrabold tracking-tight">{bestSaving > 0 ? `Save up to ${bestSaving}%` : "Save with combos"}</p>
                <p className="text-sm text-[#FFE4D6]">when you buy courses together</p>
                <ul className="mt-6 flex flex-col gap-3 text-[15.5px]">
                  {["Several courses, one payment", "Lower total than buying one by one", "Every course in the bundle unlocks together", "Paid securely through Razorpay"].map((x) => (
                    <li key={x} className="flex gap-2.5">
                      <Tick />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {combos.length > 0 && (
              <div className="mt-[18px] grid gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
                {combos.map((cb) => (
                  <div key={cb.id} className="rounded-[26px] border border-sand bg-white p-6">
                    <p className="text-sm font-extrabold text-brand">{cb.label || `${cb.course_count}-course combo`}</p>
                    <p className="mt-1.5">
                      <span className="text-[30px] font-extrabold">{formatPrice(cb.combo_price)}</span>
                      {cb.original_price > cb.combo_price && (
                        <span className="ml-2 text-sm text-muted line-through">{formatPrice(cb.original_price)}</span>
                      )}
                    </p>
                    <p className="mt-2 text-[13px] leading-normal text-body">{cb.courses.map((x) => x.title).join(" · ")}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-20 bg-white">
          <div className="mx-auto max-w-[860px] px-6 py-[88px]">
            <Eyebrow>FAQ</Eyebrow>
            <SectionTitle>Questions, answered.</SectionTitle>
            <div className="mt-9 flex flex-col gap-3">
              {FAQS.map((f) => (
                <details key={f.q} className="group rounded-[22px] bg-cream px-6 py-5">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-extrabold [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span className="text-[26px] leading-none text-brand transition-transform group-open:rotate-45" aria-hidden>
                      +
                    </span>
                  </summary>
                  <p className="mt-2.5 text-[15.5px] leading-[1.65] text-body">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Download CTA */}
        <section id="download" className="relative scroll-mt-20 overflow-hidden bg-brand text-white">
          <div className="absolute -right-28 -top-28 h-[420px] w-[420px] rounded-full border-2 border-white/30" aria-hidden />
          <div className="relative mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-7 px-6 py-20">
            <div className="flex-[1_1_440px]">
              <h2 className="text-[clamp(30px,4.4vw,52px)] font-extrabold leading-[1.1] tracking-[-0.03em]">Start your preparation today.</h2>
              <p className="mt-3.5 text-[17px] leading-relaxed text-[#FFE4D6]">Download AptiX and open your first topic in minutes.</p>
            </div>
            <DownloadButton className="bg-ink text-white" />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#0F1730] text-[#C4CBDD]">
        <div className="mx-auto max-w-[1180px] px-6 pb-10 pt-12">
          <div className="flex flex-wrap justify-between gap-8">
            <div className="max-w-[380px] flex-[1_1_280px]">
              <Logo size={40} textClass="text-white" />
              <p className="mt-3.5 text-[14.5px] leading-relaxed">
                Courses, notes and practice tests for government exam preparation.
              </p>
              <a href={`mailto:${COMPANY.email}`} className="mt-5 inline-block break-all text-sm font-semibold text-white hover:text-accent">
                {COMPANY.email}
              </a>
            </div>
            <ul className="flex max-w-[520px] flex-wrap content-start gap-x-9 gap-y-3 text-[14.5px] font-semibold">
              {POLICY_PAGES.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="inline-block min-h-8 hover:text-white">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-ink-soft pt-5 text-[13px] text-[#9AA4BC]">
            <p>
              © {new Date().getFullYear()} AptiX. Operated by{" "}
              <span className="font-semibold text-[#C4CBDD]">{COMPANY.operator}</span>
              {" · "}Developed by{" "}
              <a
                href={COMPANY.developerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#C4CBDD] underline-offset-2 hover:text-white hover:underline"
              >
                {COMPANY.developer}
              </a>
              . All rights reserved.
            </p>
            <a href="#top" className="font-semibold hover:text-white">
              Back to top
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
