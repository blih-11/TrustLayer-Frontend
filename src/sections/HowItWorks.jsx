import React from "react";
import step1 from "../assets/step-1.svg";
import step2 from "../assets/step-2.svg";
import step3 from "../assets/step-3.svg";
import step4 from "../assets/step-4.svg";
import step5 from "../assets/step-5.svg";
import { Pill, Ico, Btn, Wrap, H2 } from "../components/ui";
import { STEPS } from "../data";
import cardProfile from "../assets/card-profile.webp";
import cardLender from "../assets/card-lender.webp";
import iconCardProfile from "../assets/icon-card-profile.svg";
import iconCardLender from "../assets/icon-card-lender.svg";

const STEP_ICONS = [step1, step2, step3, step4, step5];
const CARDS = [
  { dark: true, img: cardProfile, icon: iconCardProfile, tag: "FOR INDIVIDUALS AND BUSINESSES", t: "A financial profile you control", l: ["Verify your identity once and reuse it", "Connect the accounts you choose, read-only", "See every factor and the evidence behind it", "Ask for a correction if something is wrong"], b: "Build my financial profile" },
  { dark: false, img: cardLender, icon: iconCardLender, tag: "FOR LENDERS", t: "A result lenders can rely on", l: ["Request an assessment with the borrower’s consent", "Income, cash-flow and affordability insight", "Every report shows its sources and how fresh they are", "Use the dashboard or connect through the API"], b: "Request lender access" },
];

const Check = ({ className }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
    <path d="M13.3337 8.66664C13.3337 12 11.0003 13.6666 8.22699 14.6333C8.08177 14.6825 7.92402 14.6802 7.78033 14.6266C5.00033 13.6666 2.66699 12 2.66699 8.66664V3.99997C2.66699 3.82316 2.73723 3.65359 2.86225 3.52857C2.98728 3.40355 3.15685 3.33331 3.33366 3.33331C4.66699 3.33331 6.33366 2.53331 7.49366 1.51997C7.6349 1.39931 7.81456 1.33301 8.00033 1.33301C8.18609 1.33301 8.36576 1.39931 8.50699 1.51997C9.67366 2.53997 11.3337 3.33331 12.667 3.33331C12.8438 3.33331 13.0134 3.40355 13.1384 3.52857C13.2634 3.65359 13.3337 3.82316 13.3337 3.99997V8.66664Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M6 7.99984L7.33333 9.33317L10 6.6665" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const HowItWorks = () => (
  <section className="bg-paper py-16 text-navy lg:py-20">
    <Wrap>
      <div className="mb-10 grid items-center gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <Pill>HOW IT WORKS FOR PATIENTS</Pill>
          <H2 className="mt-4 max-w-2xl">From treatment plan to payment plan in five steps</H2>
        </div>
        <div className="max-w-sm text-sm leading-relaxed text-slate-500">
          You stay in control at every step, and you see every term before you agree to anything.
          <div className="mt-5"><Btn>Get treatment financing</Btn></div>
        </div>
      </div>

      <ol className="grid items-start gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {STEPS.map(([t, d], i) => (
          <li key={t} className="rounded-3xl border border-slate-100 bg-white p-6 shadow-[0_10px_30px_rgba(15,40,60,0.06)]">
            <div className="mb-6 flex items-center justify-between">
              <img src={STEP_ICONS[i]} alt="" className="h-11 w-11" />
              <b className="text-3xl font-bold tracking-tight text-[#9fd8cf]">0{i + 1}</b>
            </div>
            <h3 className="mb-2 text-[15px] font-semibold leading-snug">{t}</h3>
            <p className="text-xs leading-relaxed text-slate-500">{d}</p>
          </li>
        ))}
      </ol>

      <div
        className="mt-6 grid items-center gap-8 rounded-[2.5rem] p-8 text-white sm:p-12 lg:grid-cols-2"
        style={{ background: "radial-gradient(700px 320px at 78% 12%,rgba(32,170,148,.30),transparent 65%),linear-gradient(180deg,#0e2c39 0%,#08152a 100%)" }}
      >
        <div>
          <Pill dark>A SIMPLE EXAMPLE</Pill>
          <H2 className="mb-3 mt-4 text-3xl sm:text-4xl">See the numbers before you say yes</H2>
          <p className="max-w-md text-sm leading-relaxed text-slate-400">Illustrative only. Your real amounts, fee, repayment period and due dates are shown in your offer before you accept.</p>
        </div>
        <div>
          <div className="mb-4 flex items-baseline justify-between">
            <span className="text-xs text-slate-400">Medical bill</span>
            <b className="font-mono text-2xl sm:text-3xl">₦500,000</b>
          </div>
          <div className="flex gap-2">
            <div className="h-10 w-1/5 rounded-2xl bg-[#6CC8BC]" />
            <div className="h-10 flex-1 rounded-2xl bg-gradient-to-r from-[#13b8a6] to-[#0f9a8a]" />
          </div>
          <div className="mt-3 flex flex-col gap-3 text-xs text-[#6CC8BC] sm:flex-row sm:gap-2">
            <div className="whitespace-nowrap sm:w-1/5">You pay first<b className="mt-1 block font-mono font-normal text-white">₦100,000</b></div>
            <div className="sm:flex-1 sm:pl-1">TrustLayer pays the hospital the rest<b className="mt-1 block font-mono font-normal text-white">₦400,000</b></div>
          </div>
          <p className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4 text-xs text-slate-300">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6CC8BC" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m17 2 4 4-4 4" /><path d="M3 11v-1a4 4 0 0 1 4-4h14" /><path d="m7 22-4-4 4-4" /><path d="M21 13v1a4 4 0 0 1-4 4H3" /></svg>
            You repay ₦400,000 plus disclosed charges over the agreed period.
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {CARDS.map((c) => (
          <div key={c.t} style={c.dark ? { background: "linear-gradient(180deg,#10303c 0%,#091226 100%)" } : undefined} className={`flex flex-col rounded-[2.5rem] p-5 sm:p-6 ${c.dark ? "text-white" : "border border-slate-100 bg-white shadow-[0_10px_30px_rgba(15,40,60,0.06)]"}`}>
            <img src={c.img} alt="" className="mb-5 aspect-[1030/360] w-full rounded-3xl object-cover" />
            <div className="px-1 sm:px-2">
              <Pill dark={c.dark}>{c.tag}</Pill>
              <img src={c.icon} alt="" className="mt-4 h-[52px] w-[52px]" />
              <h3 className="mb-4 mt-4 text-2xl font-bold tracking-tight">{c.t}</h3>
              <ul className="mb-7 space-y-3.5 text-[13px]">
                {c.l.map((x) => (
                  <li key={x} className={`flex items-center gap-3 ${c.dark ? "text-slate-300" : "text-slate-600"}`}>
                    <Check className={`shrink-0 ${c.dark ? "text-mint" : "text-deep"}`} />
                    {x}
                  </li>
                ))}
              </ul>
              <div className="mt-auto"><Btn dark={!c.dark}>{c.b}</Btn></div>
            </div>
          </div>
        ))}
      </div>
    </Wrap>
  </section>
);

export default HowItWorks;
