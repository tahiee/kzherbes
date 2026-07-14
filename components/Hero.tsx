// *********************
// Role of the component: Classical hero component on home page
// Name of the component: Hero.tsx
// Developer: Aleksandar Kuzmanovic
// Version: 1.0
// Component call: <Hero />
// Input parameters: no input parameters
// Output: Classical hero component with two columns on desktop and one column on smaller devices
// *********************

import Image from "next/image";
import Link from "next/link";
import React from "react";

const Hero = () => {
  return (
    <section className="relative min-h-[720px] w-full overflow-hidden bg-herb-900 max-lg:min-h-[820px] max-md:min-h-[760px]">
      <Image
        src="/kz-herbs-hero.png"
        alt="Natural herbs, spice jars, oils, and pansar essentials"
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-80"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-herb-900 via-herb-900/75 to-herb-900/10" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-herb-50 to-transparent" />
      <div className="pointer-events-none absolute right-[8%] top-24 hidden w-72 animate-float rounded-2xl glass-panel p-5 text-herb-50 xl:block">
        <p className="text-sm uppercase tracking-[0.22em] text-brass">Today fresh</p>
        <p className="mt-2 text-2xl font-black">Ajwain, Kalonji, Sana Makki</p>
        <p className="mt-2 text-sm text-herb-50/75">Packed in clean airtight pouches.</p>
      </div>
      <div className="pointer-events-none absolute bottom-28 right-[18%] hidden w-64 animate-float-slow rounded-2xl bg-herb-50 p-5 text-herb-900 shadow-2xl xl:block">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-brass">Quick order</p>
        <p className="mt-2 text-3xl font-black">2k+</p>
        <p className="text-sm text-herb-900/70">Monthly herbal essentials delivered.</p>
      </div>
      <div className="relative mx-auto flex min-h-[720px] max-w-screen-2xl items-center px-16 max-lg:min-h-[820px] max-md:min-h-[760px] max-md:px-6">
        <div className="max-w-2xl animate-fade-up">
          <p className="mb-4 inline-flex rounded-full border border-brass/60 bg-herb-50/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-brass backdrop-blur">
            Pure herbs, trusted pansar
          </p>
          <h1 className="text-6xl font-black leading-tight text-herb-50 max-xl:text-5xl max-md:text-4xl max-sm:text-3xl">
            KZ Herbs & Pansar Store
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-herb-50/90 max-sm:text-base">
            Natural herbs, spices, oils, seeds, and traditional wellness
            essentials selected for daily home remedies and kitchen use.
          </p>
          <div className="mt-8 flex gap-3 max-sm:flex-col">
            <Link href="/shop" className="shine-sweep rounded-full bg-brass px-10 py-4 text-center font-bold uppercase text-herb-900 shadow-lg shadow-black/20 transition hover:-translate-y-1 hover:bg-herb-50">
              Shop remedies
            </Link>
            <Link href="/shop/herbs" className="rounded-full border border-herb-50 px-10 py-4 text-center font-bold uppercase text-herb-50 transition hover:-translate-y-1 hover:bg-herb-50 hover:text-herb-900">
              Explore herbs
            </Link>
          </div>
          <div className="mt-10 grid max-w-xl grid-cols-3 gap-4 text-herb-50 max-sm:grid-cols-1">
            <div className="rounded-lg border border-herb-50/20 bg-herb-50/10 p-4 backdrop-blur">
              <p className="text-3xl font-black text-brass">100%</p>
              <p className="text-sm">Natural picks</p>
            </div>
            <div className="rounded-lg border border-herb-50/20 bg-herb-50/10 p-4 backdrop-blur">
              <p className="text-3xl font-black text-brass">Fresh</p>
              <p className="text-sm">Packed daily</p>
            </div>
            <div className="rounded-lg border border-herb-50/20 bg-herb-50/10 p-4 backdrop-blur">
              <p className="text-3xl font-black text-brass">Local</p>
              <p className="text-sm">Pansar essentials</p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden border-y border-herb-50/15 bg-herb-900/70 py-4 text-sm font-bold uppercase tracking-[0.22em] text-herb-50 backdrop-blur">
        <div className="flex w-max animate-marquee gap-10">
          {[
            "Fresh herbs",
            "Pure spices",
            "Traditional pansar",
            "Natural oils",
            "Home remedies",
            "Dry fruits",
            "Fresh herbs",
            "Pure spices",
            "Traditional pansar",
            "Natural oils",
            "Home remedies",
            "Dry fruits",
          ].map((item, index) => (
            <span key={`${item}-${index}`} className="flex items-center gap-10">
              <span>{item}</span>
              <span className="text-brass">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
