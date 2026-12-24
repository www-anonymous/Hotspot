import type { Metadata } from "next";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "How It Works" };

export default function HowItWorksPage() {
  const steps = [
    ["01", "Profile", "Candidates or employers create an account and establish the required role-based profile."],
    ["02", "Evidence", "Candidates submit employment or last-working-day evidence subject to the verification policy."],
    ["03", "Review", "Authorized verifiers assess the submission and record a decision, reason and audit trail."],
    ["04", "Discovery", "Verified candidates can be discovered according to consent and employer permissions."],
    ["05", "Contact", "Employers initiate outreach only through approved, permission-based workflows."],
  ];
  return (
    <>
      <PageHero eyebrow="How it works" title="A clear process, from evidence to connection." description="The platform separates submission, review and discovery so each step remains visible, consent-led and auditable." />
      <section className="py-20">
        <div className="container-shell">
          <div className="lightning-edge overflow-hidden rounded-[28px] border border-[#d7dfd8]">
            {steps.map(([number, title, text]) => (
              <div key={number} className="lightning-edge grid gap-5 border-b border-[#d7dfd8] bg-white p-7 last:border-b-0 sm:grid-cols-[70px_180px_1fr] sm:items-center">
                <span className="text-xs font-black text-[#91a095]">{number}</span>
                <h2 className="text-xl font-black">{title}</h2>
                <p className="text-sm leading-6 text-[#69766f]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
