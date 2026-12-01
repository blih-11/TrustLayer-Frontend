import React, { useState } from "react";
import { Pill, Ico, Btn, Wrap, H2 } from "../components/ui";
import { FAQ } from "../data";

const Faq = () => {
  const [open, setOpen] = useState(0);
  return (
    <section className="bg-paper py-16 text-navy lg:py-20">
      <Wrap className="grid gap-10 lg:grid-cols-[1fr_2fr]">
        <div><Pill>QUESTIONS</Pill><H2 className="mt-4">Things people ask us</H2><p className="mb-6 mt-3 text-xs text-slate-500">Cannot find your answer? Our team is happy to help.</p><Btn dark>Contact support</Btn></div>
        <div className="space-y-3">
          {FAQ.map(([q, a], i) => (
            <div key={q} className={`rounded-2xl border bg-white transition-shadow ${open === i ? "border-mint/60 shadow-[0_8px_24px_rgba(42,166,143,0.12)]" : "border-transparent shadow-[0_4px_16px_rgba(15,40,60,0.05)]"}`}>
              <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-4 p-5 text-left text-xs font-semibold">
                {q}<span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-[10px] transition-transform ${open === i ? "rotate-90 bg-mint text-ink" : "bg-slate-100"}`}>›</span>
              </button>
              {open === i && <p className="px-5 pb-5 text-xs text-slate-500">{a}</p>}
            </div>
          ))}
        </div>
      </Wrap>
    </section>
  );
};

export default Faq;
