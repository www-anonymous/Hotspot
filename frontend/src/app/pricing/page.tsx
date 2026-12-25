import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Pricing" };

export default function PricingPage() {
  return (
    <>
      <PageHero eyebrow="Pricing" title="Simple plans, when the platform launches." description="Our launch pricing will be published before paid features become available. The public website will continue to support early interest without hidden commitments." />
      <section className="py-20">
        <div className="container-shell grid gap-5 md:grid-cols-2">
          <article className="lightning-edge rounded-[28px] border border-[#dbe3dd] bg-white p-8 sm:p-10">
            <p className="text-xs font-black uppercase tracking-[0.13em] text-[#66806f]">For candidates</p>
            <h2 className="mt-5 text-[28px] font-black">Profile access</h2>
            <p className="mt-3 text-sm text-[#69766f]">Planned candidate controls and account features.</p>
            <p className="mt-10 text-[42px] font-black tracking-[-0.05em]">To be announced</p>
          </article>
          <article className="lightning-edge rounded-[28px] bg-[#18382d] p-8 text-white sm:p-10">
            <p className="text-xs font-black uppercase tracking-[0.13em] text-[#58b96c]">For employers</p>
            <h2 className="mt-5 text-[28px] font-black">Organization access</h2>
            <p className="mt-3 text-sm text-[#c7d3cd]">Planned search, review and contact capabilities.</p>
            <p className="mt-10 text-[42px] font-black tracking-[-0.05em]">To be announced</p>
          </article>
        </div>
        <div className="container-shell mt-8 text-center">
          <Link href="/contact" className="lightning-edge inline-flex rounded-full border border-[#bbc7bf] px-6 py-3.5 text-sm font-black">Ask about launch plans</Link>
        </div>
      </section>
    </>
  );
}
