import Link from "next/link";
import FlashLogo from "@/components/FlashLogo";

export default function Footer() {
  return (
    <footer className="border-t border-[#dde5df] bg-[#edf5ef]">
      <div className="container-shell py-12">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <FlashLogo />
              <span className="text-[21px] font-black tracking-[-0.04em]">Hotspot</span>
            </Link>
            <p className="mt-5 max-w-[280px] text-sm leading-6 text-[#607068]">
              Evidence-backed hiring connections for candidates and employers.
            </p>
          </div>
          <div>
            <p className="mb-4 text-xs font-black uppercase tracking-[0.14em]">Platform</p>
            <div className="flex flex-col gap-3 text-sm text-[#607068]">
              <Link href="/candidates">For candidates</Link>
              <Link href="/employers">For employers</Link>
              <Link href="/how-it-works">How it works</Link>
            </div>
          </div>
          <div>
            <p className="mb-4 text-xs font-black uppercase tracking-[0.14em]">Company</p>
            <div className="flex flex-col gap-3 text-sm text-[#607068]">
              <Link href="/about">About</Link>
              <Link href="/contact">Contact</Link>
              <Link href="/pricing">Pricing</Link>
            </div>
          </div>
          <div>
            <p className="mb-4 text-xs font-black uppercase tracking-[0.14em]">Legal</p>
            <div className="flex flex-col gap-3 text-sm text-[#607068]">
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms</Link>
              <Link href="/cookies">Cookie notice</Link>
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-[#d0d8d2] pt-6 text-xs text-[#718078] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Saptanova Technologies Private Limited</p>
          <p>Building What&apos;s Next.</p>
        </div>
      </div>
    </footer>
  );
}
