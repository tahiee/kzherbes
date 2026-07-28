// *********************
// Role of the component: Topbar of the header
// Name of the component: HeaderTop.tsx
// Developer: Aleksandar Kuzmanovic
// Version: 1.0
// Component call: <HeaderTop />
// Input parameters: no input parameters
// Output: compact topbar with contact and brand message
// *********************

"use client";
import React from "react";
import { FaHeadphones } from "react-icons/fa6";
import { FaRegEnvelope } from "react-icons/fa6";

const HeaderTop = () => {
  return (
    <div className="h-9 border-b border-brass/30 bg-herb-900 text-herb-50 max-md:h-auto">
      <div className="mx-auto flex h-full max-w-screen-2xl items-center justify-between gap-3 px-12 py-2 text-sm font-semibold max-lg:px-6 max-md:flex-col max-md:text-xs max-[420px]:px-4">
        <ul className="flex items-center gap-x-5 max-[420px]:gap-x-3">
          <li className="flex items-center gap-x-2 font-semibold">
            <FaHeadphones className="text-white" />
            <a href="tel:+923082716679">+92 308 2716679</a>
          </li>
          <li className="flex items-center gap-x-2 font-semibold">
            <FaRegEnvelope className="text-white text-xl" />
            <a href="mailto:kzherbs193@gmail.com">kzherbs193@gmail.com</a>
          </li>
        </ul>
        <p className="text-center uppercase tracking-[0.2em] text-brass max-md:tracking-[0.12em]">
          Fresh herbs, spices & pansar essentials
        </p>
      </div>
    </div>
  );
};

export default HeaderTop;
