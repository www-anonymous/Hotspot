import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "For Candidates" };

export default function CandidatesPage() {
  return (
    <>
      <PageHero eyebrow="For candidates" title="Your next move, with clarity." description="Create a focused profile, share relevant employment evidence and decide how employers can discover you." />
      <section className="py-20">
        <div className="container-shell grid gap-10 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.13em] text-[#66806f]">Built around your consent</p>
            <h2 className="mt-4 text-[38px] font-black leading-[1.05] tracking-[-0.045em]">Evidence that supports your availability.</h2>
          </div>
          <div className="lightning-edge grid gap-px overflow-hidden rounded-[24px] border border-[#d7dfd8] bg-[#d7dfd8] sm:grid-cols-2">
            {[
              ["01", "Show your status", "Choose whether you are serving notice or already relieved."],
              ["02", "Submit evidence", "Add an LWD email, relieving letter or experience letter."],
              ["03", "Review your status", "See pending, verified, rejected or reverification-required updates."],
              ["04", "Control discovery", "Manage consent and decide how employers may contact you."],
            ].map(([number, title, text]) => (
              <div key={number} className="lightning-edge bg-white p-7">
                <p className="text-xs font-black text-[#91a095]">{number}</p>
                <h3 className="mt-8 text-xl font-black">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#69766f]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="border-t border-[#dde5df] bg-[#18382d] py-16 text-white">
        <div className="container-shell flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.13em] text-[#58b96c]">Early access</p>
            <h2 className="mt-3 text-[34px] font-black tracking-[-0.04em]">Interested in joining Hotspot?</h2>
          </div>
          <Link href="/contact" className="lightning-edge rounded-full bg-[#58b96c] px-6 py-3.5 text-sm font-black text-[#18382d]">Register interest</Link>
        </div>
      </section>
    </>
  );
}
