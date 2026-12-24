import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Let’s start a conversation." description="Ask about early access, candidate or employer use cases, partnerships and the Hotspot roadmap." />
      <section className="py-20">
        <div className="container-shell grid gap-10 lg:grid-cols-[.75fr_1fr]">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.13em] text-[#66806f]">Saptanova Technologies</p>
            <h2 className="mt-4 text-[34px] font-black leading-tight tracking-[-0.04em]">We&apos;d like to understand what you need.</h2>
            <p className="mt-5 max-w-[420px] text-sm leading-7 text-[#69766f]">
              Hotspot is being developed with candidate privacy and employer trust at the center. Share your interest and we&apos;ll shape the right next step.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
