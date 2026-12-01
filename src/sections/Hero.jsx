import React from "react";
import { Chevron } from "../components/ui";
import logo from "../assets/logo.svg";
import shield from "../assets/icon-shield.svg";
import phoneOffer from "../assets/phone-offer.png";
import phoneHome from "../assets/phone-home.png";
import chip from "../assets/permission-chip.png";
import howItWorks from "../assets/how-it-works.png";
import iconDocument from "../assets/icon-document.png";
import iconIdCard from "../assets/icon-id-card.png";
import iconBank from "../assets/icon-bank.png";

const NAV_LINKS = ["Home", "Products", "How it works", "Who it is for", "Security", "FAQ"];
const TRUST = ["Your permission first", "Hospitals paid directly", "Terms before you accept"];
const FEATURES = [
  { icon: iconDocument, title: "Healthcare financing", text: "Pay part now, the rest in instalments. Hospitals are paid directly." },
  { icon: iconIdCard, title: "Financial identity", text: "One verified identity you control, reused only with your consent." },
  { icon: iconBank, title: "Lender intelligence", text: "Explainable, consent-based assessments by dashboard or API." },
];

const Navbar = () => (
  <header className="flex items-center justify-between gap-4 py-5">
    <a href="#" aria-label="Trustlayer Africa"><img src={logo} alt="Trustlayer Africa" className="h-10 w-auto" /></a>
    <nav aria-label="Main" className="hidden gap-1 rounded-full border border-white/10 bg-white/5 p-1.5 backdrop-blur md:flex">
      {NAV_LINKS.map((l) => (
        <a key={l} href="#" className="rounded-full px-4 py-2 text-xs font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white">{l}</a>
      ))}
    </nav>
    <div className="flex items-center gap-5 text-xs font-semibold">
      <a href="#" className="hidden sm:block">Sign in</a>
      <a href="#" className="inline-flex items-center gap-3 rounded-full bg-white py-1.5 pl-5 pr-1.5 font-bold text-navy">
        Get started<span className="grid h-8 w-8 place-items-center rounded-full bg-navy text-white"><Chevron /></span>
      </a>
    </div>
  </header>
);

const Visual = () => (
  <div className="relative mx-auto h-[500px] w-full max-w-[460px] lg:h-[560px] lg:max-w-none" aria-hidden="true">
    <img src={chip} alt="" className="absolute left-0 top-0 z-20 w-44" />
    <img src={phoneHome} alt="" className="absolute -top-2 right-0 z-0 w-[250px] lg:w-[290px]" />
    <img src={phoneOffer} alt="" className="absolute left-[4%] top-12 z-10 w-[260px] lg:left-[8%] lg:w-[310px]" />
    <div className="absolute -right-2 bottom-14 z-30 rounded-2xl bg-mint/90 px-6 py-4 text-ink shadow-xl">
      <b className="block text-3xl font-bold leading-tight tracking-tight">5 steps</b>
      <span className="text-[10px]">from request to payment plan</span>
    </div>
  </div>
);

const HeroContent = () => (
  <section className="grid items-center gap-8 pb-40 pt-12 lg:grid-cols-[1fr_1fr]">
    <div>
      <span className="inline-block rounded-full border border-mint/40 bg-mint/10 px-3.5 py-1.5 text-[9px] font-semibold tracking-[0.14em] text-mint">WELCOME TO TRUSTLAYER AFRICA</span>
      <h1 className="mb-5 mt-6 max-w-xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[56px]">
        Healthcare you can <span className="text-mint">afford</span>. Credit you can <span className="text-mint">understand</span>.
      </h1>
      <p className="max-w-md text-[15px] leading-relaxed text-slate-300">
        TrustLayer lets patients pay for treatment over time, and gives lenders a clear, consent-based view of a borrower’s finances. One secure identity. Two products built around you.
      </p>
      <div className="my-8 flex flex-wrap items-center gap-5">
        <a href="#" className="inline-flex items-center gap-4 rounded-full bg-mint py-2 pl-6 pr-2 text-sm font-bold text-ink transition-colors hover:bg-minthi">
          Get treatment financing<span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-white"><Chevron /></span>
        </a>
        <a href="#" className="inline-flex items-center gap-3 text-xs font-semibold">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-navy">▶</span>See how it works
        </a>
      </div>
      <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[11px] text-slate-300">
        {TRUST.map((t) => (
          <li key={t} className="flex items-center gap-2"><img src={shield} alt="" className="h-4 w-4" />{t}</li>
        ))}
      </ul>
    </div>
    <Visual />
  </section>
);

const FeatureStrip = () => (
  <div className="relative z-10 -mt-28 grid gap-4 pb-16 lg:grid-cols-[.62fr_2fr]">
    <a href="#" className="block overflow-hidden rounded-3xl">
      <img src={howItWorks} alt="How does it work? Learn more" className="h-full w-full object-cover" />
    </a>
    <div className="grid rounded-3xl bg-panel md:grid-cols-3 md:divide-x md:divide-white/10">
      {FEATURES.map((f) => (
        <article key={f.title} className="p-7">
          <img src={f.icon} alt="" className="mb-5 h-10 w-10 rounded-full" />
          <h3 className="mb-2 text-base font-semibold">{f.title}</h3>
          <p className="max-w-[230px] text-xs leading-relaxed text-slate-400">{f.text}</p>
        </article>
      ))}
    </div>
  </div>
);

export default function Hero() {
  return (
    <div
      className="overflow-hidden font-sans text-white antialiased"
      style={{ background: "radial-gradient(900px 500px at 80% 25%,rgba(42,166,143,.22),transparent 60%),linear-gradient(180deg,#06142b 0%,#08233a 50%,#2a6c78 80%,#ffffff 100%)" }}
    >
      <div className="mx-auto max-w-6xl px-6">
        <Navbar />
        <HeroContent />
        <FeatureStrip />
      </div>
    </div>
  );
}
