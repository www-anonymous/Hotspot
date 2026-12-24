import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "For Employers" };

export default function EmployersPage() {
  return (
    <>
      <PageHero eyebrow="For employers" title="Discover availability with context." description="Find candidates who are ready for a thoughtful transition, while using consent and evidence status to guide responsible outreach." />
      <section className="py-20">
        <div className="container-shell">
          <div className="grid gap-5 md:grid-cols-3">
            {[
              ["Search by readiness", "Identify candidates who are currently serving notice or have been relieved."],
              ["Review clear evidence", "View verification status and the evidence process behind each profile."],
              ["Contact responsibly", "Use candidate consent and account permissions to start a compliant conversation."],
            ].map(([title, text], index) => (
              <article key={title} className="lightning-edge rounded-[24px] border border-[#dbe3dd] bg-white p-8">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[#edf3df] text-xs font-black">{index + 1}</span>
                <h2 className="mt-10 text-[24px] font-black tracking-[-0.03em]">{title}</h2>
                <p className="mt-3 text-sm leading-6 text-[#69766f]">{text}</p>
              </article>
            ))}
          </div>
          <div className="lightning-edge mt-8 rounded-[24px] border border-[#dbe3dd] bg-[#eef1e9] p-8">
            <p className="text-sm leading-7 text-[#607068]">
              <strong className="text-[#18382d]">Important:</strong> Hotspot is designed to support evidence review and candidate discovery. It does not promise guaranteed employment-history authenticity or employer endorsement.
            </p>
          </div>
        </div>
      </section>
      <section className="border-t border-[#dde5df] bg-[#dbe69d] py-16">
        <div className="container-shell flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <h2 className="max-w-[620px] text-[36px] font-black leading-[1.05] tracking-[-0.04em]">Make your next hiring conversation more informed.</h2>
          <Link href="/contact" className="lightning-edge rounded-full bg-[#18382d] px-6 py-3.5 text-sm font-black text-white">Talk to us</Link>
        </div>
      </section>
    </>
  );
}
