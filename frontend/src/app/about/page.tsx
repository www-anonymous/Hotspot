import type { Metadata } from "next";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About Hotspot" title="Making hiring context clearer." description="Hotspot is a recruitment technology product from Saptanova Technologies Private Limited, designed around candidate availability, evidence and responsible employer access." />
      <section className="py-20">
        <div className="container-shell grid gap-10 md:grid-cols-2">
          <div className="lightning-edge rounded-[28px] bg-[#18382d] p-9 text-white">
            <p className="text-xs font-black uppercase tracking-[0.13em] text-[#58b96c]">Our focus</p>
            <h2 className="mt-5 text-[32px] font-black leading-tight tracking-[-0.04em]">Build a bridge that respects both sides of hiring.</h2>
          </div>
          <div className="lightning-edge rounded-[28px] border border-[#dbe3dd] bg-white p-9">
            <p className="text-xs font-black uppercase tracking-[0.13em] text-[#66806f]">Our principle</p>
            <h2 className="mt-5 text-[32px] font-black leading-tight tracking-[-0.04em]">Keep sensitive rules in the product foundation.</h2>
            <p className="mt-5 text-sm leading-7 text-[#69766f]">Verification, permissions, consent and subscriptions should be managed consistently at the backend and never reimplemented independently by each client.</p>
          </div>
        </div>
      </section>
    </>
  );
}
