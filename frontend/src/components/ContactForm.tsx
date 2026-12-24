"use client";

import { FormEvent, useState } from "react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <div className="lightning-edge rounded-[24px] border border-[#dbe3dd] bg-white p-8">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-[#edf3df] text-xl">✓</span>
        <h2 className="mt-5 text-[28px] font-black">Thank you.</h2>
        <p className="mt-3 text-sm leading-6 text-[#69766f]">Your interest has been recorded for this prototype. We&apos;ll include backend email delivery when the application services are connected.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="lightning-edge grid gap-5 rounded-[24px] border border-[#dbe3dd] bg-white p-6 sm:p-8">
      <label className="grid gap-2 text-sm font-black">
        Name
        <input required name="name" className="h-12 rounded-xl border border-[#d6dfd8] px-4 font-normal outline-none focus:border-[#2f7d5a]" placeholder="Your name" />
      </label>
      <label className="grid gap-2 text-sm font-black">
        Work email
        <input required type="email" name="email" className="h-12 rounded-xl border border-[#d6dfd8] px-4 font-normal outline-none focus:border-[#2f7d5a]" placeholder="you@company.com" />
      </label>
      <label className="grid gap-2 text-sm font-black">
        I&apos;m interested as
        <select name="interest" className="h-12 rounded-xl border border-[#d6dfd8] bg-white px-4 font-normal outline-none focus:border-[#2f7d5a]">
          <option>Candidate</option>
          <option>Employer</option>
          <option>Partner or investor</option>
          <option>Other</option>
        </select>
      </label>
      <label className="grid gap-2 text-sm font-black">
        Message
        <textarea name="message" rows={4} className="resize-none rounded-xl border border-[#d6dfd8] px-4 py-3 font-normal outline-none focus:border-[#2f7d5a]" placeholder="Tell us what you’d like to know" />
      </label>
      <button type="submit" className="lightning-edge mt-1 h-12 rounded-full bg-[#18382d] text-sm font-black text-white transition hover:bg-[#244e3e]">Send enquiry</button>
    </form>
  );
}
