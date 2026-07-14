// *********************
// Role of the component: IntroducingSection with KZ Herbs brand copy
// Name of the component: IntroducingSection.tsx
// Developer: Aleksandar Kuzmanovic
// Version: 1.0
// Component call: <IntroducingSection />
// Input parameters: no input parameters
// Output: Section with KZ Herbs brand copy and button
// *********************

import Link from "next/link";
import React from "react";

const IntroducingSection = () => {
  const highlights = [
    {
      title: "Remedy Finder",
      text: "Guide customers by need: digestion, immunity, skincare, and kitchen basics.",
    },
    {
      title: "Clean Packing",
      text: "Premium pouches, clear labels, and fresh stock presentation for every item.",
    },
    {
      title: "Fast Reorder",
      text: "Make regular pansar essentials easy to find and buy again.",
    },
  ];

  return (
    <div className="bg-herb-50 px-6 py-24">
      <div className="mx-auto flex max-w-screen-xl flex-col items-center gap-y-5 text-center">
        <h2 className="text-herb-900 text-7xl font-extrabold text-center mb-2 max-md:text-5xl max-[480px]:text-4xl">
          TRADITIONAL <span className="text-brass">PANSAR</span>, MODERN CARE
        </h2>
        <div>
          <p className="text-herb-800 text-center text-2xl font-semibold max-md:text-xl max-[480px]:text-base">
            Shop herbs, spices, oils, seeds, and natural wellness essentials.
          </p>
          <p className="text-herb-700 text-center text-2xl font-semibold max-md:text-xl max-[480px]:text-base">
            Carefully sourced for kitchens, home remedies, and everyday care.
          </p>
          <Link href="/shop" className="mx-auto mt-8 block w-96 rounded-full bg-herb-700 px-12 py-4 text-xl font-bold text-white shadow-lg shadow-herb-900/10 hover:bg-herb-800 max-md:w-72 max-md:text-lg max-[480px]:w-60">
            SHOP NOW
          </Link>
        </div>
        <div className="mt-12 grid w-full grid-cols-3 gap-5 text-left max-lg:grid-cols-1">
          {highlights.map((item, index) => (
            <div
              key={item.title}
              className="group rounded-2xl border border-herb-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
              style={{ animationDelay: `${index * 120}ms` }}
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-herb-700 text-lg font-black text-herb-50 transition group-hover:bg-brass group-hover:text-herb-900">
                0{index + 1}
              </div>
              <h3 className="text-2xl font-black text-herb-900">{item.title}</h3>
              <p className="mt-3 leading-7 text-herb-900/70">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default IntroducingSection;
