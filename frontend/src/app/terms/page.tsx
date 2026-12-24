import type { Metadata } from "next";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Terms" };

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of use." description="These terms describe intended platform use. Final enforceable terms will be completed and reviewed before live service launch." />
      <section className="py-16">
        <article className="container-shell max-w-[800px] text-sm leading-7 text-[#69766f]">
          <p>Hotspot is intended to help candidates share employment availability and evidence while helping authorized employers discover eligible profiles.</p>
          <p className="mt-5">Evidence review does not guarantee employment-history authenticity or endorsement. Users must provide accurate information and use the platform only for lawful recruitment purposes.</p>
          <p className="mt-5">Account access, subscriptions, verification decisions and organizational permissions may be governed by platform policies and final agreements issued at launch.</p>
        </article>
      </section>
    </>
  );
}
