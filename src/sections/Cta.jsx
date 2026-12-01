import React from "react";
import { Pill, Btn, Wrap, H2 } from "../components/ui";
import phone from "../assets/cta-phone.png";

const Cta = () => (
  <section className="bg-paper pb-16 lg:pb-20">
    <Wrap>
      <div
        className="relative overflow-hidden rounded-[2.5rem] px-8 pt-10 text-white sm:px-14 sm:pt-14 lg:flex lg:min-h-[420px] lg:items-center lg:py-14"
        style={{ background: "radial-gradient(520px 380px at 78% 35%,rgba(32,170,148,.30),transparent 65%),linear-gradient(135deg,#0d3a45 0%,#08202e 45%,#050b1c 100%)" }}
      >
        <div className="relative z-10 lg:max-w-[55%]">
          <Pill dark>GET STARTED</Pill>
          <H2 className="mb-3 mt-4 text-4xl sm:text-5xl">Ready when you are</H2>
          <p className="mb-7 max-w-md text-sm leading-relaxed text-slate-300">Find a participating hospital, or build your financial profile. It takes a few minutes and you decide what to share.</p>
          <div className="flex flex-wrap gap-4"><Btn>Find a hospital</Btn><Btn light>Build my profile</Btn></div>
        </div>
        <img
          src={phone}
          alt=""
          aria-hidden="true"
          className="mx-auto mt-8 block w-72 max-w-full sm:w-80 lg:absolute lg:bottom-0 lg:right-[3%] lg:mt-0 lg:w-[38%]"
        />
      </div>
    </Wrap>
  </section>
);

export default Cta;
