import React from "react";
import { Wrap } from "../components/ui";
import { COLS } from "../data";
import logo from "../assets/logo.svg";

const Footer = () => (
  <footer className="bg-night py-14 text-xs text-slate-400">
    <Wrap>
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
        <div className="max-w-[240px]">
          <img src={logo} alt="Trustlayer Africa" className="h-10 w-auto" />
          <p className="mt-3 text-[11px] leading-relaxed">AI-powered financial intelligence and embedded financing for Africa.</p>
        </div>
        {COLS.map(([h, items]) => (
          <div key={h}>
            <h4 className="mb-3 text-[9px] font-semibold tracking-[0.14em] text-mint">{h}</h4>
            <ul className="space-y-2">{items.map((i) => <li key={i}><a href="#" className="transition-colors hover:text-white">{i}</a></li>)}</ul>
          </div>
        ))}
      </div>
      <div className="mt-12 flex flex-wrap items-end justify-between gap-3 border-t border-white/10 pt-6 text-[10px]">
        <p className="max-w-md leading-relaxed">Financing is subject to approval and to the terms shown before you accept. Example amounts are illustrative. © 2026 TrustLayer Africa.</p>
        <a href="#" className="text-white">Staff sign in</a>
      </div>
    </Wrap>
  </footer>
);

export default Footer;
