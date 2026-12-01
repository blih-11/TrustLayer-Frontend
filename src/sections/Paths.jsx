import React from "react";
import { Pill, Wrap, H2, Chevron } from "../components/ui";
import iconDocument from "../assets/icon-document.png";
import iconIdCard from "../assets/icon-id-card.png";
import iconHospital from "../assets/icon-hospital.svg";
import iconBank from "../assets/icon-bank.svg";

const PATHS = [
  { icon: iconDocument, title: "I need treatment", text: "Apply for healthcare financing through a participating hospital.", cta: "Apply for financing" },
  { icon: iconIdCard, title: "I want my financial profile", text: "Build a reusable financial identity and see what shapes it.", cta: "Open the Credit app" },
  { icon: iconHospital, title: "I run a hospital", text: "Offer payment plans. Approved bills are paid to you directly.", cta: "Register your hospital" },
  { icon: iconBank, title: "I am a lender", text: "Request consent-based, explainable assessments.", cta: "Request access" },
];

const Paths = () => (
  <section className="bg-navy py-16 text-center text-white lg:py-20">
    <Wrap>
      <Pill dark>START HERE</Pill>
      <H2 className="mt-4">Where would you like to go?</H2>
      <p className="mx-auto mb-10 mt-3 max-w-sm text-sm text-slate-400">Choose the option that describes you. You will be taken to the right place.</p>
      <div className="grid gap-4 text-left sm:grid-cols-2 lg:grid-cols-4">
        {PATHS.map((p) => (
          <a key={p.title} href="#" className="group flex h-full flex-col rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.07] to-white/[0.02] p-6 transition-colors hover:border-mint/50">
            <img src={p.icon} alt="" className="mb-5 h-12 w-12 overflow-hidden rounded-full" />
            <h3 className="mb-2 font-semibold">{p.title}</h3>
            <p className="mb-6 text-xs leading-relaxed text-slate-400">{p.text}</p>
            <span className="mt-auto flex items-center justify-between text-[11px] font-semibold text-mint">
              {p.cta}
              <i className="grid h-6 w-6 place-items-center rounded-full bg-mint text-[11px] not-italic text-ink"><Chevron /></i>
            </span>
          </a>
        ))}
      </div>
    </Wrap>
  </section>
);

export default Paths;
