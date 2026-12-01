import React from "react";

/* ---------- shared bits ---------- */
export const Chevron = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

export const Pill = ({ children, dark }) => (
  <span className={`inline-block rounded-full border px-3.5 py-1.5 text-[9px] font-semibold tracking-[0.14em] ${dark ? "border-mint/40 bg-mint/10 text-mint" : "border-deep/30 bg-deep/10 text-deep"}`}>
    {children}
  </span>
);
export const Ico = ({ dark = true }) => (
  <span className={`mb-4 block h-8 w-8 rounded-lg border ${dark ? "border-mint/50 bg-mint/20" : "border-deep/40 bg-deep/15"}`} />
);
export const Btn = ({ children, dark, light }) => (
  <a href="#" className={`inline-flex items-center gap-3 whitespace-nowrap rounded-full py-1.5 pl-5 pr-1.5 text-xs font-bold ${light ? "bg-white text-navy" : dark ? "bg-navy text-white" : "bg-mint text-ink"}`}>
    {children}
    <span className={`grid h-7 w-7 place-items-center rounded-full ${light ? "bg-navy text-white" : dark ? "bg-mint text-ink" : "bg-ink text-white"}`}><Chevron /></span>
  </a>
);
export const Wrap = ({ children, className = "" }) => <div className={`mx-auto max-w-6xl px-6 ${className}`}>{children}</div>;
export const H2 = ({ children, className = "" }) => (
  <h2 className={`text-3xl font-bold leading-tight tracking-tight sm:text-4xl ${className}`}>{children}</h2>
);

