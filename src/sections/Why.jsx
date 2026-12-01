import React from "react";
import { Pill, Btn, Wrap, H2 } from "../components/ui";
import { STATS } from "../data";
import whyPhoto from "../assets/why-photo.webp";
import shield from "../assets/icon-shield.svg";
import iconTarget from "../assets/icon-target.svg";

const EyeIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" className="h-10 w-10 shrink-0" aria-hidden="true">
    <rect width="48" height="48" rx="24" fill="#6CC8BC" />
    <g transform="translate(14 14) scale(.8333)" stroke="#060C1A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0" />
      <circle cx="12" cy="12" r="3" />
    </g>
  </svg>
);

const ROWS = [
  { icon: <img src={iconTarget} alt="" className="h-10 w-10 shrink-0" />, title: "Our mission", text: "Reduce information gaps and improve affordability assessments, so more people and businesses can reach the financing they can responsibly carry." },
  { icon: <EyeIcon />, title: "Our vision", text: "Intelligent financial infrastructure that makes financial identity more accessible and helps more people reach essential services across Africa." },
];

const Why = () => (
  <section className="bg-white py-16 text-navy lg:py-20">
    <Wrap>
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <img src={whyPhoto} alt="A patient talking with a doctor and nurse" className="h-auto w-full" />
        <div>
          <Pill>WHY TRUSTLAYER</Pill>
          <H2 className="mb-7 mt-4">The financial foundation behind better access to care</H2>
          <div className="space-y-5">
            {ROWS.map((r) => (
              <div key={r.title} className="flex gap-4">
                {r.icon}
                <div>
                  <h3 className="font-semibold">{r.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-500">{r.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-3 rounded-3xl bg-navy p-3 pl-5 text-[11px] text-white sm:flex-row sm:flex-nowrap sm:items-center sm:justify-between sm:rounded-full">
            <span className="flex items-center gap-2.5 py-1 sm:whitespace-nowrap"><img src={shield} alt="" className="h-4 w-4 shrink-0" />Your data, your control. Every step needs your permission.</span>
            <Btn>Learn more</Btn>
          </div>
        </div>
      </div>

      <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
        {STATS.map(([n, l]) => (
          <div key={n} className="relative border-t border-slate-200 pt-5">
            <span className="absolute -top-px left-0 h-0.5 w-10 bg-mint" />
            <b className="block text-5xl font-bold leading-none tracking-tight">{n}</b>
            <p className="mt-2 max-w-[190px] text-xs text-slate-500">{l}</p>
          </div>
        ))}
      </div>
    </Wrap>
  </section>
);

export default Why;
