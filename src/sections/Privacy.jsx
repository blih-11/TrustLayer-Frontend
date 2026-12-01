import React from "react";
import { Pill, Wrap, H2 } from "../components/ui";
import { PRIVACY } from "../data";

import consent from "../assets/icon-privacy-consent.svg";
import health from "../assets/icon-privacy-health.svg";
import results from "../assets/icon-privacy-results.svg";
import people from "../assets/icon-privacy-people.svg";

const ICONS = [consent, health, results, people];

const Privacy = () => (
  <section className="bg-night py-16 text-white lg:py-20">
    <Wrap>
      <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <Pill dark>PRIVACY AND TRUST</Pill>
          <H2 className="mt-4 max-w-md">Built so you stay in control of your data</H2>
        </div>
        <p className="max-w-xs text-xs leading-relaxed text-slate-400 lg:text-right">This is how TrustLayer is designed, not only what it promises.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PRIVACY.map(([t, d], i) => (
          <div key={t} className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.07] to-white/[0.02] p-6">
            <img src={ICONS[i]} alt="" className="mb-5 h-12 w-12" />
            <h3 className="mb-2 text-sm font-semibold text-white">{t}</h3>
            <p className="text-xs leading-relaxed text-slate-400">{d}</p>
          </div>
        ))}
      </div>
    </Wrap>
  </section>
);

export default Privacy;
