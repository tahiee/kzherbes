// *********************
// Role of the component: Signup to the newsletter component by leaving email adress
// Name of the component: Newsletter.tsx
// Developer: Aleksandar Kuzmanovic
// Version: 1.0
// Component call: <Newsletter />
// Input parameters: no input parameters
// Output: Section with the email input and some text
// *********************

import React from 'react'

const Newsletter = () => {
  return (
    <div className="bg-herb-50 px-6 py-20">
    <div className="mx-auto grid max-w-screen-2xl grid-cols-1 items-center gap-10 overflow-hidden rounded-3xl bg-white p-8 shadow-2xl shadow-herb-900/10 lg:grid-cols-12 lg:p-12">
      <div className="max-w-xl text-3xl font-black tracking-tight text-herb-900 sm:text-4xl lg:col-span-7">
        <h2 className="inline sm:block lg:inline xl:block max-sm:text-xl">Get weekly herbal picks.</h2>{' '}
        <p className="inline sm:block lg:inline xl:block max-sm:text-xl text-brass">Fresh deals, remedy bundles, and restock alerts.</p>
      </div>
      <form className="w-full max-w-md lg:col-span-5 lg:pt-2">
        <div className="flex gap-x-3 max-sm:flex-col max-sm:gap-y-3">
          <label htmlFor="email-address" className="sr-only">
            Email address
          </label>
          <input
            id="email-address"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="min-w-0 flex-auto rounded-full border-0 bg-herb-50 px-5 py-3 text-herb-900 shadow-sm ring-1 ring-inset ring-herb-100 placeholder:text-herb-900/40 focus:ring-2 focus:ring-inset focus:ring-herb-700 sm:text-sm sm:leading-6"
            placeholder="Enter your email"
          />
          <button
            type="submit"
            className="flex-none rounded-full bg-herb-700 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-brass hover:text-herb-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            Subscribe
          </button>
        </div>
        <p className="mt-4 text-sm leading-6 text-herb-900/65">
          No spam. Only useful herbs, spices, and store updates.
        </p>
      </form>
    </div>
  </div>
  )
}

export default Newsletter
