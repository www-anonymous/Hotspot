import type { Metadata } from "next";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Cookie Notice" };

export default function CookiesPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Cookie notice." description="The public website should use only essential cookies unless analytics or optional tracking is explicitly enabled with appropriate consent." />
      <section className="py-16">
        <article className="container-shell max-w-[800px] text-sm leading-7 text-[#69766f]">
          <p>At this stage, no analytics or advertising consent framework is enabled by the public website implementation.</p>
          <p className="mt-5">Before optional analytics or marketing cookies are introduced, the final implementation should disclose their purpose and provide consent controls where applicable.</p>
        </article>
      </section>
    </>
  );
}
