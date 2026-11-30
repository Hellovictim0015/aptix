import LegalPageLayout from "@/components/LegalPageLayout";
import { Section, Bullets, A, ContactDetails } from "@/components/LegalSection";
import { COMPANY, PLAY_STORE_URL, POLICY_UPDATED } from "@/lib/company";

export const metadata = {
  alternates: { canonical: "/about-us" },
  title: "About Us",
  description:
    "AptiX is an exam-preparation app by TechByteX with concept notes, formulas, worked examples and practice tests in English and Hindi.",
};

export default function AboutUsPage() {
  return (
    <LegalPageLayout
      title="About Us"
      updatedAt={POLICY_UPDATED}
      currentPath="/about-us"
      intro={`${COMPANY.app} is an exam-preparation app operated by ${COMPANY.operator} and developed by ${COMPANY.developer}. We help students preparing for government and competitive exams learn one topic at a time and practise with confidence.`}
    >
      <Section title="What we do">
        <p>
          {COMPANY.app} turns exam syllabi into small, focused topics. For every topic you get a plain-language
          explanation, formulas, worked examples, tips and common mistakes, followed by a practice test with instant
          scoring and explanations.
        </p>
      </Section>

      <Section title="What you get">
        <Bullets
          items={[
            "Courses in the subjects government exams test most, such as Quantitative Aptitude, Reasoning, English and General Awareness.",
            "Concept notes, formulas, worked examples and tips for every topic.",
            "Topic-wise practice MCQs with instant results and explanations.",
            "Notes and questions in both English and Hindi (हिंदी).",
            "Progress tracking: completed topics, test history, scores and time taken.",
            "Single courses and combo bundles, paid once with no subscription.",
          ]}
        />
      </Section>

      <Section title="How it works">
        <Bullets
          items={[
            "Sign in with your mobile number. We send a one-time code on WhatsApp, so there is no password to remember.",
            "Open a subject to see its topics, then buy the course you need. Payments are processed securely by Razorpay and support UPI, cards, net banking and wallets.",
            "Courses are digital and unlock inside the app right after payment. Nothing is shipped.",
          ]}
        />
      </Section>

      <Section title="Our commitment">
        <Bullets
          items={[
            "No ads in the app.",
            "We never see or store your card, UPI or net-banking details. Razorpay handles them.",
            "Clear policies. See our Privacy Policy, Terms & Conditions and Refund & Cancellation Policy.",
            "We do not guarantee any exam result. We aim to give you good material and plenty of practice.",
          ]}
        />
      </Section>

      <Section title="Get the app">
        <p>
          Download {COMPANY.app} from{" "}
          <A href={PLAY_STORE_URL}>Google Play</A>.
        </p>
      </Section>

      <Section title="Business details">
        <Bullets
          items={[
            `Operated by: ${COMPANY.operator}`,
            <>
              Developed by: <A href={COMPANY.developerUrl}>{COMPANY.developer}</A>
            </>,
            `Product: ${COMPANY.app} — exam-preparation courses and practice tests (mobile app and website)`,
            ...(COMPANY.address ? [`Registered address: ${COMPANY.address}`] : []),
          ]}
        />
      </Section>

      <Section title="Contact us">
        <ContactDetails subject="About AptiX" />
      </Section>
    </LegalPageLayout>
  );
}
