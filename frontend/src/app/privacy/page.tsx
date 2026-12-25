import type { Metadata } from "next";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy notice." description="A plain-language summary of the data principles for Hotspot. The final notice will be confirmed by legal review before personal accounts process live data." />
      <section className="py-16">
        <article className="container-shell max-w-[800px]">
          <h2 className="text-2xl font-black">Our data principles</h2>
          <ul className="mt-5 space-y-3 text-sm leading-7 text-[#69766f]">
            <li>Collect only information required for the stated product purpose.</li>
            <li>Keep candidate evidence private and expose it only through authorized, time-limited access.</li>
            <li>Explain consent, visibility and retention before sensitive information is submitted.</li>
            <li>Support account correction, retention, deletion and suspension workflows.</li>
          </ul>
          <p className="mt-8 border-l-2 border-[#58b96c] pl-5 text-sm leading-7 text-[#69766f]">
            This page is not a substitute for legal advice or the final privacy policy. Indian data-protection obligations and applicable requirements must be reviewed before launch.
          </p>
        </article>
      </section>
    </>
  );
}
