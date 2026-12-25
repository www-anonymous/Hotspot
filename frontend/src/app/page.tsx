import Link from "next/link";
import FlashLogo from "@/components/FlashLogo";

function Arrow() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
      <path d="M4 10h11M10.5 5.5 15 10l-4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <div className="cinematic-entry" aria-hidden="true">
        <FlashLogo className="entry-flash-logo" />
      </div>
      <section className="overflow-hidden border-b border-[#dde5df]">
        <div className="container-shell grid min-h-[620px] items-center gap-12 py-16 lg:grid-cols-[1.08fr_.92fr] lg:py-10">
          <div className="relative z-10">
            <p className="eyebrow">Evidence-led hiring</p>
            <h1 className="mt-7 max-w-[700px] text-[48px] leading-[0.98] font-black tracking-[-0.055em] sm:text-[62px] lg:text-[72px]">
              Hiring starts with <span className="relative whitespace-nowrap"><span className="relative z-10">proof.</span><span className="absolute bottom-1 left-0 h-3 w-full -rotate-1 bg-[#f7f0d1] -z-0" /></span>
            </h1>
            <p className="mt-7 max-w-[590px] text-[17px] leading-7 text-[#5d6c67] sm:text-[19px]">
              Discover candidates who are serving their notice period or have already been relieved. Every profile is built around clear evidence and controlled access.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/candidates" className="lightning-edge flex h-13 items-center justify-center gap-2 rounded-full bg-[#18382d] px-6 text-sm font-bold text-white transition hover:bg-[#244e3e]">
                I&apos;m a candidate <Arrow />
              </Link>
              <Link href="/employers" className="lightning-edge flex h-13 items-center justify-center gap-2 rounded-full border border-[#bbc7bf] bg-white px-6 text-sm font-bold transition hover:border-[#18382d]">
                I&apos;m an employer <Arrow />
              </Link>
            </div>
            <p className="mt-5 text-xs font-semibold text-[#7a8982]">Early access • Transparent verification • Consent-led discovery</p>
          </div>

          <div className="relative hidden min-h-[510px] items-center justify-center lg:flex" aria-label="Verified candidate profile preview">
            <div className="absolute right-[-70px] top-10 h-[420px] w-[470px] rotate-3 rounded-[48%_48%_36%_36%] bg-[#e2efe5]" />
            <div className="grid-dots absolute right-[-28px] top-[-5px] h-[190px] w-[190px] opacity-70" />
            <div className="lightning-edge absolute right-0 top-20 w-[390px] rotate-[-2deg] rounded-[24px] border border-[#d6dfd8] bg-white p-5 shadow-[0_24px_70px_rgba(24,56,45,.13)]">
              <div className="flex items-center justify-between border-b border-[#edf1ed] pb-4">
                <div className="flex items-center gap-3">
                  <div className="grid h-12 w-12 place-items-center rounded-full bg-[#e2f0e5] text-sm font-black">AK</div>
                  <div><p className="text-[15px] font-black">Aarav Kapoor</p><p className="mt-1 text-xs text-[#738178]">Senior Product Designer</p></div>
                </div>
                <span className="rounded-full bg-[#eaf4ec] px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.08em] text-[#3d704f]">Verified</span>
              </div>
              <div className="grid grid-cols-2 gap-3 py-4">
                <div className="lightning-edge rounded-xl bg-[#f5f8f5] p-3"><p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#7b8982]">Availability</p><p className="mt-1.5 text-sm font-black">Notice period</p></div>
                <div className="lightning-edge rounded-xl bg-[#f5f8f5] p-3"><p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#7b8982]">Last working day</p><p className="mt-1.5 text-sm font-black">Jan 24, 2027</p></div>
              </div>
              <div className="lightning-edge flex items-center gap-3 rounded-xl border border-[#dfe6df] p-3">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#18382d] text-white"><svg viewBox="0 0 20 20" className="h-4 w-4" fill="none"><path d="m5 10 3 3 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
                <div><p className="text-xs font-black">Employment evidence accepted</p><p className="mt-1 text-[10px] text-[#7b8982]">Review completed 2 days ago</p></div>
              </div>
            </div>
            <div className="lightning-edge absolute bottom-20 left-[-8px] w-[210px] rotate-3 rounded-[18px] bg-[#18382d] p-4 text-white shadow-xl"><p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#58b96c]">Trust signal</p><p className="mt-2 text-sm font-black leading-5">Evidence reviewed. Status recorded.</p></div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#dde5df] bg-white">
        <div className="container-shell flex flex-col items-center justify-between gap-5 py-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs font-black uppercase tracking-[0.14em] text-[#738178]">Built for transparent hiring</p>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm font-black text-[#405149]">
            <span>Consent first</span><span>Private evidence</span><span>Clear status</span><span>Controlled access</span>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="container-shell">
          <div className="mx-auto max-w-[690px] text-center">
            <p className="eyebrow">Two sides. One trusted workflow.</p>
            <h2 className="mt-5 text-[38px] leading-[1.05] font-black tracking-[-0.045em] sm:text-[48px]">A clearer way to move from available to hired.</h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            <Link href="/candidates" className="lightning-edge group relative overflow-hidden rounded-[28px] bg-[#18382d] p-8 text-white sm:p-10">
              <div className="absolute right-[-30px] top-[-40px] h-36 w-36 rounded-full border-[22px] border-[#315b49]" />
              <p className="text-xs font-black uppercase tracking-[0.13em] text-[#58b96c]">For candidates</p>
              <h3 className="mt-5 max-w-[420px] text-[32px] leading-tight font-black tracking-[-0.035em]">Put your availability and evidence in one place.</h3>
              <p className="mt-4 max-w-[440px] text-sm leading-6 text-[#c7d3cd]">Create a profile, submit relevant documents and control who can discover you.</p>
              <span className="mt-8 inline-flex items-center gap-2 text-sm font-black">Explore candidate access <Arrow /></span>
            </Link>
            <Link href="/employers" className="lightning-edge group relative overflow-hidden rounded-[28px] border border-[#d8e0da] bg-white p-8 sm:p-10">
              <div className="absolute right-[-24px] top-[-24px] h-28 w-28 rounded-full bg-[#eff6f0]" />
              <p className="text-xs font-black uppercase tracking-[0.13em] text-[#66806f]">For employers</p>
              <h3 className="mt-5 max-w-[420px] text-[32px] leading-tight font-black tracking-[-0.035em]">Find eligible talent with meaningful context.</h3>
              <p className="mt-4 max-w-[440px] text-sm leading-6 text-[#68766f]">Search reviewed profiles, understand availability and connect within consent and subscription permissions.</p>
              <span className="mt-8 inline-flex items-center gap-2 text-sm font-black">Explore employer access <Arrow /></span>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="container-shell">
          <div className="mx-auto max-w-[720px] text-center">
            <p className="eyebrow">The Hotspot preview</p>
            <h2 className="mt-5 text-[38px] leading-[1.05] font-black tracking-[-0.045em] sm:text-[48px]">Make the right move before the market sees it.</h2>
            <p className="mx-auto mt-5 max-w-[620px] text-sm leading-7 text-[#69766f] sm:text-base">
              One private space for candidates to signal readiness and for employers to discover relevant talent with clear context.
            </p>
          </div>

          <div className="lightning-edge mt-12 grid overflow-hidden rounded-[30px] border border-[#d7dfd8] bg-white lg:grid-cols-2">
            <div className="relative overflow-hidden border-b border-[#d7dfd8] p-7 sm:p-10 lg:border-r lg:border-b-0">
              <div className="absolute right-[-70px] top-[-90px] h-52 w-52 rounded-full bg-[#eaf4ec]" />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-black uppercase tracking-[0.13em] text-[#66806f]">Candidate spotlight</p>
                  <span className="rounded-full bg-[#eaf4ec] px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.08em] text-[#3d704f]">Illustrative</span>
                </div>
                <div className="mt-8 flex items-center gap-4">
                  <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-[#18382d] text-lg font-black text-[#d3edda]">SK</div>
                  <div>
                    <p className="text-xl font-black">Sana Khan</p>
                    <p className="mt-1 text-sm text-[#718078]">Frontend Engineer • 6 years</p>
                  </div>
                </div>
                <div className="mt-7 flex flex-wrap gap-2">
                  {["React", "TypeScript", "Design systems"].map((skill) => (
                    <span key={skill} className="rounded-full border border-[#d7dfd8] px-3 py-2 text-xs font-bold text-[#405149]">{skill}</span>
                  ))}
                </div>
                <div className="mt-7 grid grid-cols-2 gap-3">
                  <div className="lightning-edge rounded-[16px] bg-[#f5f8f5] p-4">
                    <p className="text-[10px] font-black uppercase tracking-[0.08em] text-[#839087]">Status</p>
                    <p className="mt-2 text-sm font-black">Notice period</p>
                  </div>
                  <div className="lightning-edge rounded-[16px] bg-[#f5f8f5] p-4">
                    <p className="text-[10px] font-black uppercase tracking-[0.08em] text-[#839087]">Evidence</p>
                    <p className="mt-2 text-sm font-black">Under review</p>
                  </div>
                </div>
                <Link href="/candidates" className="mt-7 inline-flex items-center gap-2 text-sm font-black">Create your candidate profile <Arrow /></Link>
              </div>
            </div>

            <div className="relative bg-[#18382d] p-7 text-white sm:p-10">
              <div className="absolute bottom-[-110px] right-[-70px] h-64 w-64 rounded-full border-[32px] border-[#315b49]" />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-black uppercase tracking-[0.13em] text-[#58b96c]">Employer hiring brief</p>
                  <span className="rounded-full border border-[#557064] px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.08em] text-[#dce8df]">Illustrative</span>
                </div>
                <p className="mt-8 text-[28px] leading-tight font-black tracking-[-0.035em] sm:text-[34px]">Build a senior frontend team for a new product launch.</p>
                <div className="mt-7 space-y-3">
                  {[
                    ["Role", "Frontend / Platform"],
                    ["Hiring window", "Next 30–60 days"],
                    ["Priority", "Notice-period and relieved talent"],
                  ].map(([label, value]) => (
                    <div key={label} className="flex items-center justify-between gap-4 border-b border-[#3d5c4e] pb-3">
                      <span className="text-xs text-[#aebbb4]">{label}</span>
                      <span className="text-right text-sm font-black">{value}</span>
                    </div>
                  ))}
                </div>
                <Link href="/employers" className="mt-8 inline-flex items-center gap-2 text-sm font-black">Explore employer access <Arrow /></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#dde5df] bg-[#edf5ef] py-20">
        <div className="container-shell">
          <div className="grid items-end gap-8 md:grid-cols-2">
            <div>
              <p className="eyebrow">How it works</p>
              <h2 className="mt-5 max-w-[580px] text-[38px] leading-[1.08] font-black tracking-[-0.045em] sm:text-[48px]">A simple process with clear checkpoints.</h2>
            </div>
            <Link href="/how-it-works" className="mb-2 flex items-center gap-2 justify-self-start text-sm font-black md:justify-self-end">View the full process <Arrow /></Link>
          </div>
          <div className="lightning-edge mt-12 grid gap-px overflow-hidden rounded-[24px] border border-[#d7dfd8] bg-[#d7dfd8] md:grid-cols-4">
            {[
              ["01", "Create", "Candidates and employers establish a profile."],
              ["02", "Submit", "Relevant employment and LWD evidence is provided."],
              ["03", "Review", "The verification team records a clear decision."],
              ["04", "Connect", "Authorized employers discover eligible candidates."],
            ].map(([number, title, text]) => (
              <div key={number} className="lightning-edge bg-[#f8faf8] p-7">
                <p className="text-xs font-black text-[#91a095]">{number}</p>
                <h3 className="mt-12 text-xl font-black">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#69766f]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="lightning-edge container-shell overflow-hidden rounded-[32px] bg-[#f7f0d1] px-7 py-12 sm:px-12 sm:py-14">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.13em] text-[#426b4d]">Join the early community</p>
              <h2 className="mt-4 max-w-[680px] text-[36px] leading-[1.05] font-black tracking-[-0.045em] sm:text-[44px]">Build a more transparent hiring experience with us.</h2>
            </div>
            <Link href="/contact" className="lightning-edge flex h-13 shrink-0 items-center gap-2 rounded-full bg-[#18382d] px-6 text-sm font-bold text-white">Talk to the team <Arrow /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
