// *********************
// Role of the component: Footer component
// Name of the component: Footer.tsx
// Developer: Aleksandar Kuzmanovic
// Version: 1.0
// Component call: <Footer />
// Input parameters: no input parameters
// Output: Footer component
// *********************

import { navigation } from "@/lib/utils";
import React from "react";
import { FaHeadphones } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-herb-900 text-herb-50" aria-labelledby="footer-heading">
      <div>
        <h2 id="footer-heading" className="sr-only">
          Footer
        </h2>
        <div className="mx-auto max-w-screen-2xl px-6 lg:px-8 pt-24 pb-14">
          <div className="xl:grid xl:grid-cols-3 xl:gap-8">
            <div>
              <p className="text-4xl font-black text-herb-50">KZ Herbs</p>
              <p className="mt-2 text-sm font-semibold uppercase tracking-[0.28em] text-brass">
                Pansar Store
              </p>
              <p className="mt-5 max-w-sm text-sm leading-6 text-herb-50/70">
                Natural herbs, spices, oils, and traditional pantry remedies
                for everyday wellness.
              </p>
              <a
                href="tel:+923082716679"
                className="mt-5 flex items-center gap-x-2 text-sm font-semibold text-herb-50/80 hover:text-brass"
              >
                <FaHeadphones className="text-brass" />
                +92 308 2716679
              </a>
            </div>
            <div className="mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
              <div className="md:grid md:grid-cols-2 md:gap-8">
                <div>
                  <h3 className="text-lg font-bold leading-6 text-brass">
                    Shop
                  </h3>
                  <ul role="list" className="mt-6 space-y-4">
                    {navigation.sale.map((item) => (
                      <li key={item.name}>
                        <a
                          href={item.href}
                          className="text-sm leading-6 text-herb-50/75 hover:text-brass"
                        >
                          {item.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-10 md:mt-0">
                  <h3 className="text-base font-bold leading-6 text-brass">
                    About Us
                  </h3>
                  <ul role="list" className="mt-6 space-y-4">
                    {navigation.about.map((item) => (
                      <li key={item.name}>
                        <a
                          href={item.href}
                          className="text-sm leading-6 text-herb-50/75 hover:text-brass"
                        >
                          {item.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="md:grid md:grid-cols-2 md:gap-8">
                <div>
                  <h3 className="text-base font-bold leading-6 text-brass">
                    Customer Care
                  </h3>
                  <ul role="list" className="mt-6 space-y-4">
                    {navigation.buy.map((item) => (
                      <li key={item.name}>
                        <a
                          href={item.href}
                          className="text-sm leading-6 text-herb-50/75 hover:text-brass"
                        >
                          {item.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-10 md:mt-0">
                  <h3 className="text-base font-bold leading-6 text-brass">
                    Support
                  </h3>
                  <ul role="list" className="mt-6 space-y-4">
                    {navigation.help.map((item) => (
                      <li key={item.name}>
                        <a
                          href={item.href}
                          className="text-sm leading-6 text-herb-50/75 hover:text-brass"
                        >
                          {item.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-herb-50/10 py-6 text-center text-xs text-herb-50/50">
          Developed by{" "}
          <a
            href="https://tahirkhan.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="text-brass hover:underline"
          >
            tahirkhan.vercel.app
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
