// *********************
// Role of the component: Incentives on home page like Free Shipping, 24/7 Customer Support, Fast Shopping Cart...
// Name of the component: Incentives.tsx
// Developer: Aleksandar Kuzmanovic
// Version: 1.0
// Component call: <Incentives />
// Input parameters: no input parameters
// Output: Incentives section
// *********************

import { incentives } from '@/lib/utils'
import React from 'react'

const Incentives = () => {
  return (
    <section className="bg-herb-50 px-6 pb-20">
      <div className="mx-auto max-w-screen-2xl rounded-3xl bg-herb-900 p-6 shadow-2xl shadow-herb-900/10">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {incentives.map((incentive) => (
          <div key={incentive.name} className="group rounded-2xl border border-herb-50/10 bg-herb-50/10 p-6 text-center text-herb-50 transition hover:-translate-y-1 hover:bg-herb-50 hover:text-herb-900">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-brass text-xl font-black text-herb-900 transition group-hover:bg-herb-700 group-hover:text-white">
              {incentive.name.slice(0, 1)}
            </div>
            <h3 className="text-lg font-black">{incentive.name}</h3>
            <p className="mt-2 text-sm leading-6 opacity-75">{incentive.description}</p>
          </div>
        ))}
        </div>
      </div>
    </section>
  )
}

export default Incentives
