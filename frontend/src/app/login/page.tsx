import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Login" };

export default function LoginPage() {
  return (
    <section className="grid min-h-[620px] place-items-center px-5 py-16">
      <div className="lightning-edge w-full max-w-[440px] rounded-[28px] border border-[#dbe3dd] bg-white p-8 text-center shadow-[0_20px_70px_rgba(24,56,45,.08)]">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[#eaf4ec] text-xl">→</span>
        <h1 className="mt-5 text-[34px] font-black tracking-[-0.04em]">Application access</h1>
        <p className="mt-4 text-sm leading-6 text-[#69766f]">Candidate, employer and administrator sign-in will be available when the application platform launches.</p>
        <Link href="/contact" className="lightning-edge mt-7 flex h-12 items-center justify-center rounded-full bg-[#18382d] text-sm font-black text-white">Register interest</Link>
      </div>
    </section>
  );
}
